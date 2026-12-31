/**
 * Builds WebRTC ICE server configuration (Google STUN + reachable public STUN
 * + optional Metered / ExpressTURN env-based TURN relays).
 * Avoids blackholed openrelay.metered.ca hostnames that sinkhole on Indian ISPs.
 */
const GOOGLE_STUN_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
  { urls: 'stun:stun3.l.google.com:19302' },
  { urls: 'stun:stun4.l.google.com:19302' },
  { urls: 'stun:relay1.expressturn.com:3478' }
];

function createIceProvider({ meteredDomain, meteredApiKey } = {}) {
  let cachedTurn = null;
  let cacheExpiresAt = 0;

  async function getIceConfig() {
    const customServers = [];
    const customTurnUrl = (process.env.TURN_URL || '').trim();
    const customTurnUser = (process.env.TURN_USERNAME || '').trim();
    const customTurnCred = (process.env.TURN_CREDENTIAL || '').trim();
    if (customTurnUrl) {
      customServers.push({
        urls: customTurnUrl.split(',').map((s) => s.trim()).filter(Boolean),
        username: customTurnUser || undefined,
        credential: customTurnCred || undefined
      });
    }

    const domain = (meteredDomain || '').trim();
    const apiKey = (meteredApiKey || '').trim();

    if (domain && apiKey) {
      const now = Date.now();
      if (cachedTurn && now < cacheExpiresAt) {
        return {
          iceServers: [...GOOGLE_STUN_SERVERS, ...customServers, ...cachedTurn],
          turnSource: 'metered-api'
        };
      }

      try {
        const resp = await fetch(
          `https://${encodeURIComponent(domain)}/api/v1/turn/credentials?apiKey=${encodeURIComponent(apiKey)}`,
          { signal: AbortSignal.timeout(4000) }
        );
        if (resp.ok) {
          const data = await resp.json();
          if (Array.isArray(data) && data.length > 0) {
            cachedTurn = data;
            cacheExpiresAt = now + 10 * 60 * 1000;
            return {
              iceServers: [...GOOGLE_STUN_SERVERS, ...customServers, ...cachedTurn],
              turnSource: 'metered-api'
            };
          }
        }
      } catch (err) {
        console.warn('[ICE] Metered API fetch failed:', err.message);
      }
    }

    return {
      iceServers: [...GOOGLE_STUN_SERVERS, ...customServers],
      turnSource: customServers.length > 0 ? 'custom-turn' : 'google-expressturn-stun'
    };
  }

  function getTurnSourceLabel() {
    if (meteredDomain && meteredApiKey) return 'metered-api';
    if ((process.env.TURN_URL || '').trim()) return 'custom-turn';
    return 'google-expressturn-stun';
  }

  return { getIceConfig, getTurnSourceLabel };
}

module.exports = { createIceProvider };

/**
 * Builds WebRTC ICE server configuration (Google STUN + Metered TURN fallback).
 * Deliberately excludes Cloudflare services per user preference.
 */
const GOOGLE_STUN_SERVERS = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
  { urls: 'stun:stun2.l.google.com:19302' },
  { urls: 'stun:stun3.l.google.com:19302' }
];

const OPEN_RELAY_FALLBACK = [
  { urls: 'stun:openrelay.metered.ca:80' },
  {
    urls: 'turn:openrelay.metered.ca:80',
    username: 'openrelayproject',
    credential: 'openrelayproject'
  },
  {
    urls: 'turn:openrelay.metered.ca:443',
    username: 'openrelayproject',
    credential: 'openrelayproject'
  },
  {
    urls: 'turn:openrelay.metered.ca:443?transport=tcp',
    username: 'openrelayproject',
    credential: 'openrelayproject'
  },
  {
    urls: 'turns:openrelay.metered.ca:443',
    username: 'openrelayproject',
    credential: 'openrelayproject'
  }
];

function createIceProvider({ meteredDomain, meteredApiKey } = {}) {
  let cachedTurn = null;
  let cacheExpiresAt = 0;

  async function getIceConfig() {
    const domain = (meteredDomain || '').trim();
    const apiKey = (meteredApiKey || '').trim();

    if (domain && apiKey) {
      const now = Date.now();
      if (cachedTurn && now < cacheExpiresAt) {
        return {
          iceServers: [...GOOGLE_STUN_SERVERS, ...cachedTurn],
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
              iceServers: [...GOOGLE_STUN_SERVERS, ...cachedTurn],
              turnSource: 'metered-api'
            };
          }
        }
      } catch (err) {
        console.warn('[ICE] Metered API fetch failed, using OpenRelay fallback:', err.message);
      }
    }

    return {
      iceServers: [...GOOGLE_STUN_SERVERS, ...OPEN_RELAY_FALLBACK],
      turnSource: 'metered-openrelay'
    };
  }

  function getTurnSourceLabel() {
    return meteredDomain && meteredApiKey ? 'metered-api' : 'metered-openrelay';
  }

  return { getIceConfig, getTurnSourceLabel };
}

module.exports = { createIceProvider };

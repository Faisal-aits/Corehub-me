import { onRequestPost } from './functions/api/contact.js';
import { onRequestGet } from './functions/api/health.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'GET' && (url.pathname === '/api' || url.pathname === '/api/health')) {
      return onRequestGet();
    }

    if (request.method === 'POST' && (url.pathname === '/api/contact' || url.pathname === '/contact')) {
      return onRequestPost({ request, env });
    }

    return env.ASSETS.fetch(request);
  },
};

// Chuyển hướng 302 trực tiếp từ /verified và /verified/* về cổng xác minh chính của Sky First

import { getBrandConfig } from '../config.js';

export function buildVerifiedRedirectUrl(request, env) {
  const brand = getBrandConfig(env);
  const incoming = new URL(request.url);
  const subPath = incoming.pathname.replace(/^\/verified/i, '');
  const target = new URL(brand.verifiedHubUrl);
  if (subPath && subPath !== '/') {
    target.pathname = `${target.pathname.replace(/\/+$/, '')}${subPath}`;
  }
  incoming.searchParams.forEach((value, key) => {
    target.searchParams.set(key, value);
  });
  return target.toString();
}

export function redirectToVerifiedHub(request, env) {
  const location = buildVerifiedRedirectUrl(request, env);
  return new Response(null, {
    status: 302,
    headers: {
      Location: location,
      'Cache-Control': 'no-store',
    },
  });
}

const trustedHttpsImageHosts = [
  'lh3.googleusercontent.com',
  'llgxyrndifqzbvolykbu.supabase.co',
  'encrypted-tbn0.gstatic.com',
];

export const remoteImagePatterns = [
  ...trustedHttpsImageHosts.map((hostname) => ({ protocol: 'https', hostname, port: '', pathname: '/**' })),
  { protocol: 'http', hostname: 'k.kakaocdn.net', port: '', pathname: '/**' },
  { protocol: 'http', hostname: 'img1.kakaocdn.net', port: '', pathname: '/**' },
];

/**
 * @param {string} source
 * @param {string} origin
 */
export function canLoadOriginalImage(source, origin) {
  try {
    const url = new URL(source, origin);

    if (url.username || url.password) return false;

    return (
      url.origin === origin || (url.protocol === 'https:' && !url.port && trustedHttpsImageHosts.includes(url.hostname))
    );
  } catch {
    return false;
  }
}

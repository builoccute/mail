// Lớp lưu trữ trực tiếp trên Cloudflare R2 (binding: MAIL_STORAGE, bucket: mailnhn)

function getBucket(env) {
  const bucket = env?.MAIL_STORAGE;
  if (!bucket) throw new Error('Chưa kết nối kho lưu trữ tệp đính kèm.');
  return bucket;
}

export function sanitizeKey(rawKey) {
  const cleaned = String(rawKey || '').trim().replace(/^\/+/, '');
  if (!cleaned || cleaned.includes('..') || cleaned.length > 512) {
    throw new Error('Khóa lưu trữ không hợp lệ.');
  }
  return cleaned;
}

export async function putObject(env, key, data, options = {}) {
  const bucket = getBucket(env);
  const safeKey = sanitizeKey(key);
  const httpMetadata = {};
  if (options.contentType) httpMetadata.contentType = options.contentType;
  if (options.contentDisposition) httpMetadata.contentDisposition = options.contentDisposition;
  await bucket.put(safeKey, data, {
    httpMetadata: Object.keys(httpMetadata).length ? httpMetadata : undefined,
    customMetadata: options.customMetadata || undefined,
  });
  return { key: safeKey };
}

export async function getObject(env, key) {
  const bucket = getBucket(env);
  return bucket.get(sanitizeKey(key));
}

export async function headObject(env, key) {
  const bucket = getBucket(env);
  return bucket.head(sanitizeKey(key));
}

export async function deleteObject(env, key) {
  if (!key) return;
  try {
    const bucket = getBucket(env);
    await bucket.delete(sanitizeKey(key));
  } catch (err) {
    console.warn('STORAGE_DELETE_WARN', key, err?.message || err);
  }
}

export async function deleteObjects(env, keys = []) {
  const cleanKeys = [...new Set(keys.filter(Boolean))];
  for (let i = 0; i < cleanKeys.length; i += 50) {
    const chunk = cleanKeys.slice(i, i + 50);
    await Promise.all(chunk.map(k => deleteObject(env, k)));
  }
}

const COMPRESSIBLE_MIME_RE = /^(text\/|application\/(json|xml|javascript|rtf|csv|svg\+xml|vnd\.ms-excel|msword))/i;

export async function putCompressedObject(env, key, bytes, options = {}) {
  const input = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes || 0);
  const contentType = String(options.contentType || 'application/octet-stream');
  let payload = input;
  let compressed = false;

  if (typeof CompressionStream === 'function' && input.byteLength >= 8192 && COMPRESSIBLE_MIME_RE.test(contentType)) {
    try {
      const stream = new Blob([input]).stream().pipeThrough(new CompressionStream('gzip'));
      const gzBuf = await new Response(stream).arrayBuffer();
      if (gzBuf.byteLength > 0 && gzBuf.byteLength < input.byteLength * 0.92) {
        payload = new Uint8Array(gzBuf);
        compressed = true;
      }
    } catch {}
  }

  await putObject(env, key, payload, {
    ...options,
    customMetadata: {
      ...(options.customMetadata || {}),
      compressed: compressed ? 'gzip' : 'none',
      original_size: String(input.byteLength),
    },
  });
  return { key: sanitizeKey(key), storedSize: payload.byteLength, originalSize: input.byteLength, compressed };
}

export async function getDecompressedBytes(env, key) {
  const obj = await getObject(env, key);
  if (!obj) return null;
  const isGzip = obj.customMetadata?.compressed === 'gzip';
  if (isGzip && typeof DecompressionStream === 'function') {
    const stream = obj.body.pipeThrough(new DecompressionStream('gzip'));
    const buf = await new Response(stream).arrayBuffer();
    return { bytes: new Uint8Array(buf), obj };
  }
  const buf = await obj.arrayBuffer();
  return { bytes: new Uint8Array(buf), obj };
}

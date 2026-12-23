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

function validateReel(reel) {
  if (!reel || !/^[a-f\d]{24}$/i.test(reel._id) || typeof reel.title !== 'string' || !reel.title.trim()
    || !/^\/media\/[a-z0-9-]+\.mp4$/.test(reel.videoUrl) || !Number.isSafeInteger(reel.endorsements) || reel.endorsements < 0
    || !Number.isFinite(reel.fps) || !(reel.verticalRecoilDeg===null||Number.isFinite(reel.verticalRecoilDeg)) || !(reel.syncOffsetMs===null||Number.isFinite(reel.syncOffsetMs))) {
    throw new Error('Dữ liệu hồ sơ từ máy chủ không hợp lệ.');
  }
  return reel;
}
async function requestJson(path, options) {
  const response = await fetch(path, options);
  let data;
  try { data = await response.json(); } catch { throw new Error('Máy chủ trả về dữ liệu không phải JSON.'); }
  if (!response.ok) throw new Error(typeof data?.error === 'string' ? data.error : `HTTP ${response.status}`);
  return data;
}
export async function getReels({ signal } = {}) {
  const data = await requestJson('/api/v2/reels', { signal });
  if (!Array.isArray(data)) throw new Error('Danh sách hồ sơ không hợp lệ.');
  return data.map(validateReel);
}
export async function endorseReel(id, { signal } = {}) {
  if (!/^[a-f\d]{24}$/i.test(id)) throw new Error('Mã hồ sơ không hợp lệ.');
  return validateReel(await requestJson(`/api/v2/reels/${id}/endorse`, { method: 'PATCH', signal }));
}

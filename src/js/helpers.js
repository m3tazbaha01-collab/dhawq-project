import { TIMEOUT_SEC } from './config.js';

export const AJAX = async function (url, uploadData) {
  const options = { signal: AbortSignal.timeout(TIMEOUT_SEC * 1000) };

  if (uploadData) {
    options.method = 'POST';
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(uploadData);
  }

  try {
    const res = await fetch(url, options);
    const data = await res.json();

    if (!res.ok) throw new Error(`${data.message} (${res.status})`);
    return data;
  } catch (err) {
    if (err.name === 'TimeoutError')
      throw new Error(`Request took too long! Timeout after ${TIMEOUT_SEC} seconds`);
    throw err;
  }
};

// 0.5 -> "1/2", 1.25 -> "1 1/4", 0.37 -> "0.37"
export const formatQuantity = function (qty) {
  if (!qty) return '';

  const whole = Math.floor(qty);
  const rest = qty - whole;
  if (rest < 0.01) return String(whole);

  for (const den of [2, 3, 4, 5, 6, 8, 10, 12, 16]) {
    const num = Math.round(rest * den);
    if (Math.abs(rest - num / den) < 0.01) {
      if (num === den) return String(whole + 1);
      return whole ? `${whole} ${num}/${den}` : `${num}/${den}`;
    }
  }
  return String(Number(qty.toFixed(2)));
};

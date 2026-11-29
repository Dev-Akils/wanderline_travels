
const requests = new Map();

export function checkRateLimit(key, max = 20, windowMin = 60) {
  const now = Date.now();
  const windowMs = windowMin * 60 * 1000;

  const record = requests.get(key);

  if (!record || now - record.start >= windowMs) {
    requests.set(key, {
      start: now,
      count: 1
    });

    return true;
  }

  if (record.count >= max) {
    return false;
  }

  record.count++;
  return true;
}

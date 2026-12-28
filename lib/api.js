export class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}
export async function api(path, options = {}) {
  const response = await fetch('/api' + path, {
    method: options.method || 'GET', credentials: 'same-origin', cache: 'no-store',
    ...(options.body !== undefined ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(options.body) } : {}),
    ...(options.signal ? { signal: options.signal } : {})
  });
  let data;
  try { data = await response.json(); } catch { throw new ApiError('The server returned an invalid response.', response.status); }
  if (!response.ok) throw new ApiError(data.error || 'Something went wrong.', response.status);
  return data;
}
export const money = amount => new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(amount);

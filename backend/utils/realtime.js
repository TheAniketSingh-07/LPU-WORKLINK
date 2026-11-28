// Server-Sent Events hub: keeps one open response per browser tab and pushes "refresh" events.
const clients = new Map(); // userId -> Set(res)

export function addClient(userId, res) {
  const key = String(userId);
  if (!clients.has(key)) clients.set(key, new Set());
  clients.get(key).add(res);
  res.on('close', () => {
    clients.get(key)?.delete(res);
    if (!clients.get(key)?.size) clients.delete(key);
  });
}

const send = (res) => res.write('event: refresh\ndata: {}\n\n');

// emit() -> every connected user, emit(id) or emit([ids]) -> only those users
export function emit(target = 'all') {
  if (target === 'all') return clients.forEach((set) => set.forEach(send));
  []
    .concat(target)
    .filter(Boolean)
    .forEach((id) => clients.get(String(id))?.forEach(send));
}

setInterval(() => clients.forEach((set) => set.forEach((res) => res.write(': ping\n\n'))), 25000).unref();

import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { API_URL } from '../services/api';
import { authApi, commonApi } from '../services/endpoints';
import { useAuth } from '../context/AuthContext';

// Opens a Server-Sent Events stream. When the server says "refresh" (a job was posted, an
// application changed, a timesheet was approved...) React Query refetches whatever is on screen.
export default function useRealtime() {
  const qc = useQueryClient();
  const { user, setUser } = useAuth();
  const userId = user?._id; // depend on the id only, so refreshing the profile never reconnects the stream
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let es, debounce, retry, closed = false;
    const connect = async () => {
      try {
        const { ticket } = await commonApi.eventTicket();
        es = new EventSource(`${API_URL}/events?ticket=${ticket}`);
        es.onopen = () => setLive(true);
        es.addEventListener('refresh', () => {
          clearTimeout(debounce);
          debounce = setTimeout(() => {
            qc.invalidateQueries();
            // also refresh the logged-in user, so changes like "employer approved by admin" show instantly
            authApi.me().then((u) => setUser((prev) => (JSON.stringify(prev) === JSON.stringify(u) ? prev : u))).catch(() => {});
          }, 200);
        });
        es.onerror = () => { es.close(); setLive(false); if (!closed) retry = setTimeout(connect, 4000); };
      } catch {
        if (!closed) retry = setTimeout(connect, 6000);
      }
    };
    connect();
    return () => { closed = true; es?.close(); clearTimeout(debounce); clearTimeout(retry); setLive(false); };
  }, [userId, qc, setUser]);
  return live;
}

const IN = 'en-IN';
export const inr = (n) => '₹' + Number(n || 0).toLocaleString(IN);
export const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-');
export const fmtDateTime = (d) => new Date(d).toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
const utc = (d, o) => new Date(d).toLocaleDateString('en-GB', { timeZone: 'UTC', ...o });
export const weekRange = (t) => `${utc(t.weekStart, { day: '2-digit', month: 'short' })} – ${utc(t.weekEnd, { day: '2-digit', month: 'short' })}`;
export const dayLabel = (d) => utc(d, { weekday: 'short', day: '2-digit', month: 'short' });
export const monthLabel = (m) => new Date(m + '-01').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
export const initials = (name = '?') => name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export const greeting = () => { const h = new Date().getHours(); return h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening'; };
// Monday (UTC) of the week containing the given yyyy-mm-dd date
export const mondayOf = (s) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7)); return d; };
// Removes empty-string fields before sending a form to the API
export const compact = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v !== undefined && v !== null));

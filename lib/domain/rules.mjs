export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;
export function safePath(path, fallback = '/carta') {
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//') || /[\\\r\n]/.test(path)) return fallback;
  try { const u = new URL(path, 'https://ana.invalid'); return u.origin === 'https://ana.invalid' ? u.pathname + u.search : fallback; } catch { return fallback; }
}
export function distanceKm(aLat, aLng, bLat, bLng) {
  const r = Math.PI / 180;
  const a = Math.sin((bLat-aLat)*r/2)**2 + Math.cos(aLat*r)*Math.cos(bLat*r)*Math.sin((bLng-aLng)*r/2)**2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}
export function inCoverage(zone, address) {
  if (!zone?.active || zone.id !== address.zone_id) return false;
  if (zone.coverage === 'district') return true;
  const coords = [zone.lat,zone.lng,address.lat,address.lng];
  if (coords.some(x => typeof x !== 'number' || !Number.isFinite(x))) return false;
  return distanceKm(zone.lat,zone.lng,address.lat,address.lng) <= zone.radius_km;
}
export function slotOptions(settings, date, now = new Date()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || settings.closed_dates.includes(date)) return [];
  const day = new Date(date+'T12:00:00-05:00').getUTCDay();
  if (!settings.open_days.includes(day)) return [];
  const [oh,om]=settings.open_time.split(':').map(Number);
  const [ch,cm]=settings.close_time.split(':').map(Number);
  const first = oh*60+om, last = ch*60+cm;
  if (!Number.isInteger(settings.slot_minutes) || settings.slot_minutes < 5) return [];
  const result=[];
  for(let t=first;t<last;t+=settings.slot_minutes){
    const time=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
    const iso = new Date(date+'T'+time+':00-05:00');
    if(iso.getTime() >= now.getTime() + settings.lead_minutes*60000 && iso.getTime() <= now.getTime()+14*86400000) result.push({label:time,value:iso.toISOString()});
  }
  return result;
}
// Fecha ISO de calendario en Lima, sin depender del formato regional del navegador.
export function limaDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Lima',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
  const part = type => parts.find(p=>p.type===type)?.value;
  return `${part('year')}-${part('month')}-${part('day')}`;
}
export function nextAvailableDate(settings, now = new Date(), startDate = limaDateKey(now)) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate)) return '';
  const start = new Date(startDate+'T12:00:00-05:00');
  if (!Number.isFinite(start.getTime())) return '';
  const min = limaDateKey(now), max = limaDateKey(new Date(now.getTime()+14*86400000));
  for(let i=0;i<=14;i++){
    const date=limaDateKey(new Date(start.getTime()+i*86400000));
    if(date>max)break;
    if(date>=min&&slotOptions(settings,date,now).length)return date;
  }
  return '';
}
export function validateSlot(settings, iso, now = new Date()) {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return false;
  const day = limaDateKey(d);
  return slotOptions(settings,day,now).some(x=>x.value===d.toISOString());
}
export function canTransition(from, to, delivery) {
  const next = { paid:['preparing'], preparing:[delivery==='pickup'?'ready':'out_for_delivery'], ready:['completed'], out_for_delivery:['completed'] };
  return (next[from] ?? []).includes(to);
}
export function paymentEnvironmentAllowed(appEnv, paymentEnv, dbEnv) {
  if (!['development','staging','production'].includes(appEnv) || !['live','sandbox'].includes(paymentEnv)) return false;
  return paymentEnv===dbEnv && (appEnv==='production' ? paymentEnv==='live' : paymentEnv==='sandbox');
}

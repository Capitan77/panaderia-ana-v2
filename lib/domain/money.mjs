/** Todas las operaciones monetarias usan céntimos enteros. */
export function money(cents) {
  return new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(cents / 100);
}
export function cents(value) {
  const raw = String(value).trim();
  if (!/^\d+(\.\d{1,2})?$/.test(raw)) throw new Error('Ingresa un importe válido con hasta dos decimales.');
  const [a, b = ''] = raw.split('.');
  const total = Number(a) * 100 + Number(b.padEnd(2, '0'));
  if (!Number.isSafeInteger(total) || total > 100000000) throw new Error('Importe fuera del rango permitido.');
  return total;
}
export function mergeLines(lines) {
  if (!Array.isArray(lines) || lines.length > 100) throw new Error('Carrito no válido.');
  const map = new Map();
  for (const line of lines) {
    if (!line || typeof line.variant_id !== 'string' || !Number.isInteger(line.quantity) || line.quantity < 1 || line.quantity > 99) throw new Error('Cantidad no válida.');
    const quantity = (map.get(line.variant_id) ?? 0) + line.quantity;
    if (quantity > 99) throw new Error('El máximo por presentación es 99 unidades.');
    map.set(line.variant_id, quantity);
  }
  return [...map].map(([variant_id, quantity]) => ({ variant_id, quantity })).sort((a,b) => a.variant_id.localeCompare(b.variant_id));
}
export function summarize(items, mode, deliveryCents, rate) {
  if (!['money','points'].includes(mode)) throw new Error('Modo no válido.');
  if (!Number.isInteger(deliveryCents) || deliveryCents < 0 || !Number.isInteger(rate) || rate < 0) throw new Error('Configuración no válida.');
  let subtotal = 0, points = 0;
  for (const { quantity, variant } of items) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99 || !Number.isInteger(variant.price_cents) || variant.price_cents < 0 || !Number.isInteger(variant.points_cost) || variant.points_cost < 1) throw new Error('Producto no válido.');
    subtotal += quantity * variant.price_cents;
    points += quantity * variant.points_cost;
  }
  return { subtotal, delivery: deliveryCents, total: (mode === 'money' ? subtotal : 0) + deliveryCents, points: mode === 'points' ? points : 0, earned: mode === 'money' ? Math.floor(subtotal / 100) * rate : 0 };
}

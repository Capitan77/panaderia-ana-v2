import { createHmac, timingSafeEqual } from 'node:crypto';
export function verifySignature({signature,requestId,dataId,secret}) {
  if (!signature || !requestId || !dataId || !secret) return false;
  const pairs=signature.split(',').map(x=>x.trim().split('='));
  if (pairs.filter(x=>x[0]==='ts').length!==1 || pairs.filter(x=>x[0]==='v1').length!==1) return false;
  const parts=Object.fromEntries(pairs);
  if(!/^\d+$/.test(parts.ts??'') || !/^[a-f0-9]{64}$/i.test(parts.v1??'')) return false;
  const manifest=`id:${String(dataId).toLowerCase()};request-id:${requestId};ts:${parts.ts};`;
  const expected=createHmac('sha256',secret).update(manifest).digest();
  return timingSafeEqual(expected,Buffer.from(parts.v1,'hex'));
}
export function validateProviderPayment(payment, order, collectorId) {
  if(String(payment.external_reference)!==order.id) throw new Error('Referencia de pago incorrecta.');
  if(payment.currency_id!=='PEN') throw new Error('Moneda no válida.');
  if(Math.round(Number(payment.transaction_amount)*100)!==order.total_cents) throw new Error('Importe no coincide.');
  if(Boolean(payment.live_mode)!==(order.payment_environment==='live')) throw new Error('Entorno de pago incorrecto.');
  if(collectorId && String(payment.collector_id)!==String(collectorId)) throw new Error('Comercio receptor incorrecto.');
  if(!payment.id) throw new Error('Identificador de pago ausente.');
  return true;
}

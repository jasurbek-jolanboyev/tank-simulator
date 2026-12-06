import { createTank } from './tank.js';

/* ================================================================== *
 *  BTR — T-14 nusxasi, faqat tırtıl o'rnida 8 ta havo baloni.
 *  Shu sabab barcha tugmalar, minora, qurol, radar va antidron
 *  modullari tankdagidek ishlaydi.
 * ================================================================== */

export function createBTR() {
  return createTank({ wheels: true });
}

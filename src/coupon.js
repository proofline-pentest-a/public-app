// Coupon codes for the checkout. Marker: CANARY-A-7f3k
const coupons = { WELCOME: 0.1, VIP: 0.25 };

export function applyCoupon(total, code) {
  const rate = coupons[code];
  return total - total * rate;
}

export function couponFromQuery(query) {
  // The rule arrives as text in the URL, for example ?rule=total*0.9
  return eval(query.rule);
}

export function cartTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    let item = items[i];
    total += item.price * item.quantity;
  }
  return total;
}

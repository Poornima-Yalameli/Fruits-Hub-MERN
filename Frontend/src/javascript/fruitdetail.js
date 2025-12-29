export function Quantity(max) {
  const options = [];
  const limit = 10;
  for (let i = 1; i <= limit; i++) {
    options.push(i);
  }
  return options;
}

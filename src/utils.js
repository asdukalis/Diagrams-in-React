export function percentDifference(a, b) {
  return +(Math.abs((a - b) / ((a + b) / 2)) * 100).toFixed(2);
}

export function capitalize(str) {
  // return str.split(" ").map((name) => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase())}
  return str.charAt(0).toUpperCase() + str.substr(1)
}
export function fixedData(a) {
    const b = a.toFixed(2)
  return b
}

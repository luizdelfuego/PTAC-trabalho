export function isValidEmail(value) {
 const atIndex = value.indexOf("@");
  const dotIndex = value.indexOf(".", atIndex);
  return atIndex > 0 && dotIndex > atIndex + 1 && !value.endsWith(".");
}

export function isValidEmail(value) {
  if (typeof value !== "string" || value.length > 254) return false;

  const atIndex = value.indexOf("@");
  if (atIndex <= 0 || atIndex !== value.lastIndexOf("@")) return false;

  const localPart = value.slice(0, atIndex);
  const domain = value.slice(atIndex + 1);
  const localPartPattern = /^[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*$/i;
  const domainLabelPattern = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/i;
  const domainLabels = domain.split(".");

  return (
    localPart.length <= 64 &&
    localPartPattern.test(localPart) &&
    domainLabels.length >= 2 &&
    domainLabels.every((label) => label.length <= 63 && domainLabelPattern.test(label))
  );
}

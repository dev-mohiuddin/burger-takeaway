// Standard UK Postcode regex pattern
const UK_POSTCODE_REGEX = /^([A-Z]{1,2}[0-9][A-Z0-9]?)\s*([0-9][A-Z]{2})$/i;

export interface PostcodeValidationResult {
  isValid: boolean;
  formattedPostcode: string;
  isCovered: boolean;
  estimatedTime: string;
  deliveryFee: number;
}

// Supported central & east London areas for demo
const SUPPORTED_PREFIXES = ["E1", "E2", "EC1", "EC2", "EC3", "EC4", "N1", "SE1", "E1W", "E3", "E8", "E9"];

export function validateUkPostcode(input: string): PostcodeValidationResult {
  const clean = input.trim().toUpperCase();
  const match = clean.match(UK_POSTCODE_REGEX);

  if (!match) {
    return {
      isValid: false,
      formattedPostcode: clean,
      isCovered: false,
      estimatedTime: "",
      deliveryFee: 0,
    };
  }

  const outward = match[1];
  const inward = match[2];
  const formatted = `${outward} ${inward}`;

  const isCovered = SUPPORTED_PREFIXES.some((prefix) => outward.startsWith(prefix));

  return {
    isValid: true,
    formattedPostcode: formatted,
    isCovered,
    estimatedTime: isCovered ? "25 – 35 mins" : "Outside standard 3.5m radius",
    deliveryFee: isCovered ? 2.5 : 0,
  };
}

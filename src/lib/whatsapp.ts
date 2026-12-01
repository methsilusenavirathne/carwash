export interface WhatsAppBookingPayload {
  brandName: string;
  whatsappNumber: string;
  vehicleLabel: string;
  packageName: string;
  packagePrice: number;
  addonNames: string[];
  totalPrice: number;
  totalMins: number;
  preferredDay: string;
  preferredTime: string;
  customerName: string;
  plateNumber?: string;
}

export function formatLKR(amount: number): string {
  return `LKR ${amount.toLocaleString("en-LK")}`;
}

export function formatDuration(mins: number): string {
  if (mins < 60) {
    return `${mins} mins`;
  }
  const hours = Math.floor(mins / 60);
  const remainder = mins % 60;
  if (remainder === 0) {
    return `${hours} hr${hours > 1 ? "s" : ""}`;
  }
  return `${hours} hr ${remainder} mins`;
}

export function buildWhatsAppBookingMessage(
  payload: WhatsAppBookingPayload
): string {
  const addonsText =
    payload.addonNames.length > 0 ? payload.addonNames.join(", ") : "None";
  const plateText = payload.plateNumber?.trim()
    ? payload.plateNumber.trim().toUpperCase()
    : "N/A";
  const nameText = payload.customerName.trim() || "Walk-in Guest";

  const lines = [
    `Hello ${payload.brandName}! I'd like to request a wash slot:`,
    "",
    `• Vehicle: ${payload.vehicleLabel}`,
    `• Package: ${payload.packageName} (LKR ${payload.packagePrice.toLocaleString("en-LK")})`,
    `• Add-Ons: ${addonsText}`,
    `• Est. Total: LKR ${payload.totalPrice.toLocaleString("en-LK")} (~${payload.totalMins} mins)`,
    `• Preferred Time: ${payload.preferredDay}, ${payload.preferredTime}`,
    `• Name & Plate: ${nameText} (${plateText})`,
    "",
    "Please let me know if a bay is available!",
  ];

  return lines.join("\n");
}

export function buildWhatsAppBookingUrl(
  payload: WhatsAppBookingPayload
): string {
  const cleanNumber = payload.whatsappNumber.replace(/[^\d]/g, "");
  const message = buildWhatsAppBookingMessage(payload);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(
  whatsappNumber: string,
  brandName: string
): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, "");
  const text = `Hello ${brandName}! I'd like to check bay availability for a car wash.`;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

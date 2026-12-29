import "server-only";
import QRCode from "qrcode";

/** QR codes must always point at the real site, never at localhost or a staging URL. */
export const QR_BASE = (process.env.QR_BASE_URL ?? "https://beebrave.org").replace(/\/$/, "");
export const expertUrl = (slug: string) => `${QR_BASE}/experts/${slug}/`;

export const qrSvg = (url: string) => QRCode.toString(url, { type: "svg", errorCorrectionLevel: "M", margin: 4, color: { dark: "#000000", light: "#ffffff" } });
export const qrPng = (url: string) => QRCode.toBuffer(url, { type: "png", errorCorrectionLevel: "M", margin: 4, width: 1200, color: { dark: "#000000", light: "#ffffff" } });

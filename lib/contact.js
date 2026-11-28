export const studioAddress = "4TH, Chandas Tower, Hatigaon Main Rd, opposite HOTEL RIVIERA, Mula Gabharu Path, Dispur, Kahilipara, Guwahati, Assam 781006";
export const mapQuery = encodeURIComponent(studioAddress);

const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919101044018").trim();
export const instagramUrl = "https://www.instagram.com/creativedesignstudios/";
export const whatsappDisplay = whatsappNumber.startsWith("+") ? whatsappNumber : `+${whatsappNumber}`;

export function whatsappLink(message) {
  if (!/^\+?[1-9]\d{9,14}$/.test(whatsappNumber)) return null;
  return `https://wa.me/${whatsappNumber.replace(/^\+/, "")}?text=${encodeURIComponent(message)}`;
}

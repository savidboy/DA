// Número único de WhatsApp y construcción de enlaces con mensaje.
// Cambiar el número aquí actualiza todos los enlaces generados por JS.
export const WHATSAPP_NUMBER = "573148325657";

export function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function productMessage(nombre) {
  return `Hola, me interesa el arreglo "${nombre}" que vi en su página. ¿Me podrían confirmar el precio y la disponibilidad para entrega?`;
}

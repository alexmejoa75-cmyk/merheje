/** El envío directo de formularios se activa solo si el servidor tiene estas variables (ver LEEME). */
export const formsEndpoint = (): string | undefined =>
  process.env.RESEND_API_KEY && process.env.CONSULTAS_EMAIL_TO && process.env.CONSULTAS_EMAIL_FROM ? '/api/consultas' : undefined;

export const PROVINCIAS = ['Buenos Aires', 'Ciudad Autónoma de Buenos Aires', 'Catamarca', 'Chaco', 'Chubut', 'Córdoba', 'Corrientes', 'Entre Ríos', 'Formosa', 'Jujuy', 'La Pampa', 'La Rioja', 'Mendoza', 'Misiones', 'Neuquén', 'Río Negro', 'Salta', 'San Juan', 'San Luis', 'Santa Cruz', 'Santa Fe', 'Santiago del Estero', 'Tierra del Fuego', 'Tucumán'];

import { z } from "zod";

/**
 * Permite enviar plantillas con o sin variables.
 * - languageCode: ej. "es_MX", "en_US"
 * - components: opcional, para header/body/buttons avanzados
 *   (si no se manda, se construye automáticamente con "variables" en body)
 */
export const SendTemplateSchema = z.object({
  to: z.string().min(5, "to debe estar en formato E.164, ej. +5215555555555"),
  templateName: z.string().min(1),
  languageCode: z.string().min(2),
  variables: z.array(z.string()).optional(), // variables simples para BODY
  components: z.array(z.any()).optional()    // uso avanzado (header/buttons/media)
});

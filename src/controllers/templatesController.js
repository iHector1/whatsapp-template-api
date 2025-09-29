import { SendTemplateSchema } from "../schemas/sendTemplate.schema.js";
import { sendWhatsAppTemplate } from "../services/whatsappService.js";

export async function postSendTemplate(req, res) {
  const parsed = SendTemplateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      error: "Bad Request",
      details: parsed.error.issues
    });
  }

  try {
    const result = await sendWhatsAppTemplate(parsed.data);
    return res.status(200).json({ ok: true, result });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: err.message
    });
  }
}

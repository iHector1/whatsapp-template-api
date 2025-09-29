const GRAPH_VERSION = "v23.0"; // confirmar contra changelog vigente
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;

function buildBodyTemplate({ templateName, languageCode, variables, components }) {
  // Si el cliente envía "components", los usamos tal cual (avanzado).
  if (components && Array.isArray(components) && components.length > 0) {
    return {
      type: "template",
      template: {
        name: templateName,
        language: { code: languageCode },
        components
      }
    };
  }

  // Modo simple: sólo variables de BODY  {{1}}, {{2}}, ...
  const bodyParams = (variables || []).map(v => ({ type: "text", text: v }));

  return {
    type: "template",
    template: {
      name: templateName,
      language: { code: languageCode },
      ...(bodyParams.length
        ? [{ type: "body", parameters: bodyParams }]
        : []
      ) && { components: [{ type: "body", parameters: bodyParams }] }
    }
  };
}

export async function sendWhatsAppTemplate({ to, templateName, languageCode, variables, components }) {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!accessToken || !phoneNumberId) {
    throw new Error("Faltan WHATSAPP_ACCESS_TOKEN o WHATSAPP_PHONE_NUMBER_ID en el entorno");
  }

  const url = `${GRAPH_BASE}/${phoneNumberId}/messages`;

  const payload = {
    messaging_product: "whatsapp",
    to,
    ...buildBodyTemplate({ templateName, languageCode, variables, components })
  };

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const data = await res.json();
  if (!res.ok) {
    const msg = data?.error?.message || JSON.stringify(data);
    const code = data?.error?.code;
    throw new Error(`Meta API error ${code ?? ""}: ${msg}`);
  }
  return data;
}

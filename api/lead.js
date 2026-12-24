// Recebe o formulário de contato do site e repassa o lead para:
//  1. o webhook de leads do sistema da Casa Turquesa (empresa ARYA Offices → Conexões → Webhook de leads);
//  2. o CRM do Arya no Mitra, que responde pelo WhatsApp oficial e avisa a equipe.
//
// Os endereços NÃO ficam no código: vêm das variáveis de ambiente do projeto arya-offices na Vercel:
//  - ARYA_LEADS_WEBHOOK_URL: Casa Turquesa
//  - MITRA_LEADS_WEBHOOK_URL e MITRA_LEADS_TOKEN: Mitra (o token vai no campo `token` do corpo)
// Destino sem variável é pulado (o e-mail via Formspree segue normal).
import { randomUUID } from 'node:crypto';

const ORIGEM = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
const CAMPOS = ['nome', 'email', 'telefone', 'empresa', 'modelo', 'mensagem', 'pagina_origem', ...ORIGEM];
const LIMITE = 4000; // caracteres por campo

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, erro: 'Use POST.' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body && typeof body === 'object' ? body : {};

  const lead = {};
  for (const campo of CAMPOS) {
    const valor = body[campo];
    if (typeof valor === 'string' && valor.trim()) lead[campo] = valor.trim().slice(0, LIMITE);
  }

  if (!lead.nome || !lead.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return res.status(400).json({ ok: false, erro: 'Nome e e-mail válidos são obrigatórios.' });
  }

  const destinos = [
    { nome: 'casa-turquesa', url: process.env.ARYA_LEADS_WEBHOOK_URL },
    { nome: 'mitra', url: process.env.MITRA_LEADS_WEBHOOK_URL, token: process.env.MITRA_LEADS_TOKEN },
  ].filter((d) => d.url);
  if (!destinos.length) {
    console.warn('[lead] nenhum destino configurado; lead não repassado ao CRM.');
    return res.status(202).json({ ok: true, crm: false });
  }

  const payload = {
    id: randomUUID(), // o mesmo nos dois sistemas; reenvio não duplica
    source: 'site',
    page: lead.pagina_origem || '/contato',
    name: lead.nome,
    email: lead.email,
    phone: lead.telefone || '',
    company: lead.empresa || '',
    interest: lead.modelo || '',
    message: lead.mensagem || '',
    created_at: new Date().toISOString(),
  };
  // de qual anúncio a pessoa veio
  for (const campo of ORIGEM) if (lead[campo]) payload[campo] = lead[campo];

  const envios = await Promise.all(destinos.map((d) => enviar(d, payload)));
  const crm = envios.some(Boolean);
  return res.status(crm ? 200 : 502).json({ ok: crm, crm });
}

async function enviar({ nome, url, token }, payload) {
  const mitra = nome === 'mitra';
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(token ? { token, ...payload } : payload),
      signal: AbortSignal.timeout(mitra ? 20000 : 8000),
    });
    if (!r.ok) {
      console.error(`[lead] ${nome} respondeu`, r.status);
      return false;
    }
    // o Mitra pode responder 200 e recusar no corpo (ex.: token errado): só vale com ok: true
    if (mitra && !/ok\\?"\s*:\s*true/.test(await r.text())) {
      console.error('[lead] mitra não gravou o lead');
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[lead] falha ao chamar ${nome}:`, err && err.message);
    return false;
  }
}

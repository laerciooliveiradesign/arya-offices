// Recebe o formulário de contato do site e repassa o lead para o webhook de leads
// do sistema da Casa Turquesa (empresa ARYA Offices → Conexões → Webhook de leads).
//
// O endereço do webhook NÃO fica no código: vem da variável de ambiente
// ARYA_LEADS_WEBHOOK_URL, configurada no projeto arya-offices na Vercel.
// Sem a variável, a função só responde e não envia nada (o e-mail via Formspree segue normal).

const CAMPOS = ['nome', 'email', 'telefone', 'empresa', 'modelo', 'mensagem', 'pagina_origem'];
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

  const webhook = process.env.ARYA_LEADS_WEBHOOK_URL;
  if (!webhook) {
    console.warn('[lead] ARYA_LEADS_WEBHOOK_URL não configurada; lead não repassado ao CRM.');
    return res.status(202).json({ ok: true, crm: false });
  }

  const payload = {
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

  try {
    const r = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) {
      console.error('[lead] webhook respondeu', r.status);
      return res.status(502).json({ ok: false, crm: false });
    }
    return res.status(200).json({ ok: true, crm: true });
  } catch (err) {
    console.error('[lead] falha ao chamar o webhook:', err && err.message);
    return res.status(502).json({ ok: false, crm: false });
  }
}

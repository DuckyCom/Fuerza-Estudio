// Cloudflare Pages Function: POST /api/contacto
//
// Recibe el formulario del sitio y lo manda al Google Form desde el servidor.
// Desde el navegador Google no deja leer la respuesta (no hay CORS), así que no se
// puede saber si el envío salió bien. Acá sí: si Google no contesta 200, el sitio
// muestra un error y deja reintentar (pedido 07 del feedback).
//
// Cloudflare Pages toma esta carpeta `functions/` sola en cada deploy.
// En `npm run dev` (Astro) no corre: para probarla, `npm run build` y
// `npx wrangler pages dev dist`.

import { CONTACT_FORM } from '../../src/data/site';

type Field = keyof typeof CONTACT_FORM.entries;
type Payload = Partial<Record<Field | 'sitio', unknown>>;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function onRequestPost({ request }: { request: Request }): Promise<Response> {
  let data: Payload;
  try {
    data = (await request.json()) as Payload;
  } catch {
    return json(400, { ok: false, error: 'invalid' });
  }

  // Campo trampa: si viene completo es un bot. Se le contesta «ok» y no se manda nada.
  if (text(data.sitio, 200)) return json(200, { ok: true });

  const values: Record<Field, string> = {
    nombre: text(data.nombre, 200),
    empresa: text(data.empresa, 200),
    email: text(data.email, 320),
    telefono: text(data.telefono, 40),
    mensaje: text(data.mensaje, 5000),
  };

  // Las mismas reglas que valida el navegador.
  const digits = values.telefono.replace(/\D/g, '');
  const invalid =
    values.nombre.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ||
    (values.telefono !== '' && (digits.length < 6 || digits.length > 15)) ||
    values.mensaje.length < 10;
  if (invalid) return json(400, { ok: false, error: 'invalid' });

  if (!CONTACT_FORM.action) return json(503, { ok: false, error: 'not-configured' });

  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(values) as [Field, string][]) {
    const entry = CONTACT_FORM.entries[key];
    if (entry && value) body.append(entry, value);
  }

  try {
    const res = await fetch(CONTACT_FORM.action, {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      // Si Google redirige (por ejemplo, al login) es que no registró la respuesta.
      redirect: 'manual',
    });
    if (res.status !== 200) {
      console.error('[contacto] Google Forms respondió', res.status);
      return json(502, { ok: false, error: 'upstream' });
    }
    return json(200, { ok: true });
  } catch (err) {
    console.error('[contacto] no se pudo llegar a Google Forms', err);
    return json(502, { ok: false, error: 'upstream' });
  }
}

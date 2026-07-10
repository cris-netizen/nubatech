// Deploy del artefacto nubatech-mvp a Puente Studio.
// Lee .env (BASE_URL, STUDIO_KEY), crea el artefacto, resuelve public_id.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '../../');
function loadEnv() {
  const txt = fs.readFileSync(path.join(ROOT, '.env'), 'utf8');
  const env = {};
  for (const line of txt.split('\n')) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m) env[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
  }
  return env;
}

(async () => {
  const env = loadEnv();
  const BASE = env.BASE_URL;
  const KEY = env.STUDIO_KEY;
  if (!BASE || !KEY) { console.error('Falta BASE_URL o STUDIO_KEY en .env'); process.exit(1); }

  const appContent = JSON.parse(fs.readFileSync(path.join(__dirname, 'output.json'), 'utf8'));
  const body = {
    titulo: 'Nubatech — Referidos enterprise (MVP)',
    descripcion: 'Prototipo navegable: panel del operador (perfilado, matching, pipeline, asistente AI) + vista del vendedor. Datos de ejemplo.',
    app_content: appContent,
  };

  console.log('POST /studio/artefactos ...');
  const res = await fetch(`${BASE}/studio/artefactos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-API-Key': KEY },
    body: JSON.stringify(body),
  });
  const txt = await res.text();
  if (!res.ok) { console.error('HTTP', res.status, txt.slice(0, 500)); process.exit(1); }
  let data; try { data = JSON.parse(txt); } catch { console.error('Respuesta no-JSON:', txt.slice(0, 300)); process.exit(1); }

  const ins = data.artefacto_insertado || {};
  const id = ins.id || data.id;
  const groupId = ins.artefacto_group_id || data.artefacto_group_id;
  const apiKey = data.api_key || '';
  console.log('Artefacto creado. id=%s group_id=%s', id, groupId);

  // public_id via /meta (gotcha: no viene en el POST)
  let publicId = '';
  try {
    const meta = await fetch(`${BASE}/studio/artefactos/${id}/meta`, { headers: { 'X-API-Key': KEY } });
    const mj = await meta.json();
    publicId = mj.public_id || mj.artefacto?.public_id || '';
  } catch (e) { console.error('meta falló:', e.message); }

  // Guardar credenciales (sin imprimir la key completa)
  const envOut = [
    `ARTEFACTO_ID=${id}`,
    `ARTEFACTO_GROUP_ID=${groupId}`,
    `PUBLIC_ID=${publicId}`,
    `ARTEFACTO_API_KEY=${apiKey}`,
  ].join('\n') + '\n';
  fs.writeFileSync(path.join(__dirname, '.artefacto.env'), envOut);

  console.log('---');
  console.log('PUBLIC_ID:', publicId || '(vacío — revisar /meta)');
  console.log('URL:', publicId ? `https://app.puente.xyz/public/${publicId}/` : '(sin public_id aún)');
  console.log('PREVIEW:', id ? `https://app.puente.xyz/apps/${id}/preview/` : '');
  console.log('api_key guardada en .artefacto.env (prefix', (apiKey || '').slice(0, 12) + '...)');
})();

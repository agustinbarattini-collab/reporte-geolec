// Cambia la contraseña de acceso del reporte.
// Uso:  node scripts/cambiar-clave.mjs "NuevaClave" [ID_PLANILLA] [GID]
// Cifra el ID de la planilla con la clave (AES-GCM + PBKDF2) y lo guarda en index.html.
// Sin la clave, la página no revela qué planilla lee.
import { webcrypto as c } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const [clave, sheetId = '11A3-L-ZdfxAGn0eF7_gyKFzWqCzZwRDit0XG9F9YyWo', gid = '60859193'] = process.argv.slice(2);
if (!clave) { console.error('Uso: node scripts/cambiar-clave.mjs "NuevaClave"'); process.exit(1); }

const b64 = u => Buffer.from(u).toString('base64');
const salt = c.getRandomValues(new Uint8Array(16)), iv = c.getRandomValues(new Uint8Array(12));
const base = await c.subtle.importKey('raw', new TextEncoder().encode(clave), 'PBKDF2', false, ['deriveKey']);
const key = await c.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = await c.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(JSON.stringify({ id: sheetId, gid })));
const blob = { salt: b64(salt), iv: b64(iv), ct: b64(new Uint8Array(ct)) };

const file = join(dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const html = readFileSync(file, 'utf8');
const re = /\/\*CIFRADO\*\/.*?\/\*FIN\*\//s;
if (!re.test(html)) { console.error('No encontré el bloque /*CIFRADO*/ en index.html'); process.exit(1); }
writeFileSync(file, html.replace(re, `/*CIFRADO*/${JSON.stringify(blob)}/*FIN*/`));
console.log('Listo: index.html actualizado con la nueva clave. Subí el cambio a GitHub (git commit + git push).');

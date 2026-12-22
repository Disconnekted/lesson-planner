// Locks the private syllabus file so it can sit on the public site as syllabi-locked.json.
// Usage: LP_PASSWORD='…' node tools/lock-syllabi.js lesson-plan-syllabi.json syllabi-locked.json
// Never commit the plain JSON or the password. The salt is kept from an existing output file, so PCs
// that already unlocked the syllabi pick up the new copy by themselves; pass --new-salt to force everyone
// to type the password again (do that whenever the password changes).
// Lesson Planner by Joseph McLaren.
const fs = require('fs'), zlib = require('zlib'), crypto = require('crypto');
const [inFile, outFile] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const pw = (process.env.LP_PASSWORD || '').trim();
if (!inFile || !outFile || !pw) { console.error('Usage: LP_PASSWORD=… node tools/lock-syllabi.js in.json out.json [--new-salt]'); process.exit(1); }
const ITER = 10000000; // PBKDF2-SHA256 rounds: a few seconds once per PC, slow for anyone guessing
const pack = JSON.parse(fs.readFileSync(inFile, 'utf8'));
if (pack.kind !== 'lesson-plan-builder-syllabi' || !pack.A || !pack.B || !pack.GR) { console.error('Not the syllabus file'); process.exit(1); }
let salt = crypto.randomBytes(16), iter = ITER;
if (!process.argv.includes('--new-salt') && fs.existsSync(outFile)) {
  const old = JSON.parse(fs.readFileSync(outFile, 'utf8'));
  salt = Buffer.from(old.salt, 'base64'); iter = old.iter;
}
const key = crypto.pbkdf2Sync(pw, salt, iter, 32, 'sha256');
const iv = crypto.randomBytes(12);
const c = crypto.createCipheriv('aes-256-gcm', key, iv);
const data = Buffer.concat([c.update(zlib.gzipSync(Buffer.from(JSON.stringify(pack)), { level: 9 })), c.final(), c.getAuthTag()]);
const out = { kind: 'lesson-planner-locked', v: 1, by: 'Joseph McLaren', made: pack.made || '', kdf: 'PBKDF2-SHA256', iter,
  salt: salt.toString('base64'), iv: iv.toString('base64'), id: crypto.createHash('sha256').update(data).digest('hex').slice(0, 12),
  data: data.toString('base64') };
fs.writeFileSync(outFile, JSON.stringify(out));
console.log(`Wrote ${outFile} (${Math.round(fs.statSync(outFile).size / 1024)} KB, id ${out.id})`);

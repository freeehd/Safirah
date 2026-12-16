/* One-off SMTP verification. Reads .env.local directly, verifies the login,
   and sends a single message to the same mailbox. Deleted after use. */
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const env = {};
const raw = fs.readFileSync(path.join(process.cwd(), '.env.local'), 'utf8');
for (const line of raw.split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (!m) continue;
  let v = m[2].trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
  env[m[1]] = v;
}

const port = Number(env.SMTP_PORT || 587);
const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port,
  secure: port === 465,
  auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  logger: false,
  debug: false,
});

(async () => {
  console.log('host:', env.SMTP_HOST, 'port:', port, 'user:', env.SMTP_USER, 'from:', env.SMTP_FROM);
  try {
    await transporter.verify();
    console.log('AUTH: ok');
  } catch (e) {
    console.log('AUTH: FAILED ->', e.code || '', e.response || e.message);
    process.exit(1);
  }
  try {
    const info = await transporter.sendMail({
      from: env.SMTP_FROM,
      to: env.SMTP_USER,
      subject: 'SMTP check — 8-Week Inner Reset interest form',
      text: 'If you are reading this, the programme interest form can send its first email.',
      html: '<p>If you are reading this, the programme interest form can send its first email.</p>',
    });
    console.log('SEND: ok', info.messageId, '| accepted:', JSON.stringify(info.accepted), '| rejected:', JSON.stringify(info.rejected));
  } catch (e) {
    console.log('SEND: FAILED ->', e.code || '', e.response || e.message);
    process.exit(1);
  }
})();

/* Exports the programme email as standalone HTML so it can be pasted into Kit.
   Run: npx tsx scripts/export-email.ts */
import { writeFileSync } from 'node:fs';
import { programDetailsEmail } from '../lib/program-email';

// 1. Exactly what the site sent, with a sample name.
const sample = programDetailsEmail({ firstName: 'Aisha', email: 'aisha@example.com' });
writeFileSync('program-email-sample.html', sample.html, 'utf8');
writeFileSync('program-email-sample.txt', sample.text, 'utf8');

// 2. Kit version: Kit substitutes the name, so no hardcoded recipient.
const kit = programDetailsEmail({ firstName: '{{ subscriber.first_name }}', email: '' });
writeFileSync('program-email-kit.html', kit.html, 'utf8');

console.log('subject:', sample.subject);
console.log('sample html bytes:', sample.html.length, '| kit html bytes:', kit.html.length);
console.log('has merge tag in kit version:', kit.html.includes('{{ subscriber.first_name }}'));

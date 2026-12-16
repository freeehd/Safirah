/**
 * Programme details email.
 *
 * Nothing here invents a price or an outcome. The enrolment links and the
 * optional price lines come from environment variables so Hirah can change
 * them without a deploy; if a price is not configured the email still works
 * and simply links to the enrolment page, which is where the price lives.
 */

export interface ProgramDetailsInput {
  firstName: string;
  email: string;
  pull?: string;
}

export function programDetailsEmail({ firstName, pull }: ProgramDetailsInput) {
  const fullUrl = process.env.ENROLL_FULL_URL || 'https://shop.hirahsaficoach.com/products/8-week-inner-reset';
  const priceFull = process.env.PROGRAM_PRICE_FULL || '';
  const who = firstName || 'there';

  const subject = 'Your place on The 8-Week Inner Reset — details inside';

  const text = [
    `Hello ${who},`,
    '',
    'Thank you for asking to join The 8-Week Inner Reset. Here is everything, so you can decide in your own time.',
    '',
    'What you get over eight weeks:',
    '- One recorded module each week, yours to keep and revisit',
    '- One workbook of deep questions each week',
    '- One live group coaching call each week',
    '- Two private one-to-one sessions with Hirah (week 1 and week 8)',
    '',
    'Enrol here: ' + fullUrl,
    priceFull ? `Price: ${priceFull}` : '',
    '',
    'Nothing is charged until you enrol. Places in the group are confirmed in the order enrolments arrive.',
    '',
    'If you have a question before you decide, just reply to this email.',
    '',
    'With warmth,',
    'Hirah Safi',
  ]
    .filter((line) => line !== '')
    .join('\n');

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background:#FAF7F3;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF7F3;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border:1px solid #E7DCD8;border-radius:16px;overflow:hidden;font-family:Lato,Helvetica,Arial,sans-serif;">
            <tr>
              <td style="padding:36px 36px 0;">
                <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#7E243C;">
                  The 8-Week Inner Reset
                </p>
                <h1 style="margin:14px 0 0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;color:#1F1715;">
                  Hello ${escapeHtml(who)},
                </h1>
                <p style="margin:14px 0 0;font-size:15px;line-height:1.7;color:#4A3D3A;">
                  Thank you for asking to join. Here is everything you need to decide, in your own
                  time &mdash; nothing is charged until you choose to enrol.
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:26px 36px 0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #E7DCD8;">
                  <tr><td style="padding:18px 0 0;font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:#7A6863;">What the eight weeks include</td></tr>
                  ${[
                    'One recorded module each week, yours to keep and revisit',
                    'One workbook of deep questions each week',
                    'One live group coaching call each week',
                    'Two private one-to-one sessions with Hirah &mdash; week 1 and week 8',
                  ]
                    .map(
                      (line) =>
                        `<tr><td style="padding:10px 0 0;font-size:14.5px;line-height:1.6;color:#2D221F;">
                           <span style="color:#7E243C;">&#10003;</span>&nbsp;&nbsp;${line}
                         </td></tr>`
                    )
                    .join('')}
                </table>
              </td>
            </tr>

            <tr>
              <td style="padding:28px 36px 0;">
                <a href="${fullUrl}"
                   style="display:block;text-align:center;background:#7E243C;color:#FFFFFF;text-decoration:none;font-size:16px;font-weight:700;padding:17px 24px;border-radius:999px;">
                  Enrol on the programme
                </a>
                ${priceFull ? `<p style="margin:10px 0 0;text-align:center;font-size:13px;color:#7A6863;">${escapeHtml(priceFull)}</p>` : ''}
              </td>
            </tr>

            <tr>
              <td style="padding:28px 36px 0;">
                <p style="margin:0;padding-top:20px;border-top:1px solid #E7DCD8;font-size:13.5px;line-height:1.7;color:#5E4E4A;">
                  Places in the group are confirmed in the order enrolments arrive. If you have a
                  question before you decide, just reply to this email and it comes straight to me.
                </p>
              </td>
            </tr>

            <tr>
              <td style="padding:24px 36px 36px;">
                <p style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:16px;color:#1F1715;">With warmth,</p>
                <p style="margin:6px 0 0;font-size:14px;font-weight:700;color:#1F1715;">Hirah Safi</p>
                <p style="margin:2px 0 0;font-size:12px;color:#7A6863;">Faith-aligned life &amp; success coach</p>
              </td>
            </tr>
          </table>

          <p style="max-width:560px;margin:18px auto 0;font-family:Lato,Helvetica,Arial,sans-serif;font-size:11px;line-height:1.6;color:#A08D89;text-align:center;">
            You are receiving this because you requested details of The 8-Week Inner Reset.
            ${pull ? '' : ''}
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] as string
  );
}

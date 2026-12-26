import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatUSPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
  if (digits.length === 11 && digits[0] === '1') return `+1 (${digits.slice(1,4)}) ${digits.slice(4,7)}-${digits.slice(7)}`;
  return phone;
}

function isValidUSPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits[0] === '1');
}

function now(): string {
  return new Date().toLocaleString('en-US', {
    timeZone: 'America/Chicago',
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }) + ' CST';
}

// ── PDF generator (plain text attachment) ────────────────────────────────────

function buildPDF(title: string, fields: { label: string; value: string }[]): string {
  const line = '─'.repeat(50);
  const rows = fields.map(f => `  ${f.label.padEnd(22)} ${f.value || 'Not provided'}`).join('\n');
  return [
    'LONESTAR STR',
    'Premium Short-Term Rental Management',
    line,
    title.toUpperCase(),
    `Generated: ${now()}`,
    line,
    rows,
    line,
    'LoneStar STR  |  Houston, TX',
    'Email: aaa110.lofts@gmail.com',
    'Phone: +1 (832) 684-6146',
    line,
  ].join('\n');
}

// ── HTML email builder ────────────────────────────────────────────────────────

function buildEmail(opts: {
  title: string;
  subtitle: string;
  accentColor: string;
  emoji: string;
  fields: { label: string; value: string; highlight?: boolean }[];
}): string {
  const { title, subtitle, accentColor, emoji, fields } = opts;

  const rows = fields.map(f => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #f0f0f0;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td width="40%">
              <p style="margin:0;font-size:11px;font-weight:600;color:#888;text-transform:uppercase;letter-spacing:1.5px;">${f.label}</p>
            </td>
            <td width="60%">
              <p style="margin:0;font-size:${f.highlight ? '16px' : '14px'};font-weight:${f.highlight ? '700' : '400'};color:${f.highlight ? accentColor : '#333'};">${f.value || '<span style="color:#bbb;font-style:italic;">Not provided</span>'}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#f0f2f5;font-family:'Helvetica Neue',Arial,sans-serif;">

  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0f2f5;padding:40px 20px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- TOP BAR -->
        <tr>
          <td style="background:${accentColor};padding:6px 32px;border-radius:8px 8px 0 0;">
            <p style="margin:0;font-size:11px;color:rgba(255,255,255,0.8);letter-spacing:3px;text-transform:uppercase;">LoneStar STR &nbsp;•&nbsp; New Inquiry</p>
          </td>
        </tr>

        <!-- HEADER -->
        <tr>
          <td style="background:#1a2b4a;padding:32px 32px 24px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <p style="margin:0 0 6px;font-size:28px;">${emoji}</p>
                  <h1 style="margin:0;font-size:26px;font-weight:700;color:#ffffff;line-height:1.3;">${title}</h1>
                  <p style="margin:8px 0 0;font-size:14px;color:rgba(255,255,255,0.65);">${subtitle}</p>
                </td>
                <td align="right" valign="top">
                  <div style="background:${accentColor};border-radius:12px;padding:12px 18px;text-align:center;">
                    <p style="margin:0;font-size:11px;color:#1a2b4a;font-weight:700;text-transform:uppercase;letter-spacing:1px;">Received</p>
                    <p style="margin:4px 0 0;font-size:12px;color:#1a2b4a;font-weight:600;">${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- TIMESTAMP BANNER -->
        <tr>
          <td style="background:#243660;padding:10px 32px;">
            <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.6);">📅 &nbsp;${now()}</p>
          </td>
        </tr>

        <!-- BODY -->
        <tr>
          <td style="background:#ffffff;padding:32px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              ${rows}
            </table>
          </td>
        </tr>

        <!-- ACTION BUTTON -->
        <tr>
          <td style="background:#ffffff;padding:0 32px 32px;text-align:center;">
            <a href="mailto:${fields.find(f => f.label === 'Email')?.value || ''}"
               style="display:inline-block;background:${accentColor};color:#1a2b4a;font-weight:700;font-size:14px;padding:14px 36px;border-radius:8px;text-decoration:none;">
              Reply to this Inquiry
            </a>
          </td>
        </tr>

        <!-- DIVIDER -->
        <tr><td style="background:#ffffff;padding:0 32px;"><hr style="border:none;border-top:1px solid #f0f0f0;margin:0;"></td></tr>

        <!-- FOOTER -->
        <tr>
          <td style="background:#1a2b4a;padding:24px 32px;border-radius:0 0 8px 8px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <p style="margin:0;font-size:14px;font-weight:700;color:${accentColor};">LoneStar STR</p>
                  <p style="margin:4px 0 0;font-size:12px;color:rgba(255,255,255,0.5);">Premium Short-Term Rental Management · Houston, TX</p>
                </td>
                <td align="right">
                  <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.5);">📞 (832) 684-6146</p>
                  <p style="margin:4px 0 0;font-size:12px;color:rgba(255,255,255,0.5);">✉️ aaa110.lofts@gmail.com</p>
                </td>
              </tr>
            </table>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>

</body>
</html>`;
}

// ── API Route ─────────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, ...fields } = body;

    // US phone validation
    if (fields.phone && !isValidUSPhone(fields.phone)) {
      return NextResponse.json({ success: false, error: 'Please enter a valid US phone number.' }, { status: 400 });
    }

    const phone = fields.phone ? formatUSPhone(fields.phone) : '';

    let subject = '';
    let html = '';
    let pdfText = '';
    let pdfName = '';

    if (type === 'property') {
      subject = `🏠 New Inquiry${fields.propertyName ? ` — ${fields.propertyName}` : ''} from ${fields.name}`;

      const emailFields = [
        { label: 'Guest Name', value: fields.name, highlight: true },
        { label: 'Email', value: fields.email },
        { label: 'Phone', value: phone },
        { label: 'Property', value: fields.propertyName || 'General Inquiry' },
        { label: 'Check-in', value: fields.checkIn },
        { label: 'Check-out', value: fields.checkOut },
        { label: 'Guests', value: fields.guests ? `${fields.guests} guests` : '' },
        { label: 'Message', value: fields.message || '' },
      ];

      html = buildEmail({
        title: fields.propertyName ? `Inquiry: ${fields.propertyName}` : 'New Property Inquiry',
        subtitle: `From ${fields.name} · ${phone}`,
        accentColor: '#c9a84c',
        emoji: '🏠',
        fields: emailFields,
      });

      pdfText = buildPDF('Property Inquiry', emailFields);
      pdfName = `inquiry-${fields.name?.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.txt`;

    } else if (type === 'corporate') {
      subject = `🏢 Corporate Inquiry — ${fields.companyName} (${fields.unitsNeeded} units)`;

      const emailFields = [
        { label: 'Company', value: fields.companyName, highlight: true },
        { label: 'Contact', value: fields.contactName },
        { label: 'Email', value: fields.email },
        { label: 'Phone', value: phone },
        { label: 'Units Needed', value: fields.unitsNeeded },
        { label: 'Preferred City', value: fields.preferredCity || '' },
        { label: 'Move-in Date', value: fields.moveInDate },
        { label: 'Lease Duration', value: fields.leaseDuration || '' },
        { label: 'Message', value: fields.message || '' },
      ];

      html = buildEmail({
        title: 'Corporate Housing Inquiry',
        subtitle: `${fields.companyName} · ${fields.unitsNeeded} units needed`,
        accentColor: '#4a90d9',
        emoji: '🏢',
        fields: emailFields,
      });

      pdfText = buildPDF('Corporate Housing Inquiry', emailFields);
      pdfName = `corporate-${fields.companyName?.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.txt`;

    } else if (type === 'list-property') {
      subject = `🤝 New Partner Request — ${fields.name} (${fields.bedrooms} bed, ${fields.city || 'TX'})`;

      const emailFields = [
        { label: 'Owner Name', value: fields.name, highlight: true },
        { label: 'Email', value: fields.email },
        { label: 'Phone', value: phone },
        { label: 'Property Address', value: fields.propertyAddress },
        { label: 'Bedrooms', value: fields.bedrooms },
        { label: 'City', value: fields.city || '' },
        { label: 'Message', value: fields.message || '' },
      ];

      html = buildEmail({
        title: 'New Partnership Request',
        subtitle: `${fields.name} wants to partner with LoneStar STR`,
        accentColor: '#2d9e6b',
        emoji: '🤝',
        fields: emailFields,
      });

      pdfText = buildPDF('Partnership Request', emailFields);
      pdfName = `partner-${fields.name?.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.txt`;
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"LoneStar STR" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: fields.email,
      subject,
      html,
      attachments: [
        {
          filename: pdfName,
          content: pdfText,
          contentType: 'text/plain',
        },
      ],
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({ success: false, error: 'Failed to send email' }, { status: 500 });
  }
}

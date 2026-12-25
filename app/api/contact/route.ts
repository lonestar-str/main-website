import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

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

function emailWrapper(title: string, color: string, rows: string): string {
  return `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f4f4f4;font-family:Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:30px 0;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">
        
        <!-- Header -->
        <tr>
          <td style="background:${color};padding:30px 40px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.8);text-transform:uppercase;letter-spacing:2px;">LoneStar STR</p>
                  <h1 style="margin:8px 0 0;font-size:24px;color:#ffffff;font-weight:700;">${title}</h1>
                </td>
                <td align="right">
                  <div style="width:50px;height:50px;background:rgba(255,255,255,0.2);border-radius:50%;display:inline-block;line-height:50px;text-align:center;font-size:24px;">⭐</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Timestamp -->
        <tr>
          <td style="background:#fafafa;padding:12px 40px;border-bottom:1px solid #eee;">
            <p style="margin:0;font-size:12px;color:#888;">Received: ${new Date().toLocaleString('en-US', { timeZone: 'America/Chicago', dateStyle: 'full', timeStyle: 'short' })} CST</p>
          </td>
        </tr>

        <!-- Content -->
        <tr>
          <td style="padding:30px 40px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              ${rows}
            </table>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background:#1a2b4a;padding:20px 40px;">
            <p style="margin:0;font-size:12px;color:rgba(255,255,255,0.6);text-align:center;">
              LoneStar STR &nbsp;|&nbsp; Houston, TX &nbsp;|&nbsp; aaa110.lofts@gmail.com &nbsp;|&nbsp; +1 (832) 684-6146
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function row(label: string, value: string, highlight = false): string {
  if (!value || value === 'Not specified') return `
    <tr>
      <td style="padding:8px 0;border-bottom:1px solid #f0f0f0;">
        <p style="margin:0;font-size:11px;color:#999;text-transform:uppercase;letter-spacing:1px;">${label}</p>
        <p style="margin:4px 0 0;font-size:14px;color:#aaa;font-style:italic;">Not provided</p>
      </td>
    </tr>`;
  return `
    <tr>
      <td style="padding:8px 0;border-bottom:1px solid #f0f0f0;">
        <p style="margin:0;font-size:11px;color:#999;text-transform:uppercase;letter-spacing:1px;">${label}</p>
        <p style="margin:4px 0 0;font-size:${highlight ? '16px' : '14px'};color:${highlight ? '#1a2b4a' : '#333'};font-weight:${highlight ? '700' : '400'};">${value}</p>
      </td>
    </tr>`;
}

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

    if (type === 'property') {
      subject = `New Inquiry${fields.propertyName ? ` — ${fields.propertyName}` : ''} from ${fields.name}`;
      html = emailWrapper(
        fields.propertyName ? `Inquiry: ${fields.propertyName}` : 'New Property Inquiry',
        '#1a2b4a',
        row('Guest Name', fields.name, true) +
        row('Email', `<a href="mailto:${fields.email}" style="color:#c9a84c;">${fields.email}</a>`) +
        row('Phone', `<a href="tel:${fields.phone}" style="color:#c9a84c;">${phone}</a>`) +
        row('Check-in Date', fields.checkIn) +
        row('Check-out Date', fields.checkOut) +
        row('Number of Guests', fields.guests) +
        row('Message', fields.message || 'None')
      );
    } else if (type === 'corporate') {
      subject = `Corporate Inquiry from ${fields.companyName} — ${fields.contactName}`;
      html = emailWrapper(
        'Corporate Housing Inquiry',
        '#c9a84c',
        row('Company', fields.companyName, true) +
        row('Contact Name', fields.contactName) +
        row('Email', `<a href="mailto:${fields.email}" style="color:#1a2b4a;">${fields.email}</a>`) +
        row('Phone', `<a href="tel:${fields.phone}" style="color:#1a2b4a;">${phone}</a>`) +
        row('Units Needed', fields.unitsNeeded) +
        row('Preferred City', fields.preferredCity || 'Not specified') +
        row('Move-in Date', fields.moveInDate) +
        row('Lease Duration', fields.leaseDuration || 'Not specified') +
        row('Message', fields.message || 'None')
      );
    } else if (type === 'list-property') {
      subject = `New Property Listing Request from ${fields.name}`;
      html = emailWrapper(
        'New Property Listing Request',
        '#2d6a4f',
        row('Owner Name', fields.name, true) +
        row('Email', `<a href="mailto:${fields.email}" style="color:#2d6a4f;">${fields.email}</a>`) +
        row('Phone', `<a href="tel:${fields.phone}" style="color:#2d6a4f;">${phone}</a>`) +
        row('Property Address', fields.propertyAddress) +
        row('Bedrooms', fields.bedrooms) +
        row('City', fields.city || 'Not specified') +
        row('Message', fields.message || 'None')
      );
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
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({ success: false, error: 'Failed to send email' }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { type, ...fields } = body;

    // Build subject and HTML based on form type
    let subject = '';
    let html = '';

    if (type === 'property') {
      subject = `New Property Inquiry${fields.propertyName ? ` - ${fields.propertyName}` : ''}`;
      html = `
        <h2 style="color:#1a2b4a;">New Property Inquiry</h2>
        ${fields.propertyName ? `<p><strong>Property:</strong> ${fields.propertyName}</p>` : ''}
        <p><strong>Name:</strong> ${fields.name}</p>
        <p><strong>Email:</strong> ${fields.email}</p>
        <p><strong>Phone:</strong> ${fields.phone}</p>
        <p><strong>Check-in:</strong> ${fields.checkIn}</p>
        <p><strong>Check-out:</strong> ${fields.checkOut}</p>
        <p><strong>Guests:</strong> ${fields.guests}</p>
        ${fields.message ? `<p><strong>Message:</strong> ${fields.message}</p>` : ''}
      `;
    } else if (type === 'corporate') {
      subject = `Corporate Housing Inquiry - ${fields.companyName}`;
      html = `
        <h2 style="color:#1a2b4a;">Corporate Housing Inquiry</h2>
        <p><strong>Company:</strong> ${fields.companyName}</p>
        <p><strong>Contact:</strong> ${fields.contactName}</p>
        <p><strong>Email:</strong> ${fields.email}</p>
        <p><strong>Phone:</strong> ${fields.phone}</p>
        <p><strong>Units Needed:</strong> ${fields.unitsNeeded}</p>
        <p><strong>Preferred City:</strong> ${fields.preferredCity || 'Not specified'}</p>
        <p><strong>Move-in Date:</strong> ${fields.moveInDate}</p>
        <p><strong>Lease Duration:</strong> ${fields.leaseDuration || 'Not specified'}</p>
        ${fields.message ? `<p><strong>Message:</strong> ${fields.message}</p>` : ''}
      `;
    } else if (type === 'list-property') {
      subject = `New Property Listing Request - ${fields.name}`;
      html = `
        <h2 style="color:#1a2b4a;">New Property Listing Request</h2>
        <p><strong>Name:</strong> ${fields.name}</p>
        <p><strong>Email:</strong> ${fields.email}</p>
        <p><strong>Phone:</strong> ${fields.phone}</p>
        <p><strong>Property Address:</strong> ${fields.propertyAddress}</p>
        <p><strong>Bedrooms:</strong> ${fields.bedrooms}</p>
        <p><strong>City:</strong> ${fields.city || 'Not specified'}</p>
        ${fields.message ? `<p><strong>Message:</strong> ${fields.message}</p>` : ''}
      `;
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Vivanta Homes" <${process.env.GMAIL_USER}>`,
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

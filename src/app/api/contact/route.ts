import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, email, phone, child, program, message } = await request.json();

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and Phone Number are required fields.' },
        { status: 400 }
      );
    }

    // Configure SMTP transport using Namecheap Private Email settings as default/fallback
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'mail.privateemail.com',
      port: parseInt(process.env.SMTP_PORT || '465'),
      secure: process.env.SMTP_SECURE === 'true' || process.env.SMTP_PORT === '465',
      auth: {
        user: process.env.SMTP_USER || 'hello@sunshinekids.in',
        pass: process.env.SMTP_PASS || '',
      },
    });

    const mailOptions = {
      from: `"${name}" <${process.env.SMTP_USER || 'hello@sunshinekids.in'}>`,
      replyTo: email || undefined,
      to: process.env.SMTP_TO || 'hello@sunshinekids.in',
      subject: `New Admission/Contact Inquiry from ${name}`,
      text: `
Name: ${name}
Phone: ${phone}
Email: ${email || 'N/A'}
Child Name: ${child || 'N/A'}
Program: ${program || 'N/A'}

Message:
${message || 'No message provided.'}
      `,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #f0ead6; border-radius: 12px; background-color: #fff9f0;">
          <div style="text-align: center; margin-bottom: 20px;">
            <span style="font-size: 40px;">🌟</span>
            <h2 style="color: #FF6B35; margin: 10px 0 5px;">Sunshine Kids School & Daycare</h2>
            <p style="color: #D4A017; font-weight: bold; margin: 0; font-size: 12px; letter-spacing: 1px; text-transform: uppercase;">New Contact & Admission Inquiry</p>
          </div>
          
          <div style="background-color: #ffffff; border-radius: 8px; padding: 20px; box-shadow: 0 4px 10px rgba(0,0,0,0.02); border: 1px solid #eee;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5; color: #555; width: 160px;">Parent Name:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5; color: #1a1a2e; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5; color: #555;">Phone Number:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5; color: #1a1a2e; font-weight: 600;">${phone}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5; color: #555;">Email Address:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5; color: #1a1a2e;">${email || 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5; color: #555;">Child Name:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5; color: #1a1a2e;">${child || 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; font-weight: bold; border-bottom: 1px solid #f5f5f5; color: #555;">Interested Program:</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f5f5f5; color: #FF6B35; font-weight: bold;">${program || 'N/A'}</td>
              </tr>
            </table>
          </div>

          <div style="margin-top: 20px; padding: 15px; background-color: #ffffff; border-radius: 8px; border: 1px solid #eee; box-shadow: 0 4px 10px rgba(0,0,0,0.02);">
            <strong style="display: block; margin-bottom: 8px; color: #555;">Message/Requirements:</strong>
            <p style="white-space: pre-wrap; margin: 0; line-height: 1.6; color: #222; font-size: 14px;">${message || 'No additional details provided.'}</p>
          </div>
          
          <div style="text-align: center; margin-top: 24px; font-size: 11px; color: #999; border-top: 1px solid #eee; padding-top: 16px;">
            This email was sent automatically from the Sunshine Kids School & Daycare website contact form.
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    // Send confirmation email to parent if provided
    if (email && email.trim() !== '') {
      const confirmationMailOptions = {
        from: `"Sunshine Kids School" <${process.env.SMTP_USER || 'hello@sunshinekids.in'}>`,
        to: email,
        subject: `Thank you for contacting Sunshine Kids School & Daycare! 🌟`,
        text: `
Dear ${name},

Congratulations! You've taken the first exciting step in your child's educational journey. 

We have successfully received your inquiry for the ${program || 'Pre-school'} program. Our admissions coordinator will review your details and contact you within the next 24 working hours to schedule a campus visit or answer any questions you have.

Here are the details you submitted:
- Parent Name: ${name}
- Phone: ${phone}
- Child's Name: ${child || 'N/A'}
- Program: ${program || 'N/A'}

If you have any urgent questions, please feel free to call us at +91 98765 43210.

Warm regards,
Admissions Team
Sunshine Kids School & Daycare
        `,
        html: `
          <div style="font-family: sans-serif; padding: 30px; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #f0ead6; border-radius: 16px; background-color: #ffffff; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
            <div style="text-align: center; margin-bottom: 24px; border-bottom: 2px solid #fff3ee; padding-bottom: 20px;">
              <span style="font-size: 48px; display: inline-block; margin-bottom: 10px;">🌈</span>
              <h1 style="color: #FF6B35; margin: 0 0 8px; font-size: 26px; font-weight: 800;">Welcome to Sunshine Kids!</h1>
              <p style="color: #D4A017; font-weight: 700; margin: 0; font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase;">Where Every Child Shines Bright</p>
            </div>
            
            <div style="line-height: 1.8; color: #444; font-size: 15px;">
              <p>Dear <strong>${name}</strong>,</p>
              
              <p>Congratulations! You have taken the first exciting step in your child's educational journey. We are thrilled that you are considering <strong>Sunshine Kids School & Daycare</strong> for your little one.</p>
              
              <p>We have successfully received your inquiry for the <strong style="color: #FF6B35;">${program || 'Pre-school'}</strong> program. Our admissions coordinator is already reviewing your details and will get in touch with you within the next <strong>24 working hours</strong> to schedule a personalized campus tour and guide you through the next steps.</p>
              
              <div style="background-color: #fff9f0; border-radius: 12px; padding: 20px; border: 1px solid #ffe0cc; margin: 24px 0;">
                <h3 style="margin-top: 0; color: #FF6B35; border-bottom: 1px solid #ffe0cc; padding-bottom: 8px; font-size: 16px; font-weight: 700;">Inquiry Summary</h3>
                <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                  <tr>
                    <td style="padding: 6px 0; color: #777; width: 120px;">Parent Name:</td>
                    <td style="padding: 6px 0; font-weight: 600; color: #2d2d2d;">${name}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #777;">Phone Number:</td>
                    <td style="padding: 6px 0; font-weight: 600; color: #2d2d2d;">${phone}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #777;">Child's Name:</td>
                    <td style="padding: 6px 0; color: #2d2d2d;">${child || 'N/A'}</td>
                  </tr>
                  <tr>
                    <td style="padding: 6px 0; color: #777;">Program:</td>
                    <td style="padding: 6px 0; font-weight: 600; color: #FF6B35;">${program || 'N/A'}</td>
                  </tr>
                </table>
              </div>

              <p>If you have any immediate questions or would like to talk to us directly, please feel free to call our admissions hotline at <a href="tel:+919876543210" style="color: #FF6B35; text-decoration: none; font-weight: bold;">+91 98765 43210</a>.</p>
              
              <p>We look forward to welcoming you and your child to our vibrant campus soon!</p>
            </div>
            
            <div style="margin-top: 36px; border-top: 1px solid #eee; padding-top: 24px; display: flex; align-items: center; gap: 12px;">
              <div style="width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #FFD93D, #FF6B35); display: flex; align-items: center; justify-content: center; font-size: 22px; color: white">🌟</div>
              <div>
                <strong style="color: #2D2D2D; display: block; font-size: 14px;">Admissions & Nurturing Team</strong>
                <span style="color: #999; font-size: 12px;">Sunshine Kids School & Daycare</span>
              </div>
            </div>
            
            <div style="text-align: center; margin-top: 32px; font-size: 11px; color: #aaa; border-top: 1px solid #fafafa; padding-top: 16px;">
              This is an automated confirmation of receipt. Please do not reply directly to this email.
            </div>
          </div>
        `,
      };
      await transporter.sendMail(confirmationMailOptions);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to send message.' },
      { status: 500 }
    );
  }
}

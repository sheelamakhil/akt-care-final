import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { otpStore } from './store';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { identifier } = body;

    if (!identifier) {
      return NextResponse.json({ error: 'Identifier is required' }, { status: 400 });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000;

    otpStore.set(identifier, { otp, expiresAt });

    if (identifier.includes('@')) {
      const emailUser = process.env.EMAIL_USER;
      const emailPass = process.env.EMAIL_PASS;

      if (emailUser && emailPass) {
        try {
          const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
              user: emailUser,
              pass: emailPass,
            },
          });

          await transporter.sendMail({
            from: `"AKT Care" <${emailUser}>`,
            to: identifier,
            subject: 'Your AKT Care Verification Code',
            text: `Your verification code is: ${otp}`,
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px; border-radius: 10px;">
                <h2 style="color: #0d9488;">AKT Care Verification</h2>
                <p>Hello,</p>
                <p>Use the following code to complete your sign-in/sign-up process:</p>
                <div style="background: #f0fdfa; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; color: #0d9488; letter-spacing: 5px; border-radius: 8px; margin: 20px 0;">
                  ${otp}
                </div>
                <p>This code expires in 5 minutes. If you didn't request this, please ignore this email.</p>
                <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
                <p style="font-size: 12px; color: #999; text-align: center;">© ${new Date().getFullYear()} AKT Care Pharmacy</p>
              </div>
            `,
          });
          console.log(`[OTP API] Real email sent to ${identifier}`);
        } catch (emailError) {
          console.error('[OTP API] Mailer failed:', emailError);
        }
      }
    }

    return NextResponse.json({
      success: true,
      message: 'OTP sent successfully',
      debugOtp: process.env.NODE_ENV === 'development' ? otp : undefined
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'OTP API is online' });
}

import { NextResponse } from 'next/server';

// Note: Since this is a serverless environment (Next.js API routes),
// a simple Map in memory will reset on every cold start/deployment.
// In a real production app, you MUST use Redis or a Database (MongoDB/Postgres)
// to store OTPs across different API requests.
// For this development version, we use a shared object to simulate a store.
import { otpStore } from '@/app/api/auth/otp/store';

export async function POST(request: Request) {
  try {
    const { identifier, otp } = await request.json();

    if (!identifier || !otp) {
      return NextResponse.json({ error: 'Identifier and OTP are required' }, { status: 400 });
    }

    const record = otpStore.get(identifier);

    if (!record) {
      return NextResponse.json({ error: 'No OTP request found. Please request a new one.' }, { status: 404 });
    }

    if (Date.now() > record.expiresAt) {
      otpStore.delete(identifier);
      return NextResponse.json({ error: 'OTP has expired. Please request a new one.' }, { status: 400 });
    }

    if (record.otp !== otp) {
      return NextResponse.json({ error: 'Invalid OTP. Please try again.' }, { status: 400 });
    }

    // OTP is valid!
    // In a real app, here you would create a JWT session token or a cookie
    return NextResponse.json({
      success: true,
      message: 'Verification successful',
      user: {
        id: `user_${Math.random().toString(36).substr(2, 9)}`,
        identifier: identifier,
        name: identifier.includes('@') ? identifier.split('@')[0] : 'Customer'
      }
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}

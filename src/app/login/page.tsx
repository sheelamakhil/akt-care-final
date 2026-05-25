"use client";

import { useState } from "react";
import { useAuthStore } from "@/components/auth-store";
import { useRouter } from "next/navigation";
import { Lock, Mail, Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { auth } from "@/lib/firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

export default function LoginPage() {
  const [step, setStep] = useState<'request' | 'verify'>('request');
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState<any>(null);

  const { login } = useAuthStore();
  const router = useRouter();

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!identifier.includes('@')) {
        // Phone Auth Flow (Firebase)
        // Clean number: remove any non-digit characters
        const cleanedNumber = identifier.replace(/\D/g, '');

        if (cleanedNumber.length < 10) {
          throw new Error('Please enter a valid 10-digit mobile number.');
        }

        const phoneNumber = cleanedNumber.startsWith('91') && cleanedNumber.length === 12
          ? `+${cleanedNumber}`
          : `+91${cleanedNumber}`;

        // Initialize Recaptcha
        window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          'size': 'invisible'
        });

        const result = await signInWithPhoneNumber(auth, phoneNumber, window.recaptchaVerifier);
        setConfirmationResult(result);
        setStep('verify');
      } else {
        // Email Auth Flow (Custom API)
        const response = await fetch('/api/auth/otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier }),
        });

        if (!response.ok) throw new Error('Failed to send OTP');
        setStep('verify');
      }
    } catch (error: any) {
      console.error('OTP Request Error:', error);
      alert(error.message || 'Error sending OTP. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (confirmationResult) {
        // Phone Auth Verification (Firebase)
        const result = await confirmationResult.confirm(otp);

        // Check if this user was signing up
        const pendingUser = localStorage.getItem('signup_pending_user');
        if (pendingUser) {
          const userDetails = JSON.parse(pendingUser);
          login({
            id: result.user.uid,
            firstName: userDetails.firstName,
            lastName: userDetails.lastName,
            email: userDetails.email,
            phone: result.user.phoneNumber || userDetails.phone,
          });
          localStorage.removeItem('signup_pending_user');
        } else {
          login({
            id: result.user.uid,
            firstName: 'Customer',
            lastName: '',
            email: '',
            phone: result.user.phoneNumber || identifier,
          });
        }
        router.push('/');
      } else {
        // Email Auth Verification (Custom API)
        const response = await fetch('/api/auth/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier, otp }),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || 'Verification failed');
        }

        // Check if this was a signup flow
        const pendingUser = localStorage.getItem('signup_pending_user');
        if (pendingUser) {
          const userDetails = JSON.parse(pendingUser);
          login({
            id: data.user.id,
            firstName: userDetails.firstName,
            lastName: userDetails.lastName,
            email: userDetails.email,
            phone: userDetails.phone,
          });
          localStorage.removeItem('signup_pending_user');
        } else {
          login({
            id: data.user.id,
            firstName: data.user.name || 'Customer',
            lastName: '',
            email: identifier,
            phone: '',
          });
        }
        router.push('/');
      }
    } catch (error: any) {
      console.error('OTP Verification Error:', error);
      alert(error.message || 'Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-6">
      <div className="max-w-md w-full bg-white rounded-3xl border border-gray-100 shadow-xl p-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 text-teal-600 rounded-2xl mb-4">
            <Lock size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome to AKT Care</h1>
          <p className="text-gray-500">Sign in to manage your health needs</p>
        </div>

        {step === 'request' ? (
          <form onSubmit={handleRequestOtp} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email or Mobile Number</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 flex items-center gap-1">
                    {identifier.includes('@') ? <Mail size={20} /> : <><Phone size={20} /> <span className="text-xs font-medium">+91</span></>}
                  </div>
                  <input
                    required
                    type="text"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Enter your email or mobile"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none transition-all"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-400 italic">
                We'll send a secure OTP to the email or number provided.
              </p>
            </div>
            <button
              disabled={isLoading}
              type="submit"
              className="w-full py-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-100"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>Get OTP <ArrowRight size={20} /></>
              )}
            </button>
            {/* Firebase Recaptcha Container */}
            <div id="recaptcha-container"></div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <div className="space-y-4">
              <div className="text-center mb-4">
                <p className="text-sm text-gray-600">
                  OTP sent to <span className="font-bold text-gray-900">{identifier}</span>
                </p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Enter 6-Digit OTP</label>
                <input
                  required
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="0 0 0 0 0 0"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-teal-500 outline-none text-center text-2xl tracking-widest font-bold"
                />
              </div>
              <button
                type="button"
                onClick={() => setStep('request')}
                className="text-sm text-teal-600 font-medium hover:underline w-full text-center"
              >
                Change email or phone?
              </button>
            </div>
            <button
              disabled={isLoading}
              type="submit"
              className="w-full py-4 bg-teal-600 text-white font-bold rounded-xl hover:bg-teal-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-teal-100"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>Verify & Login <CheckCircle2 size={20} /></>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

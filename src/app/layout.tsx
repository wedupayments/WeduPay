import type { Metadata } from 'next';
import { Inter, Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/features/auth';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
});

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  weight: ['400', '500', '600', '700', '900'],
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  title: {
    template: '%s | WeduPay',
    default: 'WeduPay — Tuition Payments for BYU-Pathway Students in Africa',
  },
  description:
    'Seamless tuition payments for BYU-Pathway students across Africa. Pay with the mobile money or bank account you already use — now live in Zimbabwe.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${geist.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-white antialiased">
    <AuthProvider>{children}</AuthProvider>
</body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Coy | Discover - Find Mutual Crushes',
  description: 'Anonymous crush discovery for campuses and young adults. Mutual matching only - zero leaks guaranteed.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0B0C10] text-white min-h-screen flex justify-center selection:bg-pink-500 selection:text-white">
        <div className="w-full max-w-md min-h-screen flex flex-col relative bg-[#101217] shadow-2xl border-x border-[#1E222D]">
          {children}
        </div>
      </body>
    </html>
  );
}

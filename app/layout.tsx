import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KasuwaAI',
  description: 'AI-powered debt management for small traders'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

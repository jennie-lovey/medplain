import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MedPlain - Prescription Simplified',
  description: 'Turn medical jargon into plain English',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

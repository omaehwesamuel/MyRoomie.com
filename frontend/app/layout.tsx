import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MyRoomie',
  description: 'MyRoomie property and landlord dashboard',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-background text-text font-sans antialiased">
        {children}
      </body>
    </html>
  );
}

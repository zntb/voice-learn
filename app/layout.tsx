import type { Metadata, Viewport } from 'next';
import { Navbar } from '@/components/navbar';
import { Toaster } from 'sonner';
import './globals.css';

export const metadata: Metadata = {
  title: 'VoiceLearn - Master Languages Through Voice',
  description:
    'Practice real conversations with an AI voice tutor. Learn Spanish, French, Japanese, and more through natural voice interactions.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body className='font-sans antialiased min-h-screen bg-background text-foreground'>
        <Navbar />
        <main>{children}</main>
        <Toaster
          theme='dark'
          position='top-right'
          toastOptions={{
            style: {
              background: 'oklch(0.17 0.02 260)',
              border: '1px solid oklch(0.25 0.02 260)',
              color: 'oklch(0.95 0.01 260)',
            },
          }}
        />
      </body>
    </html>
  );
}

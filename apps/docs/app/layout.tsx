import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { RootProvider } from 'fumadocs-ui/provider';
import { Analytics } from '@vercel/analytics/react';
import CursorGlowClient from '@/components/CursorGlowClient';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'InkUI', template: '%s · InkUI' },
  description:
    'shadcn/ui-style terminal component library built on Ink (React for CLI). Copy-paste components. TypeScript. Try live previews before installing.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://inkui-lib.vercel.app',
  ),
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} dark`}
      suppressHydrationWarning
    >
      <body>
        <RootProvider
          theme={{
            defaultTheme: 'dark',
            enableSystem: false,
          }}
        >
          {children}
        </RootProvider>
        <CursorGlowClient />
        <Analytics />
      </body>
    </html>
  );
}

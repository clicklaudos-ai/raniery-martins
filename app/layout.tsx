import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import { revealScript } from '@/components/reveal';

const inter = Inter({ subsets: ['latin'] });

const siteUrl = 'https://ranierymartins.vercel.app';
const title = 'Raniery Martins — Product Owner em saúde digital';
const description =
  'Product Owner em saúde digital. Transformo dores de operação de clínicas e hospitais em produto entregue: do discovery ao PRD, do backlog à validação em produção.';

// favicon.ico, icon.png e apple-icon.png ficam em app/ e entram no <head> pela convenção do Next
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    siteName: 'Raniery Martins',
    title,
    description,
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Raniery Martins, Product Owner em saúde digital',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </head>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

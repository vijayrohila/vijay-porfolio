import './globals.css';

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(site),
  title: 'Vijay Kumar | Full-Stack Developer',
  description: 'Full-stack developer with 10+ years building web apps, dashboards, payment integrations and mobile app backends with Node.js, React, Next.js and Laravel.',
  openGraph: {
    title: 'Vijay Kumar | Full-Stack Developer',
    description: 'Web apps, dashboards and mobile app backends with Node.js, React, Next.js and Laravel.',
    images: ['/photo.jpg'],
  },
};

export const viewport = { themeColor: '#f4efe6' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('anim')" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}

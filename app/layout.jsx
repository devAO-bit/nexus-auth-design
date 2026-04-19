import './globals.css';

export const metadata = {
  title: 'NEXUS — Secure Portal',
  description: 'Premium futuristic authentication portal',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

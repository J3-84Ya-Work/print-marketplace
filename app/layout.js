import './globals.css';
export const metadata = { title: 'PressMart — India\'s Printing Marketplace', description: 'B2B Marketplace for India\'s Printing Industry' };
export default function RootLayout({ children }) {
  return <html lang="en"><body className="bg-slate-50 text-slate-800">{children}</body></html>;
}

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Sidebar from '@/components/Sidebar';
import { ThemeProvider } from '@/components/ThemeProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Smart Quiz App - Quesank',
  description: 'Interactive PDF Question Practice App',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-50 transition-colors duration-300 antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50/50 dark:bg-[#020817] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/50 via-slate-50/50 to-slate-50/50 dark:from-blue-900/10 dark:via-slate-950 dark:to-slate-950 relative">
              <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-800/25 [mask-image:linear-gradient(0deg,transparent,black)] pointer-events-none -z-10" />
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

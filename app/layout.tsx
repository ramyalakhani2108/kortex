import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_BLOG_TITLE || 'Kortex Blog',
  description: process.env.NEXT_PUBLIC_BLOG_DESCRIPTION || 'A modern blogging platform',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000',
    siteName: process.env.NEXT_PUBLIC_BLOG_TITLE || 'Kortex Blog',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <header className="border-b bg-white">
          <nav className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              <a href="/" className="text-2xl font-bold text-black">
                Kortex
              </a>
              <div className="flex gap-6">
                <a href="/" className="text-gray-600 hover:text-gray-900">
                  Home
                </a>
                <a href="/blog" className="text-gray-600 hover:text-gray-900">
                  Blog
                </a>
              </div>
            </div>
          </nav>
        </header>

        <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">{children}</main>

        <footer className="border-t bg-gray-50 py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-center text-gray-600">
              © {new Date().getFullYear()} {process.env.NEXT_PUBLIC_BLOG_TITLE || 'Kortex'}. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

import { fonts } from '@/lib/fonts';
import '@/styles/globals.css'


// Canonical MetaTAg Section Start
export const metadata = {
  title: 'Website Name',
  description: 'Website_Description',
  other: {
    "google-site-verification": process.env.NEXT_PUBLIC_GOOGLE_CONSOLE // Google Search Console Verification
  },
  alternates: {
    canonical: "http://localhost:3000",
  },
  icons: {
    other: [
      {
        rel: 'preconnect',
        url: 'localhost:3000',
      },
    ],
  },
};
// Canonical MetaTAg Section End


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
       {/* Body Section Start */}
      <body suppressHydrationWarning={true} className={fonts.className}>
          {children}
        </body>
       {/* Body Section End */}
    </html>
  )
}

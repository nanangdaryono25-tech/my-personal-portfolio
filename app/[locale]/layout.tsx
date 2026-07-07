import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Preloader from "@/components/Preloader";
import { Locale } from "@/lib/dictionary";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://deftvalian.vercel.app"),
  title: {
    default: "Nanang Daryono | IoT Engineer",
    template: "%s | Nanang Daryono",
  },
  description:
    "Website portofolio personal IoT Engineer yang colorful dan interaktif.",
  openGraph: {
    title: "Nanang Daryono | IoT Engineer",
    description: "Portofolio interaktif dan modern dari seorang IoT Engineer.",
    url: "/",
    siteName: "Nanang Daryono",
    images: [
      { 
        url: "/images/hero.webp",
        width: 1200,
        height: 630,
        alt: "Nanang Daryono Portfolio Thumbnail",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nanang Daryono | IoT Engineer",
    description: "Portofolio interaktif dan modern dari seorang IoT Engineer.",
    images: ["/images/hero.webp"],
  },
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  // 1. PERUBAHAN DISINI: 'Locale' diganti jadi 'string' agar Next.js tidak marah
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <html lang={locale}>
      <body
        className={`${plusJakartaSans.className} bg-brand-bg text-brand-text antialiased selection:bg-brand-pink selection:text-white `}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.onerror = function(message, source, lineno, colno, error) {
                var div = document.createElement('div');
                div.style.position = 'fixed';
                div.style.top = '0';
                div.style.left = '0';
                div.style.width = '100%';
                div.style.backgroundColor = '#ef4444';
                div.style.color = 'white';
                div.style.zIndex = '999999';
                div.style.padding = '12px';
                div.style.fontSize = '12px';
                div.style.fontFamily = 'monospace';
                div.style.wordBreak = 'break-all';
                div.innerHTML = '<strong>JS Error:</strong> ' + message + '<br><small>' + source + ':' + lineno + '</small>';
                document.body.appendChild(div);
              };
            `,
          }}
        />
        <Preloader />

        {/* 2. PERUBAHAN DISINI: Tambahkan 'as Locale' agar komponen Navbar tetap aman */}
        <Navbar locale={locale as Locale} />

        <main className="pt-14 min-h-screen px-6 md:px-12 max-w-6xl mx-auto w-full overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}

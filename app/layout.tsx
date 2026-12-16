import type { Metadata } from "next";
import { Geist, Geist_Mono, Oswald } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { StripExtensionAttrs } from "@/components/utility/strip-extension-attrs";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const oswaldDisplay = Oswald({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Amaanah | Fresh British Smash Burgers & Gourmet Takeaway",
  description:
    "Order the juiciest 100% Halal British beef smash burgers, loaded fries, craft shakes, and signature dips from Amaanah. Fast UK delivery & click & collect.",
  keywords: [
    "amaanah burgers",
    "burger takeaway london",
    "halal smash burger",
    "loaded fries london",
    "amaanah takeaway",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${oswaldDisplay.variable} antialiased`}
    >
      <body
        suppressHydrationWarning className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary selection:text-primary-foreground transition-colors duration-200">
        <StripExtensionAttrs />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

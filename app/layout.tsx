import type { Metadata } from "next";
import { Archivo, Inter, Poppins, Roboto } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/nav-bar";
import Footer from "@/components/footer";
import NextTopLoader from "nextjs-toploader";
import { Toaster } from "sonner";
import { StripeProvider } from "@/contexts/stripe-wrapper";
import QueryProvider from "@/contexts/query-client";
import { UserProfileProvider } from "@/contexts/profile-wrapper";
import { ChatServiceProvider } from "@/contexts/chat-provider";
import { GoogleOAuthProvider } from "@react-oauth/google";
// Load fonts with specific subsets and weights
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
  variable: "--font-roboto", // Not used but required by TypeScript
  style: "normal",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter", // Not used but required by TypeScript
  style: "normal",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins", // Not used but required by TypeScript
  style: "normal",
});
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-archivo", // Not used but required by TypeScript
  style: "normal",
});

export const metadata: Metadata = {
  title: "DealDome",
  description: "Classified platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${roboto.variable} ${archivo.variable}`}
    >
      <GoogleOAuthProvider clientId={process.env.GOOGLE_CLIENT_ID!}>
        <StripeProvider>
          <QueryProvider>
            <body className={`antialiased`}>
              <NextTopLoader showSpinner={false} color="#2563EB" />
              <main>
                <ChatServiceProvider>
                  <UserProfileProvider>
                    <TopBar />
                    <Toaster richColors position="top-right" />
                    {children}
                    <Footer />
                  </UserProfileProvider>
                </ChatServiceProvider>
              </main>
            </body>
          </QueryProvider>
        </StripeProvider>
        ...
      </GoogleOAuthProvider>
    </html>
  );
}

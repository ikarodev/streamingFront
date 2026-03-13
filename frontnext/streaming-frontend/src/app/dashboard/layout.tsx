import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import Navbar from '@/components/Navbar';
import { AppProvider } from '@/contexts/AppContext';


const rubik = Rubik({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HandsPlay",
  description: "HandsPlay Streaming",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppProvider>
      <html lang="en">
        <body className={rubik.className}>
          <Navbar />
          {children}
        </body>
      </html>
    </AppProvider>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Davis Kuriakose | Senior Software Engineer",
  description:
    "Senior Software Engineer with 13+ years of experience in Java, Spring Boot, AWS, and distributed systems. Based in Berlin, Germany.",
  keywords: [
    "Davis Kuriakose",
    "Senior Software Engineer",
    "Java",
    "Spring Boot",
    "AWS",
    "Kubernetes",
    "Berlin",
    "Backend Developer",
  ],
  openGraph: {
    title: "Davis Kuriakose | Senior Software Engineer",
    description:
      "Senior Software Engineer with 13+ years of experience architecting high-availability distributed systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen" suppressHydrationWarning>{children}</body>
    </html>
  );
}

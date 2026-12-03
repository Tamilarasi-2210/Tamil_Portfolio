import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tamilarasi M | Frontend Developer",
  description:
    "Portfolio of Tamilarasi M, a Frontend Developer experienced in React.js, Next.js, JavaScript, Redux and Tailwind CSS.",
  keywords: ["Frontend Developer", "React Developer", "Next.js", "Tamilarasi M"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

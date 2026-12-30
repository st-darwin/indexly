import type { Metadata } from "next"
import { Poppins, Bebas_Neue } from "next/font/google"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas-neue",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Indexly",
  description: "University library management and verification",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${bebasNeue.variable} dark`}>
      <body className="bg-dark-100 font-sans text-light-300 antialiased">
        {children}
      </body>
    </html>
  )
}

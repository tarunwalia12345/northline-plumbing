import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
const inter=Inter({subsets:["latin"],variable:"--font-inter"});
const manrope=Manrope({subsets:["latin"],variable:"--font-manrope"});
export const metadata:Metadata={title:"Northline | Plumbing & Heating",description:"Fictional plumbing and heating portfolio concept for Greater Manchester.",robots:{index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-GB"><body className={`${inter.variable} ${manrope.variable} pb-20 md:pb-0`}>{children}</body></html>;}

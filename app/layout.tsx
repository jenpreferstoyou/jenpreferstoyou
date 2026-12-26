import type {Metadata} from "next";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
export const metadata:Metadata={title:"JENPREFERSTOYOU",description:"One umbrella. Different experiences. A public library of writings and reflections.",...(process.env.NEXT_PUBLIC_SITE_URL?{metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL)}:{})};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body><div className="shell"><SiteHeader/>{children}<SiteFooter/></div></body></html>}
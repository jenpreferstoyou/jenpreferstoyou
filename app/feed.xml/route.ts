import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
const site = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "http://localhost:3000");
function escapeXml(value: string) { return value.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&apos;"); }
export async function GET() {
 try {
  const supabase=await createClient();
  const {data}=await supabase.from("articles").select("slug,title,subtitle,published_at,publications!inner(slug,title,is_published)").eq("status","published").eq("publications.is_published",true).order("published_at",{ascending:false}).limit(50);
  const items=(data??[]).map((article:any)=>{
   const publication=Array.isArray(article.publications)?article.publications[0]:article.publications;
   const url=`${site}/read/${publication?.slug??"archive"}/${article.slug}`;
   return `<item><title>${escapeXml(article.title)}</title><description>${escapeXml(article.subtitle??"")}</description><link>${escapeXml(url)}</link><guid>${escapeXml(url)}</guid>${article.published_at?`<pubDate>${new Date(article.published_at).toUTCString()}</pubDate>`:""}</item>`;
  }).join("");
  const xml=`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>JENPREFERSTOYOU</title><link>${escapeXml(site)}</link><description>Public writings and reflections under one umbrella.</description>${items}</channel></rss>`;
  return new NextResponse(xml,{headers:{"Content-Type":"application/rss+xml; charset=utf-8","Cache-Control":"public, s-maxage=300, stale-while-revalidate=600"}});
 } catch { return new NextResponse("RSS feed is not configured yet.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}}); }
}
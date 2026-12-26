import Link from "next/link";
import { notFound } from "next/navigation";
import ReaderTools from "@/components/reader-tools";
import { createClient } from "@/lib/supabase/server";

type Props={params:Promise<{slug:string}>};
function extractText(value:unknown):string{
 if(typeof value==="string")return value;
 if(Array.isArray(value))return value.map(extractText).filter(Boolean).join("\n\n");
 if(value&&typeof value==="object"){
  const item=value as Record<string,unknown>;
  if(typeof item.text==="string")return item.text;
  if(typeof item.content==="string"||Array.isArray(item.content))return extractText(item.content);
  if(Array.isArray(item.children))return extractText(item.children);
  if(Array.isArray(item.blocks))return extractText(item.blocks);
 }
 return "";
}
export default async function ReadArticle({params}:Props){
 const {slug}=await params;
 const supabase=await createClient();
 const {data:article}=await supabase.from("articles").select("id,slug,title,subtitle,body,published_at,publications!inner(slug,title,is_published)").eq("slug",slug).eq("status","published").eq("publications.is_published",true).maybeSingle();
 if(!article)notFound();
 const publication=Array.isArray(article.publications)?article.publications[0]:article.publications;
 const body=extractText(article.body);
 return <main className="main reading"><div className="eyebrow">{publication?.title??"JENPREFERSTOYOU"}</div><h1 style={{fontSize:"clamp(38px,5vw,58px)"}}>{article.title}</h1>{article.subtitle&&<p className="lead">{article.subtitle}</p>}<ReaderTools articleSlug={article.slug}/><article className="reading-content">{body?body.split(/\n\n+/).map((paragraph,index)=><p key={index}>{paragraph}</p>):<p className="note">This article's content format is not yet supported by the public reader. Please contact the site owner.</p>}</article><hr className="rule"/><p className="note">Originally published {article.published_at?new Date(article.published_at).toLocaleDateString("en",{year:"numeric",month:"long",day:"numeric"}):"on JENPREFERSTOYOU"}.</p><Link href="/publications">← Back to publications</Link></main>;
}
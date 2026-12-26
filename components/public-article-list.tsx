import Link from "next/link";
import {createClient} from "@/lib/supabase/server";
type Props={publicationSlug?:string;limit?:number};
export default async function PublicArticleList({publicationSlug,limit=100}:Props){
 let supabase: Awaited<ReturnType<typeof createClient>>;
 try { supabase=await createClient(); } catch { return <div className="callout"><p>The public library is being configured.</p><p className="note">Please return later to browse published entries.</p></div>; }
 let query=supabase.from("articles").select("slug,title,subtitle,published_at,publications!inner(slug,title,is_published)").eq("status","published").eq("publications.is_published",true).order("published_at",{ascending:false}).limit(limit);
 if(publicationSlug)query=query.eq("publications.slug",publicationSlug);
 const {data,error}=await query;
 if(error)return <p className="note">The public archive is temporarily unavailable.</p>;
 if(!data?.length)return <div className="callout"><p>No public articles have been published in this collection yet.</p><p className="note">New work will appear here once it is published by the creator.</p></div>;
 return <div className="tiles">{data.map((article:any)=>{const publication=Array.isArray(article.publications)?article.publications[0]:article.publications;return <article className="tile" key={article.slug+"-"+publication?.slug}><div className="status">{publication?.title??"JENPREFERSTOYOU"}{article.published_at?" · "+new Date(article.published_at).toLocaleDateString("en",{year:"numeric",month:"short",day:"numeric"}):""}</div><h3>{article.title}</h3>{article.subtitle&&<p className="note">{article.subtitle}</p>}<Link href={"/read/"+publication?.slug+"/"+article.slug}>Read article →</Link></article>})}</div>;
}
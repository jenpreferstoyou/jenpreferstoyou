import Link from "next/link";
import {notFound} from "next/navigation";
import ReaderTools from "@/components/reader-tools";
import {createClient} from "@/lib/supabase/server";
type Props={params:Promise<{publicationSlug:string;slug:string}>};
function extractText(value:unknown):string{
 if(typeof value==="string")return value;
 if(Array.isArray(value))return value.map(extractText).filter(Boolean).join("\n\n");
 if(value&&typeof value==="object"){const item=value as Record<string,unknown>;if(typeof item.text==="string")return item.text;if(typeof item.content==="string"||Array.isArray(item.content))return extractText(item.content);if(Array.isArray(item.children))return extractText(item.children);if(Array.isArray(item.blocks))return extractText(item.blocks);}
 return "";
}
export default async function PublicArticle({params}:Props){
 const {publicationSlug,slug}=await params;
 const supabase=await createClient();
 const {data:article}=await supabase.from("articles").select("id,slug,title,subtitle,body,published_at,publication_id,publications!inner(slug,title,is_published)").eq("slug",slug).eq("publications.slug",publicationSlug).eq("status","published").eq("publications.is_published",true).maybeSingle();
 if(!article)notFound();
 const {data:related}=await supabase.from("articles").select("slug,title").eq("publication_id",article.publication_id).eq("status","published").neq("id",article.id).order("published_at",{ascending:false}).limit(3);
 const publication=Array.isArray(article.publications)?article.publications[0]:article.publications;
 const body=extractText(article.body);
 return <main className="main reading"><div className="eyebrow">{publication?.title??"JENPREFERSTOYOU"}</div><h1 style={{fontSize:"clamp(38px,5vw,58px)"}}>{article.title}</h1>{article.subtitle&&<p className="lead">{article.subtitle}</p>}<ReaderTools articleId={article.id} articleSlug={publicationSlug+"/"+article.slug}/><article className="reading-content">{body?body.split(/\n\n+/).map((paragraph,index)=><p key={index}>{paragraph}</p>):<p className="note">This article has no readable text content yet.</p>}</article><hr className="rule"/><p className="note">Originally published {article.published_at?new Date(article.published_at).toLocaleDateString("en",{year:"numeric",month:"long",day:"numeric"}):"on JENPREFERSTOYOU"}.</p><Link href={"/writings/"+publicationSlug}>← Back to collection</Link>{related?.length?<section style={{marginTop:48}}><h2>You might relate to these</h2><ul className="list">{related.map((item:any)=><li key={item.slug}><Link href={"/read/"+publicationSlug+"/"+item.slug}>{item.title}</Link></li>)}</ul></section>:null}</main>;
}
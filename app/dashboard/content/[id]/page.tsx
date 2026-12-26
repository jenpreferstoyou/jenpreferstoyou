import Link from "next/link";
import {notFound,redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
import {updateArticle} from "../../actions";
type Props={params:Promise<{id:string}>};
export default async function EditArticle({params}:Props){
 const{id}=await params;const supabase=await createClient();const{data:{user}}=await supabase.auth.getUser();const ownerId=process.env.SUPABASE_OWNER_USER_ID;
 if(!user)redirect("/login?next=/dashboard/content");
 if(!ownerId||user.id!==ownerId||user.app_metadata?.role!=="owner")return <main className="main dashboard"><h1>Owner access only</h1><Link href="/">Return home</Link></main>;
 const[{data:article},{data:publications}]=await Promise.all([supabase.from("articles").select("id,title,slug,subtitle,body,publication_id").eq("id",id).maybeSingle(),supabase.from("publications").select("id,title").order("title")]);
 if(!article)notFound();const body=article.body&&typeof article.body==="object"&&"text" in article.body?String((article.body as {text:unknown}).text??""):"";
 return <main className="main dashboard"><div className="eyebrow">Creator workspace / Editing</div><h1>Edit article</h1><form action={updateArticle} className="tile"><input type="hidden" name="id" value={article.id}/><div className="field"><label>Publication</label><select name="publication_id" defaultValue={article.publication_id??""} required>{(publications??[]).map(item=><option key={item.id} value={item.id}>{item.title}</option>)}</select></div><div className="field"><label>Title</label><input name="title" defaultValue={article.title} required maxLength={180}/></div><div className="field"><label>URL slug</label><input name="slug" defaultValue={article.slug} required/></div><div className="field"><label>Subtitle</label><input name="subtitle" defaultValue={article.subtitle??""} maxLength={240}/></div><div className="field"><label>Article text</label><textarea name="body" defaultValue={body} rows={20} required/></div><button className="button" type="submit">Save changes</button></form><p className="note"><Link href="/dashboard/content">← Back to content studio</Link></p></main>;
}
import {notFound,redirect} from "next/navigation";
import {createClient} from "@/lib/supabase/server";
type Props={params:Promise<{slug:string}>};
export default async function LegacyArticleRoute({params}:Props){
 const{slug}=await params;const supabase=await createClient();
 const{data}=await supabase.from("articles").select("slug,publications!inner(slug,is_published)").eq("slug",slug).eq("status","published").eq("publications.is_published",true).limit(2);
 if(!data?.length)notFound();
 if(data.length!==1)redirect("/publications");
 const publication=Array.isArray(data[0].publications)?data[0].publications[0]:data[0].publications;
 redirect("/read/"+publication.slug+"/"+data[0].slug);
}
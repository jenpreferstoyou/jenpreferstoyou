"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function requireOwner(){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 const ownerId=process.env.SUPABASE_OWNER_USER_ID;
 if(!user||!ownerId||user.id!==ownerId||(user.app_metadata?.role!=="owner"))throw new Error("Owner access is not configured for this account.");
 return supabase;
}
function cleanSlug(value:string){return value.trim().toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/^-|-$/g,"").slice(0,90);}
export async function createPublication(formData:FormData){
 const supabase=await requireOwner();
 const title=String(formData.get("title")??"").trim();
 const slug=cleanSlug(String(formData.get("slug")??title));
 const language=String(formData.get("language")??"en");
 const description=String(formData.get("description")??"").trim();
 if(!title||!slug)throw new Error("A title and valid slug are required.");
 const {error}=await supabase.from("publications").insert({title,slug,language,description,is_published:false});
 if(error)throw new Error(error.message);
 revalidatePath("/dashboard");revalidatePath("/dashboard/content");
 redirect("/dashboard/content");
}
export async function createArticle(formData:FormData){
 const supabase=await requireOwner();
 const title=String(formData.get("title")??"").trim();
 const slug=cleanSlug(String(formData.get("slug")??title));
 const publicationId=String(formData.get("publication_id")??"");
 const subtitle=String(formData.get("subtitle")??"").trim();
 const body=String(formData.get("body")??"").trim();
 if(!title||!slug||!publicationId||!body)throw new Error("Title, slug, publication, and article text are required.");
 const {error}=await supabase.from("articles").insert({title,slug,publication_id:publicationId,subtitle,body:{text:body},status:"draft"});
 if(error)throw new Error(error.message);
 revalidatePath("/dashboard/content");revalidatePath("/publications");
 redirect("/dashboard/content");
}
export async function setArticleStatus(formData:FormData){
 const supabase=await requireOwner();
 const id=String(formData.get("id")??"");
 const status=String(formData.get("status")??"");
 if(!id||!["draft","published","archived"].includes(status))throw new Error("Invalid article status.");
 const {error}=await supabase.from("articles").update({status,published_at:status==="published"?new Date().toISOString():null}).eq("id",id);
 if(error)throw new Error(error.message);
 revalidatePath("/dashboard/content");revalidatePath("/publications");revalidatePath("/archive");
}

export async function updateArticle(formData:FormData){
 const supabase=await requireOwner();
 const id=String(formData.get("id")??"");
 const title=String(formData.get("title")??"").trim();
 const slug=cleanSlug(String(formData.get("slug")??title));
 const publicationId=String(formData.get("publication_id")??"");
 const subtitle=String(formData.get("subtitle")??"").trim();
 const body=String(formData.get("body")??"").trim();
 if(!id||!title||!slug||!publicationId||!body)throw new Error("All article fields are required.");
 const {error}=await supabase.from("articles").update({title,slug,publication_id:publicationId,subtitle,body:{text:body}}).eq("id",id);
 if(error)throw new Error(error.message);
 revalidatePath("/dashboard/content");revalidatePath("/archive");revalidatePath("/publications");
 redirect("/dashboard/content");
}
export async function updatePublication(formData:FormData){
 const supabase=await requireOwner();
 const id=String(formData.get("id")??"");
 const title=String(formData.get("title")??"").trim();
 const slug=cleanSlug(String(formData.get("slug")??title));
 const language=String(formData.get("language")??"en");
 const description=String(formData.get("description")??"").trim();
 const isPublished=String(formData.get("is_published")??"") === "true";
 if(!id||!title||!slug)throw new Error("Publication title and slug are required.");
 const {error}=await supabase.from("publications").update({title,slug,language,description,is_published:isPublished}).eq("id",id);
 if(error)throw new Error(error.message);
 revalidatePath("/dashboard/content");revalidatePath("/publications");revalidatePath("/archive");
}

export async function submitReaderCorner(formData:FormData){
 const supabase=await createClient();const{data:{user}}=await supabase.auth.getUser();
 if(!user)redirect("/login?next=/reader-corner");
 const body=String(formData.get("body")??"").trim();
 const displayName=String(formData.get("display_name")??"").trim().slice(0,60);
 if(body.length<1||body.length>3000)throw new Error("Your entry must be between 1 and 3,000 characters.");
 const{error}=await supabase.from("reader_corner_submissions").insert({user_id:user.id,display_name:displayName||"Reader",body,status:"pending"});
 if(error)throw new Error(error.message);
 revalidatePath("/reader-corner");redirect("/reader-corner?submitted=1");
}
export async function moderateReaderCorner(formData:FormData){
 const supabase=await requireOwner();const id=String(formData.get("id")??"");const status=String(formData.get("status")??"");
 if(!id||!["approved","rejected"].includes(status))throw new Error("Invalid moderation action.");
 const{error}=await supabase.from("reader_corner_submissions").update({status,reviewed_at:new Date().toISOString()}).eq("id",id);
 if(error)throw new Error(error.message);
 revalidatePath("/dashboard/content");revalidatePath("/reader-corner");
}

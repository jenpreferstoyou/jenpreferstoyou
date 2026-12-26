import {NextResponse} from "next/server";
import {createClient} from "@/lib/supabase/server";
export async function GET(request:Request){
 const url=new URL(request.url);const code=url.searchParams.get("code");const requestedNext=url.searchParams.get("next");
 const next=requestedNext&&requestedNext.startsWith("/")&&!requestedNext.startsWith("//")?requestedNext:"/";
 if(code){const supabase=await createClient();const{error}=await supabase.auth.exchangeCodeForSession(code);if(error)return NextResponse.redirect(new URL("/login?error=verification",url.origin));
  if(next==="/"){const{data:{user}}=await supabase.auth.getUser();if(user){const{data:profile}=await supabase.from("profiles").select("username").eq("id",user.id).maybeSingle();if(!profile?.username)return NextResponse.redirect(new URL("/complete-profile",url.origin));}}
 }
 return NextResponse.redirect(new URL(next,url.origin));
}
import{NextResponse}from'next/server';import data from'@/data/academy.json';
export async function GET(request){const{searchParams}=new URL(request.url);const cat=searchParams.get('category');
let courses=data.courses;if(cat&&cat!=='all')courses=courses.filter(c=>c.category===cat);
return NextResponse.json({courses,total:courses.length});}

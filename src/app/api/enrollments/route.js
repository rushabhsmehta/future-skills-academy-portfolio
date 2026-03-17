import{NextResponse}from'next/server';
let enrollments=[];
export async function GET(){return NextResponse.json({enrollments,total:enrollments.length});}
export async function POST(request){try{const body=await request.json();if(!body.name||!body.email||!body.courseId)return NextResponse.json({error:'Name, email, and course required.'},{status:400});
const enrollment={id:Date.now(),...body,status:'active',enrolledAt:new Date().toISOString()};enrollments.push(enrollment);
return NextResponse.json({message:'Enrollment successful!',enrollment},{status:201});}catch{return NextResponse.json({error:'Invalid request.'},{status:400});}}

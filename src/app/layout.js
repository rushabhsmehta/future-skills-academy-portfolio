import{Inter}from"next/font/google";import"./globals.css";import Navbar from"@/components/Navbar";import Footer from"@/components/Footer";
const inter=Inter({subsets:["latin"],variable:"--font-body",display:"swap"});
export const metadata={title:"Future Skills Academy | Learn Tech Skills That Matter",description:"Master in-demand tech skills with expert-led courses. Web development, data science, UI/UX design, cloud computing, and more."};
export default function RootLayout({children}){return(<html lang="en"className={inter.variable}><body><Navbar/><main>{children}</main><Footer/></body></html>);}

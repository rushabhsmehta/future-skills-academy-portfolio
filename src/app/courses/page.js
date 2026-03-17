'use client';import{useState}from'react';import Link from'next/link';import{Clock,BookOpen,Users,Star}from'lucide-react';
import data from'@/data/academy.json';
export default function CoursesPage(){const[filter,setFilter]=useState('all');
const cats=['all','development','data-science','design','marketing'];
const filtered=filter==='all'?data.courses:data.courses.filter(c=>c.category===filter);
const gradients=['var(--gradient-main)','linear-gradient(135deg,#8b5cf6,#ec4899)','linear-gradient(135deg,#10b981,#3b82f6)','linear-gradient(135deg,#f59e0b,#ef4444)','linear-gradient(135deg,#06b6d4,#8b5cf6)','linear-gradient(135deg,#ec4899,#f59e0b)'];
return(<><div className="page-header"><span className="section-label">Learn & Grow</span><h1>All Courses</h1><div className="divider"/><p>Industry-aligned curriculum designed for career transformation</p></div>
<section className="section"style={{paddingTop:'var(--space-8)'}}><div className="container">
<div className="filter-tabs">{cats.map(c=>(<button key={c}className={`filter-tab ${filter===c?'active':''}`}onClick={()=>setFilter(c)}style={{textTransform:'capitalize'}}>{c==='all'?'All Courses':c.replace('-',' ')}</button>))}</div>
<div className="grid-3">{filtered.map((c,i)=>(<div key={c.id}className="course-card animate-fade-in-up"style={{animationDelay:`${i*.08}s`}}>
<div className="course-image" style={{backgroundImage: `url(${c.icon})`, backgroundSize: 'cover', backgroundPosition: 'center', fontSize: 0}}><span className="course-tag">{c.level}</span></div>
<div className="course-body"><span className="course-category">{c.category.replace('-',' ')}</span><h3 className="course-title">{c.title}</h3><p className="course-desc">{c.description}</p>
<div className="course-meta"><span><Clock size={12}/>{c.duration}</span><span><BookOpen size={12}/>{c.modules} modules</span><span><Users size={12}/>{c.students.toLocaleString()}</span><span><Star size={12}/>{c.rating}</span></div>
<div className="course-footer"><div className="course-pricing"><span className="course-price">₹{c.price.toLocaleString()}</span><span className="course-original">₹{c.originalPrice.toLocaleString()}</span></div>
<Link href="/enroll"className="btn btn-primary"style={{padding:'var(--space-2) var(--space-5)',fontSize:'var(--text-xs)'}}>Enroll</Link></div></div></div>))}</div>
</div></section></>);}

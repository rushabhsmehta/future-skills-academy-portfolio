import Link from'next/link';import{ArrowRight,GraduationCap,BookOpen,Users,Trophy,Clock,Star,Play,Zap,Award,Target}from'lucide-react';
import data from'@/data/academy.json';
export default function Home(){
return(<>
<section className="hero"><div className="hero-content"><div className="hero-badge"><GraduationCap size={14}/>Learn Skills That Matter</div>
<h1 className="hero-title">Master the<br/><span className="gradient">Future of Tech</span></h1>
<p className="hero-description">Industry-leading courses taught by experts from Google, Microsoft, and top startups. Launch or level up your tech career with hands-on projects.</p>
<div className="hero-actions"><Link href="/courses"className="btn btn-primary">Explore Courses <ArrowRight size={16}/></Link><Link href="/enroll"className="btn btn-outline"><Play size={14}/>Start Free Trial</Link></div></div></section>

<section className="section"style={{paddingTop:0}}><div className="container"><div className="stats-bar">
<div className="animate-fade-in-up animate-delay-1"><span className="stat-number">{data.stats.students}</span><span className="stat-label">Students</span></div>
<div className="animate-fade-in-up animate-delay-2"><span className="stat-number">{data.stats.courses}</span><span className="stat-label">Courses</span></div>
<div className="animate-fade-in-up animate-delay-3"><span className="stat-number">{data.stats.placements}</span><span className="stat-label">Placement Rate</span></div>
<div className="animate-fade-in-up animate-delay-4"><span className="stat-number">{data.stats.rating}</span><span className="stat-label">Avg Rating</span></div></div></div></section>

<section className="section"><div className="container"><div className="section-header"><span className="section-label">Popular Courses</span><h2 className="section-title">Trending This Month</h2><div className="divider"/><p className="section-subtitle">Industry-aligned curriculum with real-world projects and mentorship</p></div>
<div className="grid-3">{data.courses.slice(0,3).map((c,i)=>(<div key={c.id}className={`course-card animate-fade-in-up animate-delay-${i+1}`}>
<div className="course-image" style={{backgroundImage: `url(${c.icon})`, backgroundSize: 'cover', backgroundPosition: 'center', fontSize: 0}}><span className="course-tag">{c.level}</span></div>
<div className="course-body"><span className="course-category">{c.category.replace('-',' ')}</span><h3 className="course-title">{c.title}</h3><p className="course-desc">{c.description}</p>
<div className="course-meta"><span><Clock size={12}/>{c.duration}</span><span><BookOpen size={12}/>{c.modules} modules</span><span><Users size={12}/>{c.students.toLocaleString()} students</span><span><Star size={12}/>{c.rating}</span></div>
<div className="course-footer"><div className="course-pricing"><span className="course-price">₹{c.price.toLocaleString()}</span><span className="course-original">₹{c.originalPrice.toLocaleString()}</span></div>
<Link href="/enroll"className="btn btn-primary"style={{padding:'var(--space-2) var(--space-5)',fontSize:'var(--text-xs)'}}>Enroll</Link></div></div></div>))}</div>
<div style={{textAlign:'center',marginTop:'var(--space-12)'}}><Link href="/courses"className="btn btn-secondary">View All Courses <ArrowRight size={16}/></Link></div></div></section>

<section className="section"style={{background:'#f1f5f9'}}><div className="container"><div className="section-header"><span className="section-label">Why FutureSkills</span><h2 className="section-title">The FutureSkills Advantage</h2><div className="divider"/></div>
<div className="grid-4">{[{icon:<Zap size={28}/>,t:'Live Projects',d:'Build real products used by real users'},{icon:<Award size={28}/>,t:'Industry Certs',d:'Get certificates recognized by top companies'},{icon:<Target size={28}/>,t:'Career Support',d:'Resume reviews, mock interviews, and placement assistance'},{icon:<Trophy size={28}/>,t:'92% Placement',d:'Our graduates land jobs at top tech companies'}].map((it,i)=>(
<div key={i}className={`feature-card animate-fade-in-up animate-delay-${i+1}`}><div className="feature-icon">{it.icon}</div><h3 style={{marginBottom:'var(--space-2)',fontSize:'var(--text-base)'}}>{it.t}</h3><p style={{fontSize:'var(--text-sm)',color:'var(--text-secondary)'}}>{it.d}</p></div>))}</div></div></section>

<section className="section"><div className="container"><div className="section-header"><span className="section-label">Learn from the Best</span><h2 className="section-title">Expert Instructors</h2><div className="divider"/></div>
<div className="grid-4">{data.instructors.map((inst,i)=>(<div key={inst.id}className={`instructor-card animate-fade-in-up animate-delay-${i+1}`}>
<div className="instructor-avatar"><img src={inst.avatar} alt="avatar" style={{width:'100%',height:'100%',borderRadius:'inherit',objectFit:'cover'}}/></div><h3 style={{fontSize:'var(--text-lg)',fontWeight:700,marginBottom:'var(--space-1)'}}>{inst.name}</h3>
<p style={{fontSize:'var(--text-sm)',color:'var(--accent)',marginBottom:'var(--space-3)'}}>{inst.role}</p>
<p style={{fontSize:'var(--text-xs)',color:'var(--text-muted)',marginBottom:'var(--space-4)'}}>{inst.expertise}</p>
<div style={{display:'flex',justifyContent:'center',gap:'var(--space-6)'}}>
<div><span style={{fontWeight:700,color:'var(--accent)'}}>{inst.students.toLocaleString()}</span><br/><span style={{fontSize:'var(--text-xs)',color:'var(--text-muted)'}}>Students</span></div>
<div><span style={{fontWeight:700,color:'var(--accent)'}}>⭐ {inst.rating}</span><br/><span style={{fontSize:'var(--text-xs)',color:'var(--text-muted)'}}>Rating</span></div></div></div>))}</div></div></section>

<section className="section"style={{background:'#f1f5f9'}}><div className="container"><div className="section-header"><span className="section-label">Success Stories</span><h2 className="section-title">Student Transformations</h2><div className="divider"/></div>
<div className="grid-2">{data.testimonials.map((r,i)=>(<div key={r.id}className={`review-card animate-fade-in-up animate-delay-${i+1}`}>
<div className="review-header"><div className="review-avatar"><img src={r.avatar} alt="avatar" style={{width:'100%',height:'100%',borderRadius:'inherit',objectFit:'cover'}}/></div><div><h4 style={{fontWeight:600}}>{r.name}</h4><span style={{fontSize:'var(--text-xs)',color:'var(--text-muted)'}}>{r.role}</span></div></div>
<div className="review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div>
<p className="review-text">{r.comment}</p><span className="review-tag">{r.course}</span></div>))}</div></div></section>

<section className="section"><div className="container"><div className="cta-section">
<h2 style={{fontSize:'var(--text-4xl)',marginBottom:'var(--space-4)',color:'white'}}>Ready to Build Your Future?</h2>
<p style={{color:'rgba(255,255,255,.8)',maxWidth:500,margin:'0 auto var(--space-8)'}}>Join 25,000+ learners who transformed their careers. Start with a free 7-day trial.</p>
<div style={{display:'flex',gap:'var(--space-4)',justifyContent:'center',flexWrap:'wrap'}}>
<Link href="/enroll"className="btn"style={{background:'white',color:'var(--accent)',fontWeight:700}}>Start Free Trial <ArrowRight size={16}/></Link>
<Link href="/courses"className="btn btn-outline"style={{borderColor:'rgba(255,255,255,.4)'}}>Browse Courses</Link></div></div></div></section>
</>);}

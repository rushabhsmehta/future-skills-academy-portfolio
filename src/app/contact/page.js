'use client';import{useState}from'react';import{MapPin,Phone,Mail,Clock,Send,CheckCircle}from'lucide-react';
export default function ContactPage(){const[ok,setOk]=useState(false);
return(<><div className="page-header"><span className="section-label">Get in Touch</span><h1>Contact Us</h1><div className="divider"/><p>Questions about courses, enrollment, or careers?</p></div>
<section className="section"style={{paddingTop:'var(--space-4)'}}><div className="container"><div className="grid-2">
<div style={{display:'flex',flexDirection:'column',gap:'var(--space-6)'}}>{[{icon:<MapPin size={20}/>,t:'Campus',d:'42 Innovation Hub, Koramangala, Bengaluru 560034'},{icon:<Phone size={20}/>,t:'Phone',d:'+91 98765 77777'},{icon:<Mail size={20}/>,t:'Email',d:'learn@futureskills.in'},{icon:<Clock size={20}/>,t:'Support Hours',d:'Mon–Sat: 9 AM – 9 PM | Sun: 10 AM – 6 PM'}].map((it,i)=>(
<div key={i}className="feature-card"style={{textAlign:'left',display:'flex',gap:'var(--space-5)',alignItems:'flex-start',padding:'var(--space-6)'}}>
<div className="feature-icon"style={{width:48,height:48,flexShrink:0,margin:0}}>{it.icon}</div>
<div><h3 style={{fontSize:'var(--text-base)',fontWeight:600,marginBottom:'var(--space-1)'}}>{it.t}</h3><p style={{fontSize:'var(--text-sm)',color:'var(--text-secondary)'}}>{it.d}</p></div></div>))}</div>
<div style={{background:'white',borderRadius:'var(--radius-xl)',padding:'var(--space-10)',border:'1px solid var(--border-color)',boxShadow:'var(--shadow-md)'}}>
{ok?(<div style={{textAlign:'center',padding:'var(--space-8)'}}><CheckCircle size={48}color="#10b981"style={{margin:'0 auto var(--space-4)'}}/><h3>Sent!</h3><p style={{color:'var(--text-secondary)',margin:'var(--space-3) 0 var(--space-6)'}}>We&apos;ll respond within 24 hours.</p><button className="btn btn-secondary"onClick={()=>setOk(false)}>Send Another</button></div>):(
<form onSubmit={e=>{e.preventDefault();setOk(true);}}><h3 style={{fontSize:'var(--text-2xl)',fontWeight:700,marginBottom:'var(--space-6)'}}>Send a Message</h3>
<div className="form-grid"style={{gridTemplateColumns:'1fr'}}>
<div className="form-group"><label className="form-label">Name</label><input type="text"className="form-input"required/></div>
<div className="form-group"><label className="form-label">Email</label><input type="email"className="form-input"required/></div>
<div className="form-group"><label className="form-label">Message</label><textarea className="form-input"rows={4}required style={{resize:'vertical'}}/></div>
<button type="submit"className="btn btn-primary"style={{width:'100%',justifyContent:'center'}}>Send <Send size={16}/></button></div></form>)}</div>
</div></div></section></>);}

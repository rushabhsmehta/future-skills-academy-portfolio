import data from'@/data/academy.json';
export default function InstructorsPage(){return(<><div className="page-header"><span className="section-label">Learn from the Best</span><h1>Our Instructors</h1><div className="divider"/><p>Industry veterans with a passion for teaching</p></div>
<section className="section"style={{paddingTop:'var(--space-8)'}}><div className="container"><div className="grid-2">
{data.instructors.map((inst,i)=>(<div key={inst.id}className="instructor-card animate-fade-in-up"style={{animationDelay:`${i*.1}s`,textAlign:'left',display:'flex',gap:'var(--space-6)',alignItems:'flex-start'}}>
<div className="instructor-avatar"style={{flexShrink:0}}><img src={inst.avatar} alt="avatar" style={{width:'100%',height:'100%',borderRadius:'inherit',objectFit:'cover'}}/></div>
<div><h3 style={{fontSize:'var(--text-xl)',fontWeight:700,marginBottom:'var(--space-1)'}}>{inst.name}</h3>
<p style={{fontSize:'var(--text-sm)',color:'var(--accent)',marginBottom:'var(--space-3)'}}>{inst.role}</p>
<p style={{fontSize:'var(--text-sm)',color:'var(--text-secondary)',lineHeight:1.7,marginBottom:'var(--space-4)'}}>{inst.bio}</p>
<p style={{fontSize:'var(--text-xs)',color:'var(--text-muted)',marginBottom:'var(--space-4)'}}>Expertise: {inst.expertise}</p>
<div style={{display:'flex',gap:'var(--space-6)'}}>
<div><span style={{fontWeight:700,color:'var(--accent)'}}>{inst.students.toLocaleString()}+</span><br/><span style={{fontSize:'var(--text-xs)',color:'var(--text-muted)'}}>Students</span></div>
<div><span style={{fontWeight:700,color:'var(--accent)'}}>⭐ {inst.rating}</span><br/><span style={{fontSize:'var(--text-xs)',color:'var(--text-muted)'}}>Rating</span></div>
<div><span style={{fontWeight:700,color:'var(--accent)'}}>{inst.experience}</span><br/><span style={{fontSize:'var(--text-xs)',color:'var(--text-muted)'}}>Exp</span></div></div></div></div>))}</div></div></section></>);}

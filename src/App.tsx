import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, Sparkles } from 'lucide-react'

type Project = { n:string; title:string; type:string; desc:string; tags:string[]; url:string }
type Content = { name:string; role:string; intro:string; aboutLead:string; about:string; email:string; github:string; linkedin:string; skills:string[]; projects:Project[] }
const defaults:Content = {
  name:'Aayush Chaudhary', role:'AI / ML STUDENT', intro:'Exploring the space between data, intelligence, and ideas. Learning deeply. Building thoughtfully.',
  aboutLead:"I'm Aayush, an AI/ML student interested in how intelligent systems can help solve meaningful problems.",
  about:"This is where I'll share what I'm learning, the projects I'm experimenting with, and the ideas I'm exploring. I'm currently growing my skills in programming, machine learning, and data-driven problem solving.",
  email:'your.email@example.com', github:'https://github.com/coldexaayush-ice', linkedin:'https://www.linkedin.com/',
  skills:['Python','Machine Learning','Data Analysis','NumPy','Pandas','Scikit-learn','Deep Learning','Git'],
  projects:[
    {n:'01',title:'Project One',type:'MACHINE LEARNING',desc:'Add a short explanation of a machine learning project you have built, the problem it solves, and what you learned.',tags:['Python','scikit-learn'],url:'https://github.com/'},
    {n:'02',title:'Project Two',type:'AI / DEEP LEARNING',desc:'Replace this with a project description. Highlight the model, dataset, or interesting technical decision behind it.',tags:['Python','PyTorch'],url:'https://github.com/'},
    {n:'03',title:'Project Three',type:'SOFTWARE / EXPERIMENT',desc:'Showcase another project, experiment, or useful tool. A clear outcome is more compelling than a long feature list.',tags:['TypeScript','React'],url:'https://github.com/'}
  ]
}

function Admin({onClose}:{onClose:()=>void}) {
  const [data,setData]=useState<Content>(defaults)
  const [token,setToken]=useState('')
  const [status,setStatus]=useState('')
  const [busy,setBusy]=useState(false)
  useEffect(()=>{fetch(import.meta.env.BASE_URL+'portfolio-content.json').then(r=>r.ok?r.json():defaults).then(v=>setData({...defaults,...v})).catch(()=>setData(defaults))},[])
  const field=(key:keyof Content,value:unknown)=>setData(d=>({...d,[key]:value}))
  const project=(i:number,key:keyof Project,value:unknown)=>setData(d=>({...d,projects:d.projects.map((p,n)=>n===i?{...p,[key]:value}:p)}))
  async function save(){
    setStatus('')
    if(!token.trim()){setStatus('Paste a GitHub fine-grained token to save.');return}
    if(!data.name.trim()||!data.projects.length){setStatus('Please add your name and at least one project.');return}
    setBusy(true)
    try {
      const api='https://api.github.com/repos/coldexaayush-ice/aayush-portfolio/contents/public/portfolio-content.json'
      const headers={Authorization:'Bearer '+token.trim(),Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'}
      const current=await fetch(api,{headers})
      if(!current.ok) throw new Error('GitHub could not read the content file. Check the token permissions.')
      const file=await current.json()
      const bytes=new TextEncoder().encode(JSON.stringify(data,null,2)+'\\n')
      let binary=''; bytes.forEach(b=>binary+=String.fromCharCode(b))
      const saved=await fetch(api,{method:'PUT',headers:{...headers,'Content-Type':'application/json'},body:JSON.stringify({message:'Update portfolio content from admin editor',content:btoa(binary),sha:file.sha})})
      if(!saved.ok){const detail=await saved.json();throw new Error(detail.message||'GitHub save failed.')}
      setStatus('Saved to GitHub! Your live site will update after its next deployment.')
    } catch(e){setStatus(e instanceof Error?e.message:'Could not save changes.')}
    finally{setBusy(false)}
  }
  const input=(label:string,key:keyof Content,multiline=false)=><label className="editor-field"><span>{label}</span>{multiline?<textarea value={String(data[key]??'')} onChange={e=>field(key,e.target.value)}/>:<input value={String(data[key]??'')} onChange={e=>field(key,e.target.value)}/>}</label>
  return <main className="admin-page"><div className="admin-top"><a className="wordmark" href="#home">AC<span>.</span></a><button onClick={onClose} className="admin-back">← BACK TO PORTFOLIO</button></div><div className="admin-wrap"><span className="project-type">PRIVATE EDITOR / GITHUB SAVE</span><h1>Portfolio <em>studio.</em></h1><p className="admin-explain">Update the fields below, then save. Your changes are committed to your GitHub repository. Your token is only used when saving and is not stored.</p>
  <h2 className="admin-section-title">Your introduction</h2><div className="editor-grid">{input('NAME','name')}{input('ROLE / TITLE','role')}{input('HERO INTRO','intro',true)}{input('ABOUT — LEAD SENTENCE','aboutLead',true)}{input('ABOUT — DETAILS','about',true)}</div>
  <h2 className="admin-section-title">Contact & social links</h2><div className="editor-grid">{input('PUBLIC EMAIL','email')}{input('GITHUB URL','github')}{input('LINKEDIN URL','linkedin')}</div>
  <h2 className="admin-section-title">Skills</h2><label className="editor-field"><span>SKILLS — SEPARATE EACH WITH A COMMA</span><textarea value={data.skills.join(', ')} onChange={e=>field('skills',e.target.value.split(',').map(x=>x.trim()).filter(Boolean))}/></label>
  <h2 className="admin-section-title">Projects</h2>{data.projects.map((p,i)=><section className="editor-project" key={p.n}><div className="editor-project-head"><span>PROJECT {String(i+1).padStart(2,'0')}</span><button onClick={()=>field('projects',data.projects.filter((_,n)=>n!==i))} type="button">REMOVE</button></div><div className="editor-grid">{(['title','type','desc','url'] as const).map(k=><label className="editor-field" key={k}><span>{({title:'PROJECT NAME',type:'CATEGORY',desc:'DESCRIPTION',url:'PROJECT URL'} as const)[k]}</span>{k==='desc'?<textarea value={p[k]} onChange={e=>project(i,k,e.target.value)}/>:<input value={p[k]} onChange={e=>project(i,k,e.target.value)}/>}</label>)}<label className="editor-field"><span>TECH TAGS — COMMA SEPARATED</span><input value={p.tags.join(', ')} onChange={e=>project(i,'tags',e.target.value.split(',').map(x=>x.trim()).filter(Boolean))}/></label></div></section>)}<button className="admin-add" type="button" onClick={()=>field('projects',[...data.projects,{n:String(data.projects.length+1).padStart(2,'0'),title:'New project',type:'PROJECT CATEGORY',desc:'Describe what you built.',tags:[],url:'https://github.com/'}])}>+ ADD PROJECT</button>
  <label className="admin-label">GITHUB FINE-GRAINED TOKEN</label><input className="admin-token" type="password" autoComplete="off" value={token} onChange={e=>setToken(e.target.value)} placeholder="Paste token only when you're ready to save"/><p className="admin-help">Create a fine-grained token for <b>coldexaayush-ice/aayush-portfolio</b> with Contents: Read and write. Do not share it or add it to your code. It is not saved in browser storage. You can revoke it from GitHub settings after use.</p><button className="admin-save" onClick={save} disabled={busy}>{busy?'SAVING…':'SAVE CHANGES TO GITHUB'} <ArrowUpRight size={16}/></button>{status&&<p className="admin-status" role="status">{status}</p>}<p className="admin-help">A successful save commits your updates to GitHub. The hosted website changes after its next deployment.</p></div></main>
}

export default function App(){
 const [content,setContent]=useState<Content>(defaults)
 const [admin,setAdmin]=useState(location.hash==='#admin')
 useEffect(()=>{const change=()=>setAdmin(location.hash==='#admin');window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[])
 useEffect(()=>{fetch(import.meta.env.BASE_URL+'portfolio-content.json').then(r=>r.ok?r.json():null).then(v=>{if(v)setContent(v)}).catch(()=>{})},[])
 if(admin)return <Admin onClose={()=>{location.hash='home'}}/>
 const c=content
 return <main>
<nav className="nav"><a className="wordmark" href="#home">AC<span>.</span></a><div className="nav-links"><a href="#about">About</a><a href="#work">Projects</a><a href="#skills">Skills</a><a href="#contact">Contact</a></div><a className="nav-cta" href="#contact">LET'S CONNECT <ArrowUpRight size={14}/></a><a className="mobile-menu" href="#contact" aria-label="Contact"><Menu/></a></nav>
<section className="hero" id="home"><div className="hero-glow"/><div className="hero-content"><motion.div className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.6}}><span className="status-dot"/> PORTFOLIO / 2026</motion.div><motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75,delay:.1}}>{c.name.toUpperCase().split(' ').map((w,i)=><span className={i===0?'hero-name-first':'hero-name-last'} key={w}>{w}{i<c.name.split(' ').length-1?<br/>:null}</span>)}</motion.h1><motion.div className="hero-bottom" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.5}}><p className="hero-role">{c.role} <span>—</span> CURIOUS BY NATURE.</p><p className="hero-intro">{c.intro}</p></motion.div><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a></div><div className="hero-index">01 — 04</div></section>
<section className="section" id="about"><div className="section-kicker"><span>01 / THE INTRODUCTION</span><span>ABOUT ME</span></div><div className="about-grid"><h2>Curiosity is<br/>my <em>starting point.</em></h2><div className="about-copy"><p className="lead">{c.aboutLead}</p><p>{c.about}</p><div className="about-note"><Sparkles size={16}/><span>OPEN TO LEARNING, COLLABORATION & NEW IDEAS</span></div></div></div></section>
<section className="section work" id="work"><div className="section-kicker"><span>02 / SELECTED WORK</span><span>PROJECT ARCHIVE</span></div><div className="section-heading"><h2>Things I've <em>built.</em></h2><span className="muted">A FEW OF MY EXPERIMENTS</span></div><div className="project-list">{c.projects.map(p=><motion.article className="project" key={p.n} whileHover={{x:7}} transition={{duration:.2}}><span className="project-number">{p.n}</span><div className="project-main"><span className="project-type">{p.type}</span><h3>{p.title}</h3><p>{p.desc}</p><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><a className="project-link" href={p.url} target="_blank" rel="noreferrer" aria-label={'Open '+p.title}><ArrowUpRight/></a></motion.article>)}</div><p className="edit-hint">PROJECTS & SKILLS ARE EDITABLE IN THE ADMIN STUDIO.</p></section>
<section className="section skills" id="skills"><div className="section-kicker"><span>03 / THE TOOLKIT</span><span>SKILLS & INTERESTS</span></div><div className="skills-grid"><h2>Always in<br/><em>progress.</em></h2><div><p className="lead">Tools and topics I'm learning and working with.</p><div className="skill-cloud">{c.skills.map(s=><span key={s}>{s}</span>)}</div></div></div></section>
<section className="contact" id="contact"><div className="section-kicker"><span>04 / THE NEXT CHAPTER</span><span>GET IN TOUCH</span></div><p className="contact-overline">HAVE AN IDEA OR WANT TO CONNECT?</p><h2>Let's make<br/><em>something matter.</em></h2><a className="contact-button" href={'mailto:'+c.email}>SAY HELLO <ArrowUpRight/></a><div className="footer"><a className="wordmark" href="#home">AC<span>.</span></a><span>DESIGNED & BUILT BY {c.name.toUpperCase()}</span><div className="socials"><a href={c.github} aria-label="GitHub"><Github/></a><a href={c.linkedin} aria-label="LinkedIn"><Linkedin/></a><a href={'mailto:'+c.email} aria-label="Email"><Mail/></a></div><a className="admin-link" href="#admin">ADMIN</a><span>© 2026</span></div></section>
</main>
}

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Play, Github, Linkedin, Mail, X, Volume2, Sparkles, Clapperboard, MonitorPlay, ChevronDown } from 'lucide-react'

type Project = { n:string; title:string; type:string; desc:string; tags:string[]; url:string }
type Content = { name:string; role:string; intro:string; aboutLead:string; about:string; email:string; github:string; linkedin:string; skills:string[]; projects:Project[] }
const defaults:Content = {
 name:'Aayush Chaudhary',role:'AI / ML STUDENT',intro:'Exploring the space between data, intelligence, and ideas. Learning deeply. Building thoughtfully.',
 aboutLead:"I'm Aayush, an AI/ML student interested in how intelligent systems can help solve meaningful problems.",
 about:"This is where I'll share what I'm learning, the projects I'm experimenting with, and the ideas I'm exploring. I'm currently growing my skills in programming, machine learning, and data-driven problem solving.",
 email:'your.email@example.com',github:'https://github.com/coldexaayush-ice',linkedin:'https://www.linkedin.com/',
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
      const bytes=new TextEncoder().encode(JSON.stringify(data,null,2))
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
type Profile='recruiter'|'developer'|'explorer'
const profiles:{id:Profile;name:string;desc:string;order:string[]}[]=[
 {id:'recruiter',name:'Recruiter',desc:'A quick look at my work and direction',order:['about','journey','originals','picks','skills','moments','story']},
 {id:'developer',name:'Developer',desc:'Projects, tools, and technical interests',order:['originals','skills','journey','about','moments','picks','story']},
 {id:'explorer',name:'Explorer',desc:'The full story, from curiosity to creation',order:['journey','about','picks','originals','skills','moments','story']}
]
export default function App(){
 const [content,setContent]=useState<Content>(defaults)
 const [adminMode,setAdminMode]=useState(location.hash==='#admin')
 const [stage,setStage]=useState<'opening'|'profiles'|'home'>('opening')
 const [profile,setProfile]=useState<Profile>('recruiter')
 const [selected,setSelected]=useState<Project|null>(null)
 const [intro,setIntro]=useState(false)
 const [menu,setMenu]=useState(false)
 useEffect(()=>{const h=()=>setAdminMode(location.hash==='#admin');window.addEventListener('hashchange',h);return()=>window.removeEventListener('hashchange',h)},[])
 useEffect(()=>{fetch(import.meta.env.BASE_URL+'portfolio-content.json').then(r=>r.ok?r.json():null).then(v=>{if(v)setContent({...defaults,...v})}).catch(()=>{})},[])
 useEffect(()=>{const old=sessionStorage.getItem('aayush-series-profile') as Profile|null;if(old&&profiles.some(p=>p.id===old)){setProfile(old);setStage('home')}},[])
 if(adminMode)return <Admin onClose={()=>{location.hash='home'}}/>
 const c=content, chosen=profiles.find(p=>p.id===profile)!
 const sectionOrder=chosen.order
 const openProfile=(id:Profile)=>{setProfile(id);sessionStorage.setItem('aayush-series-profile',id);setStage('home')}
 const sections:Record<string,JSX.Element>={
  about:<section className="series-section" id="about"><Kicker left="01 / THE PILOT" right="ABOUT THE CREATOR"/><div className="split"><h2>Curiosity is<br/>the <i>origin story.</i></h2><div><p className="large-copy">{c.aboutLead}</p><p className="body-copy">{c.about}</p><p className="micro-note"><Sparkles size={15}/> ALWAYS LEARNING. ALWAYS BUILDING.</p></div></div></section>,
  journey:<section className="series-section" id="journey"><Kicker left="02 / MY JOURNEY" right="SEASONS & EPISODES"/><h2 className="section-title">A story still <i>unfolding.</i></h2><div className="season-grid"><article className="season-card"><span>SEASON 01 · THE BEGINNING</span><b>Curiosity</b><p>Exploring technology, asking questions, and building a foundation in programming.</p><small>EPISODES 01—03</small></article><article className="season-card"><span>SEASON 02 · CURRENTLY PLAYING</span><b>Into AI & ML</b><p>Learning data, algorithms, and how intelligent systems can turn ideas into useful tools.</p><small>NOW STREAMING</small></article><article className="season-card season-next"><span>SEASON 03 · COMING SOON</span><b>What's next?</b><p>More experiments, deeper learning, and projects that solve real problems.</p><small>TO BE CONTINUED</small></article></div></section>,
  originals:<section className="series-section" id="originals"><Kicker left="03 / THE ORIGINALS" right="PROJECT COLLECTION"/><div className="section-title-row"><h2 className="section-title">Built in the <i>lab.</i></h2><span className="muted-label">AAYUSH ORIGINALS</span></div><div className="originals-rail">{c.projects.map((p,i)=><motion.button className={'original-card poster-'+(i%4)} key={p.n} onClick={()=>setSelected(p)} whileHover={{y:-9,scale:1.015}}><span className="poster-number">{p.n} / ORIGINAL</span><span className="poster-art"><span className="poster-orbit"/><span className="poster-symbol">{['◈','⌘','✳','◉'][i%4]}</span></span><span className="poster-info"><small>{p.type}</small><b>{p.title}</b><span>VIEW DETAILS <ArrowUpRight size={13}/></span></span></motion.button>)}</div><p className="rail-hint">SELECT AN ORIGINAL TO VIEW ITS DETAILS <ArrowRight size={12}/></p></section>,
  picks:<section className="series-section" id="picks"><Kicker left="04 / TOP PICKS" right="CURRENT INTERESTS"/><h2 className="section-title">Currently on my <i>watchlist.</i></h2><div className="picks-row">{['Artificial Intelligence','Machine Learning','Creative Coding','Data & Discovery','Building in Public'].map((v,i)=><div className="pick" key={v}><b>{String(i+1).padStart(2,'0')}</b><span>{v}</span><small>{['EXPLORING','LEARNING','EXPERIMENTING','STUDYING','UP NEXT'][i]}</small></div>)}</div></section>,
  skills:<section className="series-section" id="skills"><Kicker left="05 / THE TOOLKIT" right="SKILLS & INTERESTS"/><div className="split"><h2>My creative <i>toolbox.</i></h2><div><p className="large-copy">A growing collection of tools and ideas I use to learn, experiment, and build.</p><div className="skill-wall">{c.skills.map(s=><span key={s}>{s}</span>)}</div></div></div></section>,
  moments:<section className="series-section" id="moments"><Kicker left="06 / THE MILESTONES" right="SMALL WINS, BIG LESSONS"/><div className="split"><h2>Every step<br/>adds to the <i>story.</i></h2><div className="milestone"><span>01</span><div><b>Learn by building</b><p>Turning concepts into small experiments and practical projects.</p></div></div><div className="milestone"><span>02</span><div><b>Stay curious</b><p>Following questions across programming, data, and intelligent systems.</p></div></div></div></section>,
  story:<section className="series-section resume-section" id="story"><Kicker left="07 / THE STORY SO FAR" right="PROFILE & CONTACT"/><h2>Want to know <i>more?</i></h2><p className="body-copy">The next chapter is better when shared. Reach out or explore my work.</p><div className="resume-actions"><a href={c.github} target="_blank" rel="noreferrer"><Github/> GITHUB PROFILE <ArrowUpRight/></a><a href={'mailto:'+c.email}><Mail/> EMAIL ME <ArrowUpRight/></a></div></section>
 }
 return <div className="series-app">
 <div className="film-grain"/>
 <AnimatePresence mode="wait">
 {stage==='opening'&&<motion.section className="opening-screen" key="opening" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0,scale:1.03}} transition={{duration:.8}}><div className="opening-top"><span className="series-mark">AC<span>+</span></span><span>AN ORIGINAL PORTFOLIO EXPERIENCE</span></div><div className="opening-center"><motion.div className="studio-card" initial={{y:35,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:.4,duration:1}}><span>FEATURE PRESENTATION</span><div className="studio-monogram">AC</div><b>AAYUSH CHAอUDHARY</b><small>AI / ML STUDENT · CREATOR IN PROGRESS</small></motion.div><motion.h1 initial={{opacity:0,letterSpacing:'.35em'}} animate={{opacity:1,letterSpacing:'-.07em'}} transition={{delay:1.1,duration:1.2}}>THE <i>SERIES</i></motion.h1><motion.button className="play-button" onClick={()=>setStage('profiles')} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:1.8}}><Play size={15} fill="currentColor"/> PLAY PORTFOLIO</motion.button></div><div className="opening-bottom"><span>SEASON 01 · EPISODE 01</span><span>SCROLL LESS. DISCOVER MORE.</span></div></motion.section>}
 {stage==='profiles'&&<motion.section className="profile-screen" key="profiles" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><span className="series-mark">AC<span>+</span></span><div className="profile-picker"><p>WELCOME TO THE SERIES</p><h1>Who's watching?</h1><div className="profile-options">{profiles.map((p,i)=><button key={p.id} onClick={()=>openProfile(p.id)}><span className={'profile-avatar avatar-'+i}>{['A','⌘','✦'][i]}</span><b>{p.name}</b><small>{p.desc}</small></button>)}</div><button className="skip-opening" onClick={()=>openProfile('recruiter')}>CONTINUE AS GUEST <ArrowRight size={14}/></button></div></motion.section>}
 </AnimatePresence>
 {stage==='home'&&<motion.div className="home-stage" initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.8}}>
 <header className="series-nav"><a className="series-mark" href="#home">AC<span>+</span></a><nav>{[['Home','home'],['My Journey','journey'],['Originals','originals'],['Top Picks','picks'],['My List','skills']].map(([label,id])=><a key={id} href={'#'+id}>{label}</a>)}</nav><div className="nav-right"><button onClick={()=>setProfile('recruiter')} title="Switch profile"><span className="tiny-avatar">A</span></button><button className="nav-menu" onClick={()=>setMenu(!menu)}><ChevronDown size={15}/></button>{menu&&<div className="profile-menu">{profiles.map(p=><button key={p.id} onClick={()=>{setProfile(p.id);setMenu(false)}}>{p.name}</button>)}<a href="#admin">Admin Studio</a></div>}</div></header>
 <section className="billboard" id="home"><div className="billboard-art"><div className="billboard-graphic"><div className="graphic-ring ring-one"/><div className="graphic-ring ring-two"/><div className="graphic-core">AC<span>+</span></div><div className="graphic-caption">ARTIFICIAL<br/>INTELLIGENCE<br/>× CURIOSITY</div></div></div><div className="billboard-shade"/><div className="billboard-content"><div className="billboard-kicker"><span className="red-pip"/> NO. 01 · THE CREATOR SERIES</div><h1>{c.name.split(' ')[0]}<br/><i>{c.name.split(' ').slice(1).join(' ')}</i></h1><div className="billboard-meta"><b className="match">98% MATCH</b><span>2026</span><span className="maturity">AI / ML</span><span>1 SEASON</span></div><p>{c.intro}</p><div className="billboard-actions"><button className="action-primary" onClick={()=>setIntro(true)}><Play size={17} fill="currentColor"/> Play Intro</button><a className="action-secondary" href="#about"> <ArrowDown size={17}/> More Info</a></div></div><div className="billboard-bottom"><span>NOW SHOWING · {c.role}</span><span>SCROLL TO EXPLORE ↓</span></div></section>
 <div className="watching-row"><div className="row-heading"><div><span className="row-eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Continue Watching <i>for Aayush</i></h2></div><span className="row-counter">01 — 04</span></div><div className="watching-cards">{['The curiosity phase','Learning the language','Into intelligent systems'].map((x,i)=><a className="watch-card" href={['#about','#journey','#skills'][i]} key={x}><span className="watch-thumb thumb-'+i+'"><b>{['01','02','03'][i]}</b><span>{['THE PILOT','THE JOURNEY','THE TOOLKIT'][i]}</span></span><span className="watch-title">{x}</span><span className="progress-track"><i style={{width:[68,42,24][i]+'%'}}/></span></a>)}</div></div>
 <main className="series-main">{sectionOrder.map(id=>sections[id])}</main>
 <footer className="series-footer"><div className="footer-cta"><span>THE NEXT EPISODE STARTS WITH A CONVERSATION</span><h2>To be <i>continued...</i></h2><a href={'mailto:'+c.email}>LET'S CONNECT <ArrowUpRight size={16}/></a></div><div className="footer-bottom"><a className="series-mark" href="#home">AC<span>+</span></a><span>CREATED BY {c.name.toUpperCase()}</span><div><a href={c.github} aria-label="GitHub"><Github/></a><a href={c.linkedin} aria-label="LinkedIn"><Linkedin/></a><a href={'mailto:'+c.email} aria-label="Email"><Mail/></a><a href="#admin">ADMIN</a></div><small>© 2026 · ALL RIGHTS RESERVED</small></div></footer>
 </motion.div>}
 <AnimatePresence>{selected&&<motion.div className="detail-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSelected(null)}><motion.div className="detail-panel" initial={{y:50,opacity:0}} animate={{y:0,opacity:1}} exit={{y:35,opacity:0}} onClick={e=>e.stopPropagation()}><button className="detail-close" onClick={()=>setSelected(null)}><X/></button><span className="row-eyebrow">AAYUSH ORIGINAL · {selected.n}</span><h2>{selected.title}</h2><span className="detail-type">{selected.type}</span><p>{selected.desc}</p><div className="skill-wall">{selected.tags.map(t=><span key={t}>{t}</span>)}</div><a className="action-primary detail-link" href={selected.url} target="_blank" rel="noreferrer">VIEW PROJECT <ArrowUpRight/></a></motion.div></motion.div>}</AnimatePresence>
 <AnimatePresence>{intro&&<motion.div className="intro-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><button onClick={()=>setIntro(false)}><X/></button><span>AN AAYUSH ORIGINAL</span><h2>Ideas become<br/><i>intelligence.</i></h2><p>{c.intro}</p><a href="#originals" onClick={()=>setIntro(false)}>EXPLORE THE ORIGINALS <ArrowRight/></a></motion.div>}</AnimatePresence>
 </div>
}
function Kicker({left,right}:{left:string;right:string}){return <div className="series-kicker"><span>{left}</span><span>{right}</span></div>}

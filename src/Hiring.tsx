import { useState,useEffect } from 'react'
import { focus, profile, role, projects } from './data/profile'

type Feed = {date:string, count:number, repos:string[], days:string[], notes:string[][]}
const github = profile.links.github
const lab = github + '/Cybersecurity-CTF-Penetration-Testing-Lab-Writeups'
const box='rounded-2xl border border-border bg-surface p-6'
const link='text-accent hover:underline'
export default function Hiring(){
 const [tech,setTech]=useState(location.hash==='#technical')
 const [feed,setFeed]=useState<Feed>()
 const id=(import.meta as ImportMeta & {env:Record<string,string>}).env.VITE_MEASUREMENT_ID
 const [choice,choose]=useState(false)
 const [draft,setDraft]=useState('')
 useEffect(()=>{fetch('/activity.json').then(r=>r.json()).then(setFeed).catch(()=>{})},[])
 return <section id="evidence" className="mx-auto max-w-[1100px] scroll-mt-24 px-5 pb-12 sm:px-6">
   {typeof id==='string' && /^G-[A-Z0-9]+$/.test(id) && !choice && <div className={box+' mb-4 text-sm'}>Allow Google Analytics to measure this page view and résumé clicks?
    <button className="ml-4 text-accent" onClick={()=>{
       choose(true)
       const script=document.createElement('script')
       script.src='https://www.googletagmanager.com/gtag/js?id='+id
       const w=window as Window & {dataLayer?:unknown[]}
       const queue=w.dataLayer??=[]
       function track(...args:unknown[]){void args;queue.push(arguments)}
       track('js',new Date())
       track('config',id,{page_location:location.origin+location.pathname,allow_google_signals:false})
       document.querySelector('[data-resume]')?.addEventListener('click',()=>track('event','resume_click',{role}))
       document.head.append(script)
    }}>Allow once</button><button className="ml-4" onClick={()=>choose(true)}>Decline</button></div>}
   <div id="technical" className="mb-6 flex flex-wrap items-center justify-between gap-4">
    <h2 className="font-display text-3xl font-semibold">Skills in practice</h2>
    <div className="flex rounded-full border border-border bg-surface p-1">{['Recruiter','Technical'].map((label,i)=><button key={label} type="button" aria-pressed={tech===!!i} onClick={()=>setTech(!!i)} className={'rounded-full px-4 py-2 text-sm '+(tech===!!i?'bg-accent text-bg':'text-muted')}>{label}</button>)}</div>
   </div>
   <p className="mb-6 text-muted">{focus[2]}</p>
   <div className="grid gap-4 md:grid-cols-2">
   {[3,5].map((n,i)=><article className={box} key={n}>
     <p className="font-mono text-xs uppercase tracking-widest text-accent">0{i+1} / Practice case</p>
     <h3 className="my-3 text-xl font-semibold">{focus[n]}</h3><p className="leading-7 text-muted">{focus[n+1]}</p>
     <a className={'mt-5 inline-block '+link} href={'/case-'+role+'-'+i+'.pdf'}>Read case note (PDF) ↗</a>
   </article>)}
   </div>
   {tech ? <div className={box+' mt-4'}>
    <h3 className="text-xl font-semibold">Home lab &amp; technical notes</h3>
    <p className="my-4 text-muted">Lenovo LOQ · Ryzen 5 · 24 GB RAM · Windows and Ubuntu practice · Isolated training VMs</p>
    <p>My troubleshooting workflow starts with the symptom. I compare device and OS evidence, record the finding and choose a check that can confirm it.</p>
    {projects.map(p=><details className="mt-4 border-t border-border pt-4" key={p.title}><summary className="cursor-pointer text-accent">{p.title}</summary><p className="my-2">{p.description}</p><p>Recommended action · {p.defence}</p></details>)}
    <a className={'mt-5 inline-block '+link} href={lab}>Lab write-ups on GitHub ↗</a>
    {feed?.notes.map(([title,url])=><a key={url} className={'mt-3 block '+link} href={url}>{title} ↗</a>)}
   </div> : <div className={box+' mt-4'}>
     <h3 className="text-xl font-semibold">Training &amp; education</h3>
     <p className="my-3 leading-7 text-muted">100+ hours of cybersecurity training at Nixsecura Services · Fortinet Getting Started in Cybersecurity 3.0 · Deloitte Cyber Job Simulation via Forage · Web design diploma (93%, A++) · Higher Secondary Certificate</p>
     <div className="flex flex-wrap gap-4"><a className={link} href={'mailto:'+profile.email+'?subject=Certificate%20verification%20request'}>Request certificates ↗</a><a className={link} href={profile.links.linkedin}>View LinkedIn profile ↗</a><a className={link} href={lab}>Review lab work ↗</a></div>
   </div>}
   <div className="mt-4 grid gap-4 md:grid-cols-2">
    <div className={box}>
     <h3 className="text-xl font-semibold">Public GitHub activity</h3>
     {feed && <><p className="my-3 text-sm text-muted">{feed.count} public repositories · Updated {feed.date}</p>
     {feed.days.length>0 && <><p className="text-sm">Contribution activity · last {feed.days.length} days</p><div className="my-4 grid grid-flow-col grid-rows-7 gap-1" aria-label="GitHub contributions, lightest color indicates most activity">{feed.days.map((day,i)=><span key={i} title={day} className="h-3 rounded-sm bg-accent" style={{opacity:0.09+0.22*Number(day.slice(-1))}}/>)}</div></>}
     {feed.repos.map(name=><a key={name} href={github+'/'+encodeURIComponent(name)} className={'mb-2 block break-words text-sm '+link}>{name} ↗</a>)}</>}
     <a href={github} className={link}>Full contribution calendar ↗</a>
     <img className="mt-6 rounded-lg" width="116" height="116" loading="lazy" src={'/'+role+'.png'} alt="QR code for this job profile"/>
     <a className={'mt-2 inline-block text-sm '+link} href={'/'+role+'.png'} download>Download profile QR</a>
    </div>
    <form id="enquiry" className={box+' scroll-mt-24'} onSubmit={e=>{e.preventDefault();const form=new FormData(e.currentTarget); const url='mailto:'+profile.email+'?subject='+encodeURIComponent(String(form.get('position')))+'&body='+encodeURIComponent(String(form.get('message')));setDraft(url);location.href=url}}>
     <h3 className="text-xl font-semibold">Discuss an opportunity</h3>
     <label className="mt-5 block">Role and company<input className="mt-2 w-full rounded-lg border border-border bg-bg p-3" name="position" required maxLength={120} defaultValue={focus[0]+' at '}/></label>
     <label className="mt-4 block">Message<textarea name="message" className="mt-2 w-full rounded-lg border border-border bg-bg p-3" rows={4} required maxLength={900} placeholder="Location, interview dates and how to reach you"/></label>
     <button className="my-4 rounded-xl bg-accent px-5 py-3 font-semibold text-bg">Open email draft ↗</button>
     <p className="text-sm text-muted">{draft?'Send the draft in your email app. If it did not open, email ':'Or email '}<a className={link} href={'mailto:'+profile.email}>{profile.email}</a></p>
    </form>
   </div>
 </section>
}
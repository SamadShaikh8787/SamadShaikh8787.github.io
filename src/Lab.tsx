import {useState} from 'react'
import {profile,role} from './data/profile'

const card='rounded-2xl border border-border bg-surface p-5 sm:p-7'
const button='rounded-xl border border-border px-4 py-2 text-sm hover:border-accent aria-pressed:bg-accent aria-pressed:text-bg'
const field='my-2 block w-full rounded-xl border border-border bg-bg p-3'
const base='https://samadshaikh8787.github.io/'
const topics=[
 ['linux ubuntu windows microphone troubleshooting desktop support helpdesk computer operating systems','In personal labs I diagnosed USB boot visibility and compared Linux audio inputs. I verified microphone recovery with a test recording.','/case-it-support-1.pdf'],
 ['certifications certificate education degree qualification graduate course training study school पढ़ाई','I completed Class 12, a web design diploma, 100+ hours of CCSE training and Fortinet Getting Started in Cybersecurity 3.0. Deloitte via Forage was a simulation.','#journey'],
 ['soc monitoring detection wireshark network logs triage incident alerts','My training includes Wireshark, Snort and Suricata. I use practice cases to distinguish observed evidence from issues that need investigation.','/case-soc-1.pdf'],
 ['vapt security labs projects work github portfolio ctf tryhackme pentesting practical proof','I completed DC-1 and DC-2 in isolated labs and captured all three flags in Mr. Robot. My public work includes technical lab notes.','#work'],
 ['experience employment fresher job years company professional','I am a fresher. My practical experience comes from personal labs, training and a virtual job simulation.','#evidence'],
 ['available availability joining join immediate location relocation city pune mumbai aurangabad कब कहाँ','I can join immediately and relocate to Pune, Mumbai or Aurangabad. I am open to full-time roles and internships.','#enquiry'],
 ['email phone contact interview schedule hire recruiter call','Use my public email or LinkedIn to discuss a role or propose an interview time.','#enquiry'],
 ['cv résumé resume download pdf','This PDF is tailored to the selected role.','/Samad-Shaikh-'+role+'.pdf']
]
type LocalModel={availability:()=>Promise<string>,create:()=>Promise<{prompt:(s:string)=>Promise<string>,destroy:()=>void}>}
async function lookup(q:string){
 const model=(window as Window & {LanguageModel?:LocalModel}).LanguageModel
 try{
 if(model && await model.availability()==='available'){
 const session=await model.create()
 try{
 const choice=(await session.prompt('Choose the most relevant topic for the question. Reply only with one digit, or 9 if unrelated. '+topics.map(([keys],i)=>i+' '+keys).join('; ')+' Question: '+q.slice(0,300))).trim()
 if(/^[0-7]$/.test(choice)) return topics[Number(choice)]
 }finally{session.destroy()}
 }
 }catch{ /* use local search */ }
 return match(q)
}
function match(q:string){
 const words=q.toLowerCase().match(/[\p{L}\p{M}]+/gu)??[]
 const scores=topics.map(([keys])=>words.reduce((sum,w)=>sum+(keys.split(' ').includes(w)?1:0),0))
 return scores.some(Boolean)?topics[scores.indexOf(Math.max(...scores))]:['','I can only answer from the published profile. Please ask Samad directly about anything else.','#enquiry']
}
const tabs=['Helpdesk','SOC alerts','Network','Email review','Directory']
const alerts=[
 ['09:12','WS-04','Multiple failed sign-ins','Check account history and whether a successful sign-in followed. Repeated failures alone do not prove compromise.'],
 ['09:23','WS-02','Protection disabled','Confirm the change window with the administrator. Escalate promptly if unapproved and preserve the event record.'],
 ['09:41','WS-07','Expected software update','Compare the signed publisher and maintenance ticket before closing.']]
const hosts=[['Gateway',4,6,5,7,6,5],['Workstation',18,25,37,90,140,180],['File server',9,11,9,10,12,9]] as const
export default function Lab(){
 const [tab,setTab]=useState(0),[q,ask]=useState(''),[answer,reply]=useState<string[]>()
 const [tickets,save]=useState([{name:'USB missing at startup',stage:0},{name:'Microphone distortion',stage:0}])
 const [issue,setIssue]=useState(''),[event,select]=useState(0),[node,pick]=useState(1),[mail,review]=useState(''),[group,assign]=useState(0)
 const [check,test]=useState(''),[actions,act]=useState<string[]>([])
 const flags=[[/urgent|immediately|within \d+/i,'Time pressure'],[/password|otp|verification code/i,'Credential request'],[/https?:\/\/\d+\./i,'Numeric link destination'],[/gift card|wire transfer/i,'Unusual payment request']].filter(([re])=>(re as RegExp).test(mail))
 const values=hosts[node].slice(1).map(Number)
 return <section id="lab" className="mx-auto max-w-[1100px] scroll-mt-24 px-5 py-12 sm:px-6">
 <p className="font-mono text-sm text-accent">PRACTICE LAB / 05 DEMOS</p>
 <h2 className="my-3 font-display text-3xl font-semibold">Explore a support shift</h2>
 <p className="mb-6 text-muted">Fictional events and devices. These exercises run in your browser and reset on reload. Use sample data only.</p>
 <div className={card}>
 <div className="mb-6 flex flex-wrap gap-2">{tabs.map((t,i)=><button className={button} aria-pressed={tab===i} key={t} onClick={()=>setTab(i)}>{t}</button>)}</div>
 {tab===0&&<><h3 className="text-xl">Ticket queue · {tickets.filter(t=>t.stage<2).length} open</h3>
 <form className="my-4 flex items-center gap-3" onSubmit={e=>{e.preventDefault();if(issue.trim())save([...tickets,{name:issue.trim(),stage:0}]);setIssue('')}}><input className={field} value={issue} aria-label="New sample ticket" maxLength={80} placeholder="Sample issue" onChange={e=>setIssue(e.target.value)}/><button className={button}>Add</button></form>
 {tickets.map((t,i)=><div key={i} className="flex flex-wrap items-center justify-between gap-2 border-t border-border py-3"><span className="break-all">#{101+i} · {t.name}</span><button className={button} onClick={()=>save(tickets.map((x,j)=>j===i?{...x,stage:(x.stage+1)%3}:x))}>{['Open → Start','In progress → Resolve','Resolved → Reopen'][t.stage]}</button></div>)}
 <p className="mt-6">Windows Setup sees the SSD, but the USB is missing from the boot menu. What would you check first?</p>
 {['USB media and UEFI settings','Replace the SSD'].map((s,i)=><button className={button+' mr-2 mt-3'} key={s} onClick={()=>test(i?'The SSD is visible. Confirm the USB and boot configuration before considering replacement.':'Correct. Check installer files and UEFI compatibility, then verify the USB appears on restart.')}>{s}</button>)}<p className="mt-3 text-accent">{check}</p></>}
 {tab===1&&<><h3 className="mb-3 text-xl">Wazuh-style triage · sample queue</h3>{alerts.map(([time,host,title],i)=><button key={host} className={button+' mb-2 block w-full text-left'} aria-pressed={event===i} onClick={()=>select(i)}>{time} · {host} · {title} · {actions[i]||'New'}</button>)}
 <p className="my-4">{alerts[event][3]}</p>{['Investigating','Escalated','Closed'].map(s=><button key={s} className={button+' mr-2'} onClick={()=>{const next=[...actions];next[event]=s;act(next)}}>{s}</button>)}</>}
 {tab===2&&<><h3 className="mb-4 text-xl">Home lab model · latency</h3>{hosts.map(([h],i)=><button key={h} className={button+' mr-2 mb-3'} aria-pressed={node===i} onClick={()=>pick(i)}>{h}</button>)}
 <div className="flex h-48 items-end gap-2 rounded-xl bg-bg p-4">{values.map((v,i)=><div key={i} className="flex-1 rounded-t bg-accent" style={{height:Math.max(3,v/2)+'%',background:v>100?'#df9145':undefined}} title={v+' ms'}/>)}</div>
 <p className="mt-4 font-mono text-sm">{values.join(' · ')} ms</p><p>{values.some(v=>v>100)?'Above 100 ms. Compare local adapter and Wi-Fi conditions with the gateway baseline.':'All six samples are below the 100 ms demo threshold.'}</p></>}
 {tab===3&&<><label>Sample email text<textarea className={field} rows={4} maxLength={5000} value={mail} onChange={e=>review(e.target.value)}/></label>
 <button className={button} onClick={()=>review('Urgent! Verify your password immediately at http://192.0.2.1')}>Use sample</button> <button className={button} onClick={()=>review('')}>Clear</button>
 <p className="mt-4">{mail?(flags.map(x=>String(x[1])).join(' · ')||'No matching cues. This does not establish safety.'):'Paste fictional text to see warning signs.'}</p><p className="text-sm text-muted">Local keyword checks only. Verify the sender independently. Links are never opened.</p></>}
 {tab===4&&<><h3 className="text-xl">Active Directory permissions exercise</h3><p className="my-4">A support trainee needs to read tickets and update status. Choose a group with the minimum required access.</p>{['Viewer','Support','Administrator'].map((s,i)=><button key={s} className={button+' mr-2'} aria-pressed={group===i} onClick={()=>assign(i)}>{s}</button>)}<p className="mt-4">{['Read only · cannot update tickets','Read and update · meets the requirement','Full control · unnecessary account management rights'][group]}</p></>}
 </div>
 <div className={card+' mt-5'} id="ask" style={{scrollMarginTop:100}}>
 <h2 className="text-2xl font-semibold">Ask about Samad</h2><p className="my-2 text-muted">Search the résumé and case notes. Uses on-device AI when already available, otherwise keyword matching.</p>
 <form onSubmit={e=>{e.preventDefault();void lookup(q).then(reply)}}><input aria-label="Profile question" className={field} value={q} onChange={e=>ask(e.target.value)} placeholder="Does Samad have Linux experience?"/><button className={button}>Find answer</button></form>
 <div className="mt-3 flex flex-wrap gap-2">{['Linux','Experience','Availability','Projects','Education'].map(s=><button key={s} className="text-sm text-accent" onClick={()=>{ask(s);reply(match(s))}}>{s} ↗</button>)}</div>
 {answer&&<p role="status" className="mt-4">{answer[1]} <a className="text-accent" href={answer[2]}>View details ↗</a></p>}
 </div>
 <h2 className="mb-4 mt-8 text-2xl font-semibold">Skills &amp; evidence</h2>
 {[['Desktop troubleshooting','USB boot diagnosis','case-it-support-0.pdf'],['Alert analysis','HTTP evidence review','case-soc-1.pdf'],['Linux permissions','DC-1 and DC-2','case-vapt-1.pdf'],['CTF practice','TryHackMe profile',profile.links.tryhackme]].map(([s,n,u])=><a key={s} href={u.startsWith('https')?u:base+u} className="flex flex-wrap justify-between gap-2 border-t border-border py-4"><span>{s}</span><span className="text-accent">{n} ↗</span></a>)}
 </section>
}
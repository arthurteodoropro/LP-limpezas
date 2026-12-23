import React,{useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowLeft,Video,Phone,EllipsisVertical,Smile,Paperclip,Camera,Mic,CheckCheck,Signal,Wifi,BatteryFull,ChevronLeft,ChevronRight,ChevronsLeftRight,Sofa,Menu,X,Pause,Play,Sparkles,Check,Copy,MessageCircle} from 'lucide-react'
import '@fontsource-variable/manrope'
import './style.css'

const phone=import.meta.env.VITE_WHATSAPP?.replace(/\D/g,'')
const services=['Sofás','Colchões','Poltronas e cadeiras','Bancos automotivos']
const links=[['inicio','Início'],['servicos','Serviços'],['processo','Como funciona'],['contato','Contato']]

function Logo(){
 return <a className="logo" href="#inicio"><span><Sofa size={40}/><Sparkles size={20}/></span>LP <b>Limpezas</b></a>
}

const steps=[
 ['Escolha o estofado','Informe o modelo, o tamanho e o que precisa de limpeza.'],
 ['Combine o atendimento','Confirme o valor e escolha uma data disponível com a equipe.'],
 ['Receba a equipe','Fazemos a limpeza no local e orientamos sobre a secagem.']
]

function WhatsAppPreview(){
 return <div className="phone-stage" aria-hidden="true">
  <div className="chat-phone">
   <div className="chat-status">9:41 <Signal/><Wifi/><BatteryFull/></div>
   <div className="chat-contact"><ArrowLeft/><span><Sofa/></span><div>LP Limpezas<div>online</div></div><Video/><Phone/><EllipsisVertical/></div>
   <div className="chat-thread">
    <span>Hoje</span>
    {[
     'Oi! Quanto fica a limpeza de um sofá de 3 lugares?',
     'Olá! Ele é retrátil? Pode me enviar as medidas?',
     'Sim, tem 2,10 m. A limpeza é em casa?',
     'Sim! Enviei o orçamento. Podemos ir sexta às 9h?',
     'O valor está ótimo! Pode agendar.',
     'Combinado! Sexta às 9h. Até lá!'
    ].map((message,i)=><div key={message} className={i%2?'incoming':'outgoing'}>
     {message}<time>09:{36+i}{i%2===0 && <CheckCheck/>}</time>
    </div>)}
   </div>
   <div className="chat-input"><div><Smile/>Mensagem<Paperclip/><Camera/></div><Mic/></div>
  </div>
 </div>
}

function Process(){
 return <section id="processo" className="section"><div className="wrap">
  <h2>Como funciona a limpeza de estofados?</h2>
  <p>Peça um orçamento e agende a limpeza pelo WhatsApp. Nossa equipe vai até você para fazer o serviço.</p>
  <div className="process-layout">
   <WhatsAppPreview/>
   <ol className="steps">{steps.map(([title,description],i)=>
    <li key={title}><h3><span aria-hidden="true">{i+1}.</span> {title}</h3><p>{description}</p></li>
   )}</ol>
  </div>
 </div></section>
}

function ServiceStrip(){
 const [paused,setPaused]=useState(false)
 const description="Limpeza profunda de sofás, colchões, poltronas, cadeiras e bancos automotivos."
 return <div className="service-strip">
  <h2 className="ticker" style={{animationPlayState:paused?'paused':'running'}}>
   {Array.from({length:6},(_,i)=>
    <span key={i} aria-hidden={i!==0}>{description}<Sparkles size={16} aria-hidden="true"/></span>
   )}
  </h2>
  <button aria-label={paused?'Retomar letreiro':'Pausar letreiro'} onClick={()=>setPaused(!paused)}>
   {paused?<Play size={16}/>:<Pause size={16}/>}
  </button>
 </div>
}

function Comparison({folder,title,position,setPosition,active}){
 const path='/antes-depois/'+folder
 return <div className={'comparison '+folder} style={{'--split':position+'%'}}>
  <img loading={active?"eager":"lazy"} src={path+'/depois.jpeg'} alt={title+' depois da limpeza'}/>
  <span className="after-label">Depois</span>
  <div className="before">
   <img loading={active?"eager":"lazy"} src={path+'/antes.jpeg'} alt={title+' antes da limpeza'}/>
   <span>Antes</span>
  </div>
  {active && <input type="range" min="0" max="100" value={position}
   aria-label={'Comparar antes e depois da limpeza do móvel: '+title}
   aria-valuetext={position+'% antes, '+(100-position)+'% depois'}
   onChange={event=>setPosition(Number(event.target.value))}/>}
  <div className="divider"><ChevronsLeftRight aria-hidden="true"/></div>
 </div>
}

const comparisons=[
 {folder:'sofa',title:'Sofá'},
 {folder:'cadeira',title:'Cadeira'}
]

function ComparisonCarousel(){
 const [cursor,setCursor]=useState(0)
 const [positions,setPositions]=useState({})
 const count=comparisons.length
 const wrap=value=>((value%count)+count)%count
 const index=wrap(cursor)
 const move=step=>setCursor(current=>current+step)
 return <section className="comparisons" aria-label="Resultados da limpeza" aria-roledescription="carrossel">
  <div className="comparison-stage">
   {(count>1 ? [-2,-1,0,1,2] : [0]).map(offset=>{
    const slot=cursor+offset
    const pair=comparisons[wrap(slot)]
    return <div key={slot} className="comparison-slide" data-distance={Math.abs(offset)}
     style={{'--offset':offset}} aria-hidden={offset!==0}>
     <Comparison {...pair} active={offset===0} position={positions[pair.folder]??50}
      setPosition={value=>setPositions(prev=>({...prev,[pair.folder]:value}))}/>
     {Math.abs(offset)===1 && <button className="preview" tabIndex={-1}
      aria-label={'Ver '+pair.title} onClick={()=>move(offset)}/>}
    </div>
   })}
  </div>
  {count>1 && <div className="comparison-nav">
   <button type="button" aria-label="Comparação anterior" onClick={()=>move(-1)}><ChevronLeft/></button>
    <span className="carousel-announcement" aria-live="polite" aria-atomic="true">{comparisons[index].title} · {index+1} de {count}</span>
   <button type="button" aria-label="Próxima comparação" onClick={()=>move(1)}><ChevronRight/></button>
  </div>}
 </section>
}

function InstagramSection(){
 const handle=import.meta.env.VITE_INSTAGRAM?.trim().replace(/^@/,'') || 'limpezas_jp'
 const profile=handle && /^[a-zA-Z0-9_.]{1,30}$/.test(handle)
  ? 'https://www.instagram.com/'+handle+'/' : null
 const container=useRef(null)
 React.useEffect(()=>{
  if(!profile) return
  const observer=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting)) return
   observer.disconnect()
   if(window.instgrm) return window.instgrm.Embeds.process()
   const script=document.createElement('script')
   script.src='https://www.instagram.com/embed.js'
   script.async=true
   document.body.appendChild(script)
  },{rootMargin:'400px'})
  observer.observe(container.current)
  return ()=>observer.disconnect()
 },[profile])
 return <section ref={container} className="section instagram" aria-labelledby="instagram-title">
  <div className="wrap">
   {profile && <small>Instagram</small>}
   <h2 id="instagram-title">Acompanhe nosso trabalho</h2>
   <div className="profile-preview">
    <blockquote className={profile?'instagram-media':undefined} data-instgrm-permalink={profile} data-instgrm-version="14">
     <div className="work-gallery">
      {comparisons.map(({folder,title})=><img key={folder} loading="lazy"
       src={'/antes-depois/'+folder+'/depois.jpeg'} alt={title+' após a higienização'}/>)}
     </div>
    </blockquote>
   </div>
   {profile && <a className="button" href={profile} target="_blank" rel="noopener noreferrer">
    Ver @{handle} no Instagram
   </a>}
  </div>
 </section>
}

function App(){
 const dialog=useRef()
 const [selected,setSelected]=useState('')
 const [menu,setMenu]=useState(false)
 const [active,setActive]=useState(location.hash.slice(1)||'inicio')
 const [status,setStatus]=useState('')
 const [details,setDetails]=useState('')
 const message='Olá, LP Limpezas! Gostaria de um orçamento para '+(selected||'limpeza de estofados')+'. '+details
 function quote(service=''){
  setMenu(false)
  setSelected(service)
  setDetails('')
  setStatus('')
  dialog.current.showModal()
 }
 async function copy(){
  try{await navigator.clipboard.writeText(message); setStatus('Pedido copiado! Cole na conversa com a LP Limpezas.')}
  catch{setStatus(message)}
 }
 return <>
 <header id="inicio"><div className="wrap row">
 <Logo/>
 <nav className={menu?'open':''}>{links.map(([id,label])=><a key={id} className={active===id?'active':''} href={'#'+id} onClick={()=>{setMenu(false);setActive(id)}}>{label}</a>)}</nav>
 <button onClick={()=>quote()}>Pedir orçamento</button>
 <button className="toggle" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button>
 </div></header>
 <main>
 <section className="hero">
 <div className="intro">
 <h1>Seu estofado<br/><em>como novo.</em></h1>
 <div className="actions"><button onClick={()=>quote()}><MessageCircle size={21}/>Solicitar orçamento</button></div>
 </div>
 </section>
 <section id="servicos">
 <ServiceStrip/>
 <section className="wrap results">
  <h2>Serviços aprovados pelos nossos clientes</h2>
  <p>Limpeza a domicílio e qualidade premuim - aqui você encontra higienização de sofás, colchões, tapetes, estofados e mais!</p>
  <ComparisonCarousel/>
 </section>
 <div className="wrap actions service-quote"><button onClick={()=>quote()}><MessageCircle size={21}/>Solicitar orçamento</button></div>
 </section>
 <svg className="process-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
  <path fill="var(--aqua)" d="M0 12 C460 125 940 -65 1440 38 V80 H0Z"/>
  <path fill="var(--ice)" d="M0 22 C460 132 940 -48 1440 44 V80 H0Z"/>
 </svg>
 <Process/> 
 <InstagramSection/>
 </main>
 <footer id="contato"><div className="wrap row"><Logo/><button onClick={()=>quote()}>Solicitar orçamento</button></div></footer>
 <dialog ref={dialog} aria-label="Solicitar orçamento">
 <button className="close" aria-label="Fechar" onClick={()=>dialog.current.close()}><X/></button>
 <h3>Solicitar orçamento</h3>
 <label>Serviço<select value={selected} onChange={e=>{setSelected(e.target.value);setStatus('')}}><option value="">Limpeza de estofados</option>{services.map((title)=><option key={title}>{title}</option>)}</select></label>
 <label>Detalhes<textarea placeholder="Ex. Sofá de três lugares com manchas no assento" value={details} onChange={e=>{setDetails(e.target.value);setStatus('')}}/></label>
 {phone?<a className="button" href={'https://wa.me/'+phone+'?text='+encodeURIComponent(message)}>Continuar no WhatsApp</a>:<button onClick={copy}>{status?<Check/>:<Copy/>}Copiar pedido</button>}
 <p role="status">{status}</p>
 </dialog>
 </>
}
createRoot(document.getElementById('root')).render(<App/>)

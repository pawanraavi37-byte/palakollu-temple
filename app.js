let te=false
const d=document.querySelector('dialog'),t=(a,b)=>te?b:a
const svg=(p,w=21)=>`<svg aria-hidden="true" viewBox="0 0 48 48" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${p}</svg>`
const paths=[
'<path d="M18 6h12M24 2v4M14 11h20l-4-5H18zM10 16h28l-5-5H15zM7 22h34l-4-6H11zM4 29h40l-5-7H9zM8 29v15h32V29M17 44V34q7-7 14 0v10M4 44h40M19 19h10M16 25h16"/>',
'<path d="M5 23h38q-3 11-19 11T5 23ZM21 34v5l-9 5h24l-9-5v-5M24 22C10 19 24 9 24 2c2 9 15 15 0 20ZM9 9l5 5m20 0 5-5M4 17l6 2m28 0 6-2M17 27h14"/>',
'<circle cx="25" cy="14" r="11"/><path d="M21 9h8m-8 4h8m-7-4q10 6 0 7l6 5M3 29h8v15H3zM11 31q7-7 15-1h5q6 3 0 6H20m13-2 8-5q7 0 2 6L29 44l-18-3"/>',
'<rect x="5" y="9" width="38" height="34" rx="4"/><path d="M5 18h38M15 4v10M33 4v10M24 22l3 6 7 1-5 5 1 6-6-3-6 3 1-6-5-5 7-1z"/>',
'<path d="M4 13v30h34M10 6h34v31H10zM10 33l11-13 7 8 5-6 11 12"/><circle cx="34" cy="14" r="4"/>',
'<path d="M24 45S8 27 8 18a16 16 0 1 1 32 0c0 9-16 27-16 27Z"/><circle cx="24" cy="18" r="6"/>']
const emblem=`<svg class="logo" viewBox="0 0 64 68" aria-hidden="true"><circle cx="32" cy="34" r="30" stroke="#c08c34" stroke-width="2" fill="#781223"/><circle cx="32" cy="34" r="26" stroke="#ebc269" fill="none"/><path fill="#ffd36d" d="M32 10Q9 36 30 40v15h4V40Q55 36 32 10M14 36q1 18 16 17Q24 40 14 36m36 0Q49 54 34 53q6-13 16-17"/><path fill="#931c21" d="M32 16l-2 20 3 2z"/></svg>`
const menu=()=>te?['దర్శన వేళలు','సేవా బుకింగ్','విరాళాలు','ఉత్సవాలు','ఫోటో గ్యాలరీ','చిరునామా','ఆలయం గురించి','ముఖపుట']:['Darshan Timings','Seva Booking','Donations','Festivals','Photo Gallery','Directions','About Temple','Home']
const info=()=>t('Sri Subramanya Swamy is worshipped with Sri Valli and Sri Devasena. In the illustration, the Vel, a sacred spear, stands beside the deity. The peacock at his feet is his vahana, or divine mount.','శ్రీ సుబ్రహ్మణ్య స్వామిని శ్రీ వల్లీ దేవసేన సమేతంగా ఆరాధిస్తారు. చిత్రంలో స్వామివారి పక్కన ఉన్న వేలు ఆయన దివ్యాయుధం. నెమలి స్వామివారి వాహనం.')
const place=()=>t('Palakollu, Andhra Pradesh','పాలకొల్లు, ఆంధ్రప్రదేశ్')
let lit=false,context,opening=location.hash!=='#admin',promptSound=false
let waiting=false,attempt=0
const entryStyles=document.createElement('style')
entryStyles.textContent=`
.hero .gate.closed{pointer-events:auto}
.hero .gate.closed .leaf{animation:none}
.hero .gate .leaf{animation-delay:0s}
.hero .entry-sound:not([hidden]){z-index:7;top:50%;bottom:auto;transform:translate(-50%,-50%);width:min(92%,360px);display:grid;justify-items:center;justify-content:stretch;white-space:normal;text-align:center;gap:12px;padding:20px 14px;border-radius:18px;border:2px solid #e5ba60;background:#610e1af7;color:#ffedbf}
.hero .entry-sound .start-sound{font:600 19px Georgia;padding:12px 24px}
.hero .entry-sound .quiet{color:#ffe6b1;font-size:15px}
.hero .entry-sound .quiet:focus-visible,.hero .entry-sound .start-sound:focus-visible{outline:3px solid white}
.hero:has(.entry-sound:not([hidden])){margin-bottom:0;overflow:hidden}
@media(prefers-reduced-motion:reduce){.hero .entry-sound:not([hidden]){top:45%}}
`
document.head.append(entryStyles)
function soundPrompt(){
 const panel=document.querySelector('.entry-sound')
 panel.hidden=!promptSound
 const btn=panel.querySelector('.start-sound')
 btn.disabled=waiting
 btn.textContent=waiting?t('Loading…','లోడ్ అవుతోంది…'):t('Enter Temple','ఆలయంలోకి ప్రవేశించండి')
 panel.querySelector('.quiet').textContent=t('Enter quietly','శబ్దం లేకుండా ప్రవేశించండి')
}
function enterTemple(withSound){
 if(withSound)return startSound()
 attempt++
 waiting=opening=promptSound=false
 song.autoplay=false
 song.pause()
 soundPrompt()
 welcome()
}
async function startSound(){
 if(waiting)return
 const current=++attempt
 waiting=true
 soundPrompt()
 const timer=setTimeout(()=>{if(current===attempt&&opening){promptSound=true;soundPrompt()}},1200)
 try{
  const play=song.play()
  try{
   context??=new (window.AudioContext||window.webkitAudioContext)()
   if(context.state!=='running')context.resume().catch(()=>{})
  }catch{}
  await play
  if(current!==attempt||song.paused)return
  opening=promptSound=false
  song.autoplay=false
  soundPrompt()
  welcome()
  if(context)ring(document.querySelector('.rituals button:nth-child(2)'))
 }catch(e){
  if(current!==attempt)return
  song.autoplay=false
  promptSound=true
 }finally{
  clearTimeout(timer)
  if(current===attempt){waiting=false;soundPrompt();sync()}
 }
}
const song=new Audio()
song.preload=opening?'auto':'none'
song.autoplay=opening
song.src='subramanya-full.mp3'
song.loop=true
song.volume=.75
function rituals(){
 const lamp='<path fill="#e5a138" d="M4 24h40Q40 34 27 35v5l9 4H12l9-4v-5Q8 34 4 24Z"/><path d="M14 28h20M24 24v-4"/><path class="fire" fill="#fff6ad" d="M24 22Q12 18 24 1Q36 18 24 22Z"/>'
 const bell='<circle cx="24" cy="6" r="4"/><path fill="#d68920" d="M6 36Q12 31 12 22C12 5 36 5 36 22Q36 31 42 36ZM19 39a5 5 0 0 0 10 0"/><path d="M12 29h24M15 18h18"/>'
 const music='<path d="M15 35V11L41 5V30M15 17l26-6" stroke-width="3"/><g fill="#ffc561"><ellipse cx="9" cy="36" rx="6" ry="5"/><ellipse cx="35" cy="31" rx="6" ry="5"/></g>'
 return '<div class="rituals">'+[lamp,bell,music].map((icon,i)=>`<button onclick="${['light()','ring(this)','playSong()'][i]}">${svg(icon)}<span>${[t('Virtual Deepam','వర్చువల్ దీపం'),t('Temple Bell','ఆలయ గంట'),t('Subramanya Mantra','సుబ్రహ్మణ్య మంత్రం')][i]}<small aria-live="polite"></small></span></button>`).join('')+'</div>'
}
function sync(){
 const [lamp,bell,music]=document.querySelectorAll('.rituals button')
 lamp.classList.toggle('lit',lit)
 lamp.setAttribute('aria-pressed',lit)
 lamp.querySelector('small').textContent=lit?t('Extinguish','ఆర్పండి'):t('Light the lamp','దీపం వెలిగించండి')
 bell.querySelector('small').textContent=t('Ring bell','గంట మోగించండి')
 music.classList.toggle('playing',!song.paused)
 music.setAttribute('aria-pressed',!song.paused)
 music.querySelector('small').textContent=song.paused?t('Play chant','మంత్రం వినండి'):t('Pause chant','మంత్రం ఆపండి')
}
function light(){lit=!lit;sync();if(lit&&!reduceMotion.matches)flowers(16)}
async function ring(btn){
 try{
 context??=new (window.AudioContext||window.webkitAudioContext)()
 await context.resume()
 const now=context.currentTime
 btn.classList.remove('ringing');void btn.offsetWidth;btn.classList.add('ringing')
 btn.disabled=true;setTimeout(()=>btn.disabled=false,420)
 for(const [f,v,life] of [[426,.065,3.5],[854,.12,5],[858,.056,4.5],[1117,.05,3],[1721,.045,2],[2184,.036,1.6],[2840,.027,.9],[3970,.03,.35],[5490,.02,.13]]){
 const o=context.createOscillator(),g=context.createGain()
 o.frequency.value=f
 g.gain.setValueAtTime(0,now)
 g.gain.linearRampToValueAtTime(v,now+.005)
 g.gain.exponentialRampToValueAtTime(.00001,now+life)
 o.connect(g).connect(context.destination)
 o.start(now);o.stop(now+life)
 }
 }catch{btn.querySelector('small').textContent=t('Enable audio','ఆడియో అనుమతించండి')}
}
async function playSong(){
 if(opening&&song.paused)return enterTemple(true)
 try{if(song.paused)await song.play();else song.pause();sync()}
 catch{document.querySelector('.rituals button:last-child small').textContent=t('Retry playback','మళ్లీ ప్రయత్నించండి')}
}
song.onpause=song.onplaying=sync
function addWhatsApp(item,r){
 const ref=r.id.slice(0,8).toUpperCase()
 const status={accepted:t('accepted','ఆమోదించబడింది'),declined:t('declined','తిరస్కరించబడింది'),pending:t('under review','పరిశీలనలో ఉంది')}[r.status]
 const prefix=t('Sri Subramanya Swamy Temple, Palakollu','శ్రీ సుబ్రహ్మణ్య స్వామి దేవస్థానం, పాలకొల్లు')+' · '+menu()[r.service]+' #'+ref+'\n'
 function draft(label,msg){
 const link=document.createElement('a')
 link.className='wa';link.textContent=label
 link.href='https://wa.me/91'+r.whatsapp+'?text='+encodeURIComponent(prefix+msg)
 link.rel='noopener noreferrer';link.target='_blank';item.append(link)
 }
 draft(t('WhatsApp update','వాట్సాప్ సమాచారం'),t('Request status — ','అభ్యర్థన స్థితి — ')+status+'. '+t('This is not a confirmed booking.','ఇది బుకింగ్ నిర్ధారణ కాదు.')+(r.reply?'\n'+r.reply:''))
 if(r.status!=='declined'&&r.day&&r.day>=new Date(Date.now()+19800000).toISOString().slice(0,10)){
 draft(t('WhatsApp reminder','వాట్సాప్ రిమైండర్'),t('Reminder for your requested date ','మీరు కోరిన తేదీ ')+r.day+'. '+t('Please confirm with the temple before travelling.','ప్రయాణానికి ముందు ఆలయాన్ని సంప్రదించండి.'))
 }
 const hint=document.createElement('p')
 hint.textContent=t('Review the draft and press Send in WhatsApp.','వాట్సాప్‌లో సందేశం చూసి పంపండి.')
 item.append(hint)
}

const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
function flowers(count=44){
 const hero=document.querySelector('.hero'),offer=hero.querySelector('.offer')
 if(reduceMotion.matches){
 offer.textContent=t('✿ Flowers offered','✿ పుష్పార్చన పూర్తయింది')
 setTimeout(()=>offer.innerHTML=flowerLabel(),2000)
 return
 }
 hero.querySelector('.shower')?.remove()
 const field=document.createElement('div')
 field.className='shower'
 field.setAttribute('aria-hidden','true')
 field.style.setProperty('--h',hero.clientHeight+48+'px')
 for(let i=0;i<count;i++){
 const petal=document.createElement('i')
 const colors=['#ed5472','#da2543','#ffac18','#ff8972','#f8840d']
 petal.style.cssText='left:'+Math.random()*99+'%;--time:'+(2+Math.random()*1.25)+'s;--delay:'+Math.random()*1.3+'s;--color:'+colors[i%5]
 field.append(petal)
 }
 hero.append(field)
 setTimeout(()=>field.remove(),4650)
}
function flowerLabel(){return '<span>✿</span>'+t('Offer flowers','పుష్పార్చన')}
function closedDoors(){
 if(!opening)return
 const hero=document.querySelector('.hero')
 hero.querySelectorAll('.intro,.offer').forEach(el=>el.inert=true)
 if(reduceMotion.matches)return
 const gate=document.createElement('div')
 gate.className='gate closed'
 gate.innerHTML=('<div class="leaf" aria-hidden="true">'+'<i></i>'.repeat(12)+'</div>').repeat(2)
 hero.append(gate)
}
function welcome(){
 document.querySelectorAll('.hero .intro,.hero .offer').forEach(el=>el.inert=false)
 const gate=document.querySelector('.gate.closed')
 if(!gate)return
 gate.classList.remove('closed')
 const skip=document.createElement('button')
 skip.className='skip'
 skip.textContent=t('Skip','దాటవేయండి')
 gate.append(skip)
 const timer=setTimeout(()=>{if(gate.isConnected){gate.remove();flowers(23)}},1660)
 skip.onclick=()=>{clearTimeout(timer);gate.remove()}
}

function render(){
document.documentElement.lang=te?'te':'en'
let n=menu(),name=t('Sri Valli Devasena Sri Subramanya Swamy Temple','శ్రీ వల్లీ దేవసేన సమేత శ్రీ సుబ్రహ్మణ్య స్వామి దేవస్థానం')
document.querySelector('main').innerHTML=`
<header><div class="brand">${emblem}<div>${name}<small>${place()}</small></div></div><button class="lang" onclick="te=!te;render()">${svg('<circle cx="24" cy="24" r="21"/><ellipse cx="24" cy="24" rx="9" ry="21"/><path d="M3 24h42M7 12h34M7 36h34"/>')}${t('తెలుగు','English')}</button></header>
<button class="menu" onclick="document.querySelector('nav').classList.toggle('open')">☰ &nbsp; ${t('Menu','మెనూ')}</button>
<nav>${[7,6,0,1,2,3,4,5].map(i=>`<button onclick="show(${i})">${i==5?t('Contact','సంప్రదించండి'):n[i]}</button>`).join('')}</nav>

<div class="hero"><div class="entry-sound" hidden><span>${t('Temple bell & Subramanya mantra','ఆలయ గంట & సుబ్రహ్మణ్య మంత్రం')}</span><button class="start-sound" onclick="enterTemple(true)"></button><button class="quiet" onclick="enterTemple(false)"></button></div><button class="offer" onclick="flowers()">${flowerLabel()}</button><div class="intro"><div class="mantra">॥ ${t('Om Saravanabhavaya Namah','ఓం శరవణభవాయ నమః')} ॥</div>
<h1>${t('Sri Valli Devasena<span>Sri Subramanya</span>Swamy Temple','శ్రీ వల్లీ దేవసేన సమేత<span>శ్రీ సుబ్రహ్మణ్య స్వామి</span>దేవస్థానం')}</h1>
<div class="orn">❖</div><div class="row place">${svg(paths[5],19)}${place()}</div>
<button class="btn" onclick="show(0)">${svg('<circle cx="24" cy="24" r="20"/><path d="M24 12v13l9 6"/>')}${n[0]}</button></div></div>
${rituals()}<section><h2 class="row heading"><i></i>${t('Devotee Services','భక్తుల సేవలు')}<i></i></h2><div class="services">${paths.map((p,i)=>`<button onclick="show(${i})">${svg(p)}${n[i]}</button>`).join('')}</div><button class="track" onclick="inbox()">${t("View service requests","సేవా అభ్యర్థనలు చూడండి")}</button></section>
<div class="about"><h2>${n[6]}</h2><p>${info()}</p><button class="btn" onclick="show(5)">${t('Plan your visit','దర్శన వివరాలు')}</button></div>
<footer>${name} · ${place()}</footer>`;closedDoors();sync();soundPrompt()}
function read(i){return localStorage.getItem('temple'+te+i)||''}
function show(i){
document.querySelector('nav').classList.remove('open')
if(i===7)return scrollTo(0,0)
let body=[
t('Opening hours and festival timings are awaiting confirmation. Please check with the temple before travelling.','దర్శన సమయాలు ఇంకా నిర్ధారించలేదు. ప్రయాణానికి ముందు ఆలయాన్ని సంప్రదించండి.'),
t('Online Seva booking is currently unavailable. Please ask at the temple about available sevas, dates and fees.','ఆన్‌లైన్ సేవా బుకింగ్ ప్రస్తుతం అందుబాటులో లేదు. సేవలు, తేదీలు, రుసుముల కోసం ఆలయంలో సంప్రదించండి.'),
t('This site does not accept payments. Please confirm donation options directly with the temple and request a receipt.','ఈ వెబ్‌సైట్‌లో చెల్లింపులు అందుబాటులో లేవు. విరాళాల వివరాల కోసం ఆలయాన్ని సంప్రదించి రసీదు తీసుకోండి.'),
t('The Palakollu festival schedule is awaiting confirmation.','పాలకొల్లు ఆలయ ఉత్సవాల తేదీలు ఇంకా నిర్ధారించలేదు.'),
t('Devotional illustration • Temple photographs are pending.','భక్తి చిత్రం • ఆలయ ఛాయాచిత్రాలు ఇంకా అందుబాటులో లేవు.'),
t('The exact temple pin and office phone number are awaiting confirmation. The map shows Palakollu town.','ఆలయ స్థానం, ఫోన్ నంబరు ఇంకా నిర్ధారించలేదు. మ్యాప్‌లో పాలకొల్లు పట్టణం చూపబడుతుంది.'),
info()][i]
d.innerHTML=`<button aria-label="Close" class="close" onclick="d.close()">×</button><h2>${i===8?t('Local preview editor','స్థానిక సవరణలు'):menu()[i]}</h2>
${i===4?'<img src="hero.webp" alt="Sri Valli Devasena Sri Subramanya Swamy">':''}${i===5?place():''}<p style="white-space:pre-line"></p>
${i===5?`<a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Palakollu+Andhra+Pradesh">${t('View Palakollu on Maps','మ్యాప్‌లో పాలకొల్లు')}</a>`:''}
${i===3?['Skanda Shashti','Subramanya Shashti'].slice(1).map(x=>`<details><summary>${t(x,'సుబ్రహ్మణ్య షష్ఠి')}</summary><p>${t('A day dedicated to Lord Subramanya. Local pooja times have not been announced here.','శ్రీ సుబ్రహ్మణ్య స్వామికి అంకితమైన రోజు. స్థానిక పూజా సమయాలు ఇంకా ప్రకటించలేదు.')}</p></details>`).join(''):''}`
if(i===8){
d.querySelector('p').textContent=t('Changes apply only to this browser and language. Clear a field to restore its default.','మార్పులు ఈ బ్రౌజర్‌లో ఈ భాషకు మాత్రమే వర్తిస్తాయి. పాత వివరాల కోసం ఖాళీగా ఉంచండి.')
for(let k of [0,1,2,3,5]){let l=document.createElement('label');l.textContent=menu()[k];let a=document.createElement('textarea');a.value=read(k);a.dataset.k=k;l.append(a);d.append(l)}
let b=document.createElement('button');b.className='btn';b.textContent=t('Save preview','సేవ్ చేయండి');b.onclick=()=>{d.querySelectorAll('textarea').forEach(a=>localStorage.setItem('temple'+te+a.dataset.k,a.value.trim()));d.close()};d.append(b)
}else d.querySelector('p').textContent=read(i)||body
if(i<6)requestForm(i); if(i===8){let link=document.createElement("button");link.className="track";link.textContent=t("Manage requests","అభ్యర్థనల నిర్వహణ");link.onclick=inbox;d.prepend(link)};d.showModal();d.scrollTop=0}
render();if(opening)startSound();else show(8)
onhashchange=()=>{if(location.hash==='#admin')show(8)}
d.onclose=()=>{if(location.hash==='#admin')history.replaceState(null,'',location.pathname)}
const errorText=()=>t('Browser storage unavailable. Try another browser.','బ్రౌజర్‌లో సేవ్ చేయడం కుదరలేదు.')
async function api(data){
 const key='palakollu-demo-v1'
 const rows=JSON.parse(localStorage.getItem(key)||'[]')
 if(!data)return {admin:true,rows}
 let id=data.id
 if(id){
  const row=rows.find(item=>item.id===id)
  if(!row||row.status!=='pending')throw Error('Already reviewed')
  row.status=data.status
  row.reply=data.reply
 }else{
  id=crypto.randomUUID()
  const whatsapp=data.consent==='yes'?data.phone.replace(/^\+91 ?/,''):null
  rows.unshift({id,name:data.name,day:data.day,note:data.note,service:data.service,whatsapp,status:'pending',created:Date.now()})
 }
 localStorage.setItem(key,JSON.stringify(rows))
 return {id}
}
function requestForm(i){
 const labels=te?['దర్శన అభ్యర్థన','సేవ కోరండి','విరాళం గురించి అడగండి','ఉత్సవ వివరాలు కోరండి','ఫోటో కోరండి','ప్రయాణ సహాయం కోరండి']:['Request Darshan','Request a Seva','Ask about donations','Request festival details','Request a photo','Ask for directions']
 const form=document.createElement('form')
 form.innerHTML=`<h3>${labels[i]}</h3><label>${t('Name','పేరు')}<input name="name" required maxlength="60" pattern=".*\\S.*" autocomplete="given-name"></label>
 ${[0,1,3,5].includes(i)?`<label>${t('Preferred date','కోరుకున్న తేదీ')} ${i===1?'':t('(optional)','(ఐచ్ఛికం)')}<input type="date" name="day" min="${new Date(Date.now()+19800000).toISOString().slice(0,10)}" ${i===1?'required':''}></label>`:''}
 <label>${i===1?t('Seva name and details','సేవ పేరు, వివరాలు'):t('Question or details (optional)','ప్రశ్న లేదా వివరాలు (ఐచ్ఛికం)')}<textarea maxlength="400" name="note" ${i===1?'required':''}></textarea></label>
 <p>${t('Local demo only. Use fictional details. Nothing is sent to the temple.','ఇది డెమో మాత్రమే. నమూనా వివరాలు వాడండి. ఆలయానికి పంపబడదు.')}</p>
 <button class="btn">${t('Save demo request','నమూనా సేవ్ చేయండి')}</button><p role="status"></p>`
 const opt=document.createElement('div')
 opt.innerHTML=`<label class="opt"><input type="checkbox" name="consent" value="yes">${t('I agree to receive WhatsApp updates and reminders for this request (optional).','ఈ అభ్యర్థనకు వాట్సాప్ సమాచారం, రిమైండర్లు పొందేందుకు అంగీకరిస్తున్నాను (ఐచ్ఛికం).')}</label>
 <div hidden><label>${t('WhatsApp number (India +91)','వాట్సాప్ నంబర్ (భారతదేశం +91)')}<input type="tel" inputmode="tel" name="phone" placeholder="9876543210" pattern="([+]91 ?)?[6-9][0-9]{9}" disabled></label></div>`
 form.querySelector('button').before(opt)
 const check=opt.querySelector('[name=consent]'),phone=opt.querySelector('[name=phone]')
 check.onchange=()=>{phone.disabled=opt.lastElementChild.hidden=!check.checked;phone.required=check.checked;if(!check.checked)phone.value=''}
 d.append(form)
 form.onsubmit=async e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(form))
 const button=form.querySelector('button'),status=form.querySelector('[role=status]')
 if(!data.name.trim()||i===1&&!data.note.trim()){status.textContent=t('Fill in the required details.','అవసరమైన వివరాలు పూరించండి.');return}
 button.disabled=true
 try{
 let {id}=await api({day:'',...data,service:i})
 form.innerHTML=`<h3>${t('Demo saved locally','నమూనా సేవ్ అయింది')}</h3><p>${t('Pending review','పరిశీలనలో ఉంది')} · ${id.slice(0,8).toUpperCase()}</p><button type="button" class="btn" onclick="inbox()">${t('View requests','అభ్యర్థనలు చూడండి')}</button>`
 }catch{button.disabled=false;status.textContent=errorText()}
 }
}
async function inbox(){
 d.innerHTML='<button aria-label="Close" class="close" onclick="d.close()">×</button><h2>'+t('Service requests','సేవా అభ్యర్థనలు')+'</h2><div>…</div>'
 if(!d.open)d.showModal()
 d.scrollTop=0
 const box=d.querySelector('div')
 try{
 let {admin,rows}=await api()
 box.textContent=rows.length?t('Local practice inbox. No actual bookings or payments.','అభ్యర్థన ఆమోదం బుకింగ్ లేదా చెల్లింపు నిర్ధారణ కాదు.'):t('No requests yet.','ఇంకా అభ్యర్థనలు లేవు.')
 for(const r of rows){
 const item=document.createElement('article'),title=document.createElement('strong'),detail=document.createElement('p')
 title.textContent=menu()[r.service]+' · '+r.id.slice(0,8).toUpperCase()+' · '+({accepted:t('Accepted','ఆమోదించారు'),declined:t('Declined','తిరస్కరించారు'),pending:t('Pending','పరిశీలనలో ఉంది')})[r.status]
 detail.textContent=[r.name,r.day,r.note,r.reply&&t('Owner reply — ','సమాధానం — ')+r.reply].filter(Boolean).join('\n')
 item.append(title,detail);box.append(item);if(admin&&r.whatsapp)addWhatsApp(item,r)
 if(admin&&r.status==='pending'){const reply=document.createElement('textarea');reply.placeholder=t('Reply (optional)','సమాధానం (ఐచ్ఛికం)');reply.maxLength=400;item.append(reply);for(let s of ['accepted','declined']){
 const btn=document.createElement('button')
 btn.textContent=s==='accepted'?t('Accept','ఆమోదించండి'):t('Decline','తిరస్కరించండి')
 btn.onclick=async()=>{item.querySelectorAll('button').forEach(b=>b.disabled=true);try{await api({id:r.id,status:s,reply:reply.value});await inbox()}catch{item.append(errorText())}}
 item.append(btn)}
 }
 }
 }catch{box.textContent=errorText()}
}

function createStudio(){
 const roles=['Software Developer','UI/UX Designer','Figma Designer','Video Editor','Automation Developer','Aspiring Entrepreneur']
 const services=[
  ['Website Development','Give visitors a clear path from their first impression to their next action.','Portfolio websites|Business websites|Landing pages|Responsive web applications|Website redesign','HTML5 JavaScript','Page layouts, responsive code and a launch checklist.','Which action should visitors take first?'],
  ['UI/UX & Figma Design','Explore the flow and test key interactions before development.','Website interfaces|Mobile application interfaces|Wireframes and prototypes|Design systems|Dashboard designs','Figma','An editable Figma file, reusable components and a clickable prototype.','Who uses the product, and which task matters most?'],
  ['Video Editing','Shape raw footage into a clear story with pacing, colour and sound.','Instagram Reels|YouTube Shorts|Long-form videos|Promotional videos|Product demonstrations','YouTube','A finished video in the agreed aspect ratios, with captions and export files as scoped.','Where will the video run, and how much footage do you have?'],
  ['Software Development','Bring scattered records and daily tasks into one working application.','Custom business software|Management systems|Administrative dashboards|Database applications|Educational platforms','JavaScript GitHub','A working application, source files, setup instructions and a walkthrough.','Which workflow needs to change, and who needs access?'],
  ['Automation & Data Tools','Turn repeat spreadsheet work into repeatable steps and reports.','Python automation|Spreadsheet automation|Data cleaning|Interactive dashboards|Workflow optimisation','Excel JavaScript','An automation script or workbook, example inputs and a guide to running it.','What does the input look like, and what output do you need?'],
  ['Personal Branding','Make your work recognisable across presentations, profiles and social feeds.','Personal portfolio development|LinkedIn banners|Digital presentations|Professional profile design|Social media creatives','Figma LinkedIn','Editable templates and ready-to-publish files sized for your chosen platforms.','Which audience do you want to reach first?']
 ]
 const budgets=['Under ₹5,000','₹5,000–₹15,000','₹15,000–₹30,000','₹30,000–₹50,000','₹50,000+',"Let's discuss"]
 const timelines=['Within 7 days','2–4 weeks','1–3 months','Flexible']
 if(typeof document==='undefined')return {services,budgets,timelines,validLinks,validEmail}
 const inbox='ishaankatyayan108@gmail.com'
 const gmail=(subject='Portfolio enquiry',body='')=>'https://mail.google.com/mail/?view=cm&fs=1&'+new URLSearchParams({to:inbox,su:subject,body})
 const drafts=`<div class="draft-actions">
  <button type="button" data-draft="gmail">Open Gmail ↗</button>
  <button type="button" data-draft="mail">Use email app ↗</button>
  <button type="button" data-draft="copy">Copy message</button>
  <small role="status"></small></div>`
 function mailOptions(form){
  const note=form.querySelector('.draft-actions small')
  const project=form.id==='brief'
  // A static host cannot handle multipart forms. Give its visitors a working compose action.
  function staticMode(){
   form.dataset.composeOnly='true'
   if(!project||form.dataset.step==='5')form.querySelector('[type=submit] .taffy-content').textContent='Continue in Gmail ↗'
   form.querySelector('[data-draft=gmail]').hidden=true
  }
  if(location.protocol==='file:')staticMode()
  else fetch(location.pathname,{method:'HEAD',cache:'no-store'}).then(r=>{
   if(r.ok&&r.headers.get('X-Portfolio-Forms')!=='enabled')staticMode()
  }).catch(()=>{})
  form.openGmail=()=>compose('gmail')
  function compose(action){
   const data=new FormData(form)
   const subject=project?'Project enquiry'+(data.get('title')?' — '+data.get('title'):''):'Portfolio enquiry'
   const file=data.get('attachment')
   const summary=[['Name',data.get('name')],['Email',data.get('email')],['Company',data.get('company')],
    ['Phone',data.get('phone')],['Services',data.getAll('service').map(i=>services[i]?.[0]).join(', ')],
    ['Project',data.get('title')],['Budget',data.get('budget')],['Timeline',data.get('timeline')],
    ['References',data.get('links')],['Attachment',file?.name]]
    .filter(([,v])=>v).map(([label,v])=>label+': '+v)
   const body=['Hi Ishaan,',data.get('description')||"I'd like to discuss a project.",summary.join('\n')].filter(Boolean).join('\n\n')
   if(action==='copy'){
    const manual=()=>{
     const area=document.createElement('textarea')
     area.readOnly=true;area.value=body;area.setAttribute('aria-label','Message to copy')
     note.textContent='Select and copy your message below.';note.append(area);area.select()
    }
    if(!navigator.clipboard)return manual()
    navigator.clipboard.writeText(body).then(()=>{note.textContent='Message copied. Paste it into an email to '+inbox+'.'},manual)
    return
   }
   const web=action==='gmail'
   const build=text=>web?gmail(subject,text):'mailto:'+inbox+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text)
   let url=build(body)
   if(url.length>1900){
    note.textContent='This message is too long for a draft link. Use Copy message, then paste the full text into your email.'
    url=build('')
   }else note.textContent='Review the draft and press Send in '+(web?'Gmail.':'your email app.')
   if(file?.size)note.textContent+=' Attach '+file.name+' manually before sending.'
   if(web)window.open(url,'_blank','noopener,noreferrer')
   else location.href=url
  }
  form.querySelectorAll('[data-draft]').forEach(b=>b.onclick=()=>compose(b.dataset.draft))
  form.addEventListener('reset',()=>{note.textContent=''})
  form.addEventListener('input',()=>{note.textContent=''})
 }
 function receipt(result){
  const state=result.delivery==='accepted'?'Gmail accepted the email.':
    result.delivery==='unconfirmed'?'Email delivery could not be confirmed.':
    'Saved on the portfolio server. Email was not sent. Use Open Gmail below to send a copy.'
  return state+' Reference '+result.id+'.'
 }
 const freelance=document.documentElement.hasAttribute('data-freelance')
 const route=location.protocol==='file:'?'freelancing/index.html':'/freelancing'
 const home=location.protocol==='file:'?'index.html':'/'
 const marks={
  Figma:'<g transform="translate(4)"><path fill="#f24e1e" d="M4 0h4v8H4a4 4 0 0 1 0-8"/><path fill="#ff7262" d="M8 0h4a4 4 0 0 1 0 8H8z"/><path fill="#a259ff" d="M4 8h4v8H4a4 4 0 0 1 0-8"/><circle cx="12" cy="12" r="4" fill="#1abcfe"/><path fill="#0acf83" d="M4 16h4v4a4 4 0 1 1-4-4"/></g>',
  YouTube:'<rect y="4" width="24" height="16" rx="4.5" fill="#ff0033"/><path fill="white" d="M10 8v8l7-4z"/>',
  HTML5:'<path fill="#e44d26" d="M2 1h20l-2 20-8 2-8-2z"/><path fill="#f16529" d="M12 2h8.5l-1.7 18-6.8 1.6z"/><path fill="white" d="M6 5h12l-.3 2.5H8.8L9 10h8.4l-.7 7-4.7 1.4L7 17l-.3-3.6h2.5l.2 1.7 2.6.7 2.5-.7.3-2.6H6.7z"/>',
  JavaScript:'<path fill="#f7df1e" d="M0 0h24v24H0z"/><text x="6" y="21" font-size="13" font-family="Arial" font-weight="bold" fill="black">JS</text>',
  LinkedIn:'<rect width="24" height="24" rx="2" fill="#0a66c2"/><path fill="white" d="M4 9h3v11H4zm5 0h3v1.5Q14 8 16 8.8q4 .2 4 5V20h-3v-6q0-5-4-1V20H9z"/><circle cx="5.5" cy="5.5" r="1.9" fill="white"/>',
  Excel:'<rect x="7" y="1" width="17" height="22" rx="2" fill="#107c41"/><path fill="#33c481" d="M7 2h16v9H7z"/><rect x="0" y="5" width="15" height="15" rx="1" fill="#185c37"/><path d="M4.8 8l5.5 9m0-9-5.5 9" stroke="white" stroke-width="2"/>',
  GitHub:'<path fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.6 22.4c.5.1.8-.2.8-.6v-2c-3.4.7-4.1-1.4-4.1-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.8.1-.7.1-.7 1.1.1 1.8 1.2 1.8 1.2 1 1.9 2.7 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.5.4.8 1.1.8 2.2v3.1c0 .4.3.7.8.6A11.5 11.5 0 0 0 12 .7Z"/>'
 }
 const icons=names=>`<span class="tool-marks">${names.split(' ').map(n=>`<svg width="22" height="22" viewBox="0 0 24 24" role="img" aria-label="${n}"><title>${n}</title>${marks[n]}</svg>`).join('')}</span>`
 const creative=`<div class="creative skill-group-wide"><h3>Design &amp; Creative</h3><div>${[
  ['UI/UX Design','Figma','User interface design|User experience design|Wireframing|Interactive prototyping|Responsive design|Design systems',1],
  ['Figma','Figma','Auto Layout|Components and variants|Interactive prototypes|Landing page design|Mobile application design',1],
  ['Video Editing','YouTube','Short-form content|Cinematic editing|YouTube video editing|Colour grading|Motion graphics|Product demonstrations',2]
 ].map(([name,tools,items,id])=>`<a class="glass-panel skill-group" href="${route}#service-${id+1}">${icons(tools)}<h4>${name} <span>↗</span></h4><ul>${items.split('|').map(x=>`<li>${x}</li>`).join('')}</ul></a>`).join('')}</div></div>`
 const process=[
  ['Discovery',"Understanding the client's requirements."],['Planning','Defining scope, timeline and deliverables.'],
  ['Design','Creating concepts and interactive prototypes.'],['Development','Building and implementing the solution.'],
  ['Review','Testing, feedback and refinements.'],['Delivery','Final handover and agreed support.']
 ]
 const preview=[
  `<button class="webSample" aria-label="Toggle mobile and desktop website layouts"><span><i>● ● ●　　studio / 01</i><b>Into the<br>woods.</b><em>Explore →</em></span></button><small>Tap to resize</small>`,
  `<button class="designSample" aria-label="Switch between wireframe and finished design"><span><i>OVERVIEW</i><b>Weekly focus</b><em>${[24,52,36,70,53,86,58].map(n=>`<u style="height:${n}%"></u>`).join('')}</em><i>M　T　W　T　F　S　S</i></span></button><small>Tap to switch</small>`,
  `<div class="film"><video muted loop playsinline preload="none" poster="assets/forest-bg.jpg" src="assets/reel.webm" aria-label="Forest colour grading comparison"></video><div class="grade"></div><span>Before</span><span>After</span><i></i><input aria-label="Before and after split" type="range" min="0" max="100" value="47"></div>`,
  `<div class="schoolSample"><b>EduSync</b><output></output>${['Aarav','Mira','Kabir'].map((name,i)=>`<button aria-pressed="${i!==1}"><span>${name}</span><em></em></button>`).join('')}</div><small>Tap to mark attendance</small>`,
  `<div class="sheetSample"><b>Sheetless</b><span>Units × ₹250</span><div>${[3,6,4].map((n,i)=>`<label>${['Jan','Feb','Mar'][i]}<input type="number" min="0" max="99" value="${n}"><i></i></label>`).join('')}</div><output></output></div><small>Edit quantities</small>`,
  `<button class="brandSample" aria-label="Next branding concept"><span>Forma®</span><em>Objects for daily living</em></button><small>Tap for next design</small>`
 ]
 const list=i=>`<ul class="deliverables">${services[i][2].split('|').map(x=>`<li>${x}</li>`).join('')}</ul>`
 const quote=i=>`<button type="button" class="btn btn-primary btn-sm" data-quote="${i}">Request a Quote</button>`
 const cards=()=>services.map(([name,description,,tools],i)=>`
  <article class="service glass-panel" id="service-${i+1}" data-service="${i}">
   <div class="demo demo${i}">${preview[i]}</div>
   <div class="service-body"><div class="svc-meta"><span class="mono">0${i+1}</span>${icons(tools)}</div>
    <h3>${name}</h3><p>${description}</p>${list(i)}
    <div class="svc-actions"><button type="button" class="btn btn-outline btn-sm" data-detail="${i}">View Details ↗</button>${quote(i)}</div>
   </div>
  </article>`).join('')
 const choices=(field,values,multi=false)=>`<div class="choices">${values.map((x,i)=>`<label><input type="${multi?'checkbox':'radio'}" name="${field}" value="${multi?i:x}"><span>${x}</span></label>`).join('')}</div>`
 const names=services.map(s=>s[0])
 const fields=[
  ['Select service',`<p>Choose one or more services.</p>${choices('service',names,true)}`],
  ['Project details',`<label>Project title<input required name="title" maxlength="120"></label><label>Project description<textarea required name="description" rows="4" maxlength="5000" placeholder="What should this project help you do?"></textarea></label><label>Reference links (optional)<textarea name="links" rows="2" maxlength="1800" placeholder="One https:// link per line"></textarea></label><p>Optional attachment · PDF, DOC, DOCX, PNG or JPEG up to 5 MB</p><div class="pick-row"><input name="attachment" id="resume-file-input" type="file" hidden accept=".pdf,.doc,.docx,.jpg,.png,.jpeg" aria-label="Choose attachment"><button type="button" data-pick class="liquid" id="taffy-upload-btn"><span class="taffy-content">Upload Resume</span></button><button type="button" data-remove hidden>Remove file</button></div>`],
  ['Budget',choices('budget',budgets)],['Timeline',choices('timeline',timelines)],
  ['Contact details',`<label>Full name<input required autocomplete="name" name="name" maxlength="100"></label><label>Email address<input type="email" required autocomplete="email" name="email" maxlength="254"></label><label>Company name (optional)<input name="company" autocomplete="organization" maxlength="140"></label><label>Phone number (optional)<input name="phone" type="tel" autocomplete="tel" maxlength="32"></label><p class="summary"></p>`]
 ]
 function form(){
  return `<form id="brief" class="glass-panel" novalidate><div class="mono" id="step-count"></div><progress max="5" value="1" aria-label="Project enquiry progress"></progress>
   ${fields.map(([title,body],i)=>`<fieldset ${i?'hidden':''}><legend>${title}</legend>${body}</fieldset>`).join('')}
   <p id="brief-message" role="status"></p><div class="svc-actions">
    <button class="btn btn-glass" type="button" id="previous" hidden>Back</button>
    <button class="liquid" id="submit-brief" type="submit" data-state="idle"><span class="taffy-content">Continue →</span></button>
   </div>${drafts}</form>`
 }
 const link=(id,label,style='primary')=>`<a class="btn btn-${style}" href="${route}#${id}">${label}</a>`
 function page(){
  return `<section class="studio-hero" id="hero">${workshop.html()}
   <div class="container hero-content"><div class="hero-badge mono"><span class="status-pulse"></span>AVAILABLE FOR FREELANCE PROJECTS</div>
   <h1 class="hero-title">Your ideas.<br><em>My execution.</em></h1>
   <p class="hero-tagline">From designing digital experiences to building functional software and editing engaging videos, I help individuals and businesses bring their ideas to life.</p>
   <div class="hero-cta">${link('services','Explore Services','glass')}${link('enquiry','Start a Project ↗')}</div></div></section>
   <div class="container studio-content">
   <section class="section" id="services"><div class="section-header"><span class="mono section-eyebrow">01 / FREELANCING</span><h2 class="section-title">My Services</h2></div><div class="bento">${cards()}</div></section>
   <section class="section studio-split" id="process"><div><span class="mono section-eyebrow">02 / APPROACH</span><h2 class="section-title">My Work Process</h2></div>
   <ol class="roadmap">${process.map(([name,desc],i)=>`<li><span class="mono">0${i+1}</span><div><h3>${name}</h3><p>${desc}</p></div></li>`).join('')}</ol></section>
   <section class="section studio-split" id="enquiry"><div><span class="mono section-eyebrow">03 / PROJECT ENQUIRY</span><h2 class="section-title">Start a Project</h2><p>Share your brief in five steps.</p><a href="${gmail('Project enquiry')}" target="_blank" rel="noopener noreferrer">ishaankatyayan108@gmail.com ↗</a></div>${form()}</section>
   <section class="section final-invite"><h2 class="section-title">Have something in mind?</h2><p>Let's turn your next idea into something people can experience.</p>
   <div class="hero-cta">${link('enquiry','Start a Project ↗')}<a href="${home}#contact" class="btn btn-glass">Contact Me</a><a href="${home}#projects" class="btn btn-outline">View My Work</a></div></section>
   </div><dialog id="service-dialog" aria-labelledby="detail-title"></dialog>`
 }
 function mount(){
  const formEl=document.querySelector('#brief,#contact-form')
  if(formEl)mailOptions(formEl)
  if(!freelance)return
  workshop.mount()
  const $=sel=>document.querySelector(sel),all=sel=>[...document.querySelectorAll(sel)]
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  const jump=id=>$(id).scrollIntoView({behavior:reduce.matches?'instant':'smooth'})
  for(const a of all('.site-header a[href^="#"]'))a.href=home+a.hash
  $('.skip-link').href=route+'#main-content'
  for(const tab of all('.glass-tab'))tab.classList.toggle('is-active',tab.dataset.section==='freelancing')
  const brief=$('#brief'),message=$('#brief-message'),back=$('#previous'),send=$('#brief button[type="submit"]'),caption=send.querySelector('.taffy-content')
  const steps=all('#brief fieldset'),boxes=all('#brief input[name="service"]')
  const selected=()=>boxes.flatMap((box,i)=>box.checked?[names[i]]:[])
  let step=0,busy=false,confirmed=false
  function render(n,focus=true){
   step=n
   steps.forEach((f,i)=>f.hidden=i!==n)
   brief.dataset.step=n+1
   $('#step-count').textContent=`Step ${n+1} of 5`
   $('#brief progress').value=n+1
   caption.textContent=n===4?(brief.dataset.composeOnly?'Continue in Gmail ↗':'Submit enquiry ↗'):'Continue →'
   back.hidden=n===0
   message.textContent=''
   send.dataset.state='idle';send.flow?.('idle')
   const data=new FormData(brief)
   if(n===4)$('#brief .summary').textContent=[selected().join(', '),data.get('budget'),data.get('timeline')].join(' · ')
   if(focus){
    const heading=steps[n].querySelector('legend')
    heading.tabIndex=-1;heading.focus({preventScroll:true})
    jump('#brief')
   }
  }
  render(0,false)
  function start(i){
   if(busy)return
   if(confirmed){brief.reset();confirmed=false;send.disabled=false}
   if(i!=null)boxes[i].checked=true
   render(0)
  }
  function fail(text){
   message.textContent=text;send.dataset.state='error'
  }
  back.onclick=()=>{if(!busy&&step)render(step-1)}
  brief.onsubmit=async e=>{
   e.preventDefault()
   if(busy||confirmed)return
   const data=new FormData(brief)
   if(!selected().length)return fail('Select at least one service.')
   const attachment=data.get('attachment')
   for(const input of steps[step].querySelectorAll('input,textarea')){
    if(!input.reportValidity())return
    if(input.required&&!input.value.trim()){input.focus();return fail('Please complete this field.')}
   }
   if(step===1){
    if(attachment.size>5242880)return fail('Choose a file up to 5 MB.')
    if(attachment.size&&!/\.(pdf|docx?|png|jpe?g)$/i.test(attachment.name))return fail('Please choose a supported attachment.')
    if(!validLinks(data.get('links')))return fail('Use one complete http or https URL per line.')
   }
   if(step===2&&!data.has('budget'))return fail('Choose a budget or select “Let’s discuss”.')
   if(step===3&&!data.has('timeline'))return fail('Select a timeline.')
   if(step<4)return render(step+1)
   if(!validEmail(data.get('email')))return fail('Enter a complete email address.')
   if(brief.dataset.composeOnly)return brief.openGmail()
   busy=true;back.disabled=send.disabled=true;steps[4].disabled=true
   send.dataset.state='processing';caption.textContent='Submitting…';message.textContent=''
   try{
    const result=await window.sendBrief(data,send,'/api/enquiries')
    confirmed=true;send.dataset.state='success';caption.textContent=attachment.size?'Uploaded Successfully':'Enquiry received ✓';back.hidden=true
    steps.forEach(f=>f.hidden=true)
    $('#step-count').textContent='Project enquiry'
    message.textContent=receipt(result)
    const again=document.createElement('button')
    again.type='button';again.className='btn btn-outline btn-sm';again.textContent='New enquiry';again.onclick=()=>start()
    message.append(' ',again)
   }catch(err){
    caption.textContent=attachment.size?'Upload Failed — Retry':'Try again'
    fail(err.message.startsWith('Please')?err.message:'Submission was not confirmed. Your entries are still here. Retry or use Open Gmail below.')
   }finally{busy=false;back.disabled=false;send.disabled=confirmed;steps[4].disabled=false}
  }
  const modal=$('#service-dialog')
  function open(html){
   modal.innerHTML=`<button type="button" aria-label="Close" class="close-service">×</button>${html}`
   if(!modal.open)modal.showModal()
   modal.scrollTop=0
  }
  function details(i){
   const [name,desc,,tools,delivery,question]=services[i]
   open(`${icons(tools)}<h2 id="detail-title">${name}</h2><p>${desc}</p>${list(i)}<h3>What you receive</h3><p>${delivery}</p><h3>Where to start</h3><p>${question}</p>${quote(i)}`)
  }
  document.addEventListener('click',e=>{
   const t=e.target,quoteButton=t.closest('[data-quote]')
   if(quoteButton){
    if(modal.open)modal.close()
    start(Number(quoteButton.dataset.quote));return
   }
   if(t.closest('.close-service')||t===modal){modal.close();return}
   const card=t.closest('[data-service]')
   if(card&&!t.closest('.demo'))details(+card.dataset.service)
   if(confirmed&&t.closest('a[href$="#enquiry"]'))start()
  })
  window.addEventListener('quick-enquiry',()=>{
   open(`<h2 id="detail-title">What can I help with?</h2><p>Pick a starting point. You can add more services in the form.</p><div class="quick-list">${names.map((name,i)=>`<button class="btn btn-glass" data-quote="${i}">${name} ↗</button>`).join('')}</div>`)
  })
  for(const el of all('.service')){
   el.onpointermove=e=>{
    if(e.pointerType!=='mouse'||reduce.matches)return
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
    el.style.setProperty('--x',100*x+'%');el.style.setProperty('--y',100*y+'%')
    el.style.transform=`perspective(1250px) rotateX(${(0.5-y)*3}deg) rotateY(${(x-.5)*4}deg) translateY(-3px)`
   }
   el.onpointerleave=()=>el.style.transform=''
   for(const btn of el.querySelectorAll('.btn')){
    btn.onpointermove=e=>{
     if(e.pointerType!=='mouse'||reduce.matches)return
     const r=btn.getBoundingClientRect()
     btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.09}px,${(e.clientY-r.top-r.height/2)*.16}px)`
    }
    btn.onpointerleave=()=>btn.style.transform=''
   }
  }
  const film=$('.film'),video=film.querySelector('video')
  film.querySelector('input').oninput=e=>film.style.setProperty('--cut',e.target.value+'%')
  const toggle=[...all('.webSample,.designSample,.brandSample')]
  const brands=[['Forma®','Objects for daily living'],['Orbit / 02','Sound in motion'],['Fieldnote','Made for the outdoors']]
  function cycle(btn){
   const n=(Number(btn.dataset.frame||0)+1)%(btn===toggle[2]?3:2)
   btn.dataset.frame=n
   if(btn===toggle[2]){
    btn.querySelector('span').textContent=brands[n][0];btn.querySelector('em').textContent=brands[n][1]
   }
  }
  toggle.forEach(btn=>btn.onclick=()=>{cycle(btn);btn.dataset.manual='yes'})
  const school=$('.schoolSample')
  function updateRoll(){
   const count=school.querySelectorAll('[aria-pressed="true"]').length
   school.querySelector('output').textContent=`${count} / 3 present`
   for(const btn of school.querySelectorAll('button'))btn.querySelector('em').textContent=btn.ariaPressed==='true'?'Present':'Absent'
  }
  school.onclick=e=>{const btn=e.target.closest('button');if(btn){btn.ariaPressed=String(btn.ariaPressed!=='true');updateRoll()}}
  updateRoll()
  const sheet=$('.sheetSample')
  function calculate(){
   let sum=0
   for(const input of sheet.querySelectorAll('input')){
    const value=Math.min(99,Math.max(0,Math.round(+input.value)))
    if(input.value!=='')input.value=value
    sum+=value*250;input.nextElementSibling.style.width=Math.min(100,value*9)+'%'
   }
   sheet.querySelector('output').textContent=`Total ₹${sum.toLocaleString('en-IN')}`
  }
  sheet.oninput=calculate;calculate()
  function syncVideo(){
   if(film.parentElement.classList.contains('onstage')&&!reduce.matches&&!document.hidden)video.play().catch(()=>{})
   else video.pause()
  }
  reduce.addEventListener('change',syncVideo)
  document.addEventListener('visibilitychange',syncVideo)
  const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
   target.classList.toggle('onstage',isIntersecting)
   if(target.contains(video))syncVideo()
  }))
  all('.demo,.roadmap li').forEach(el=>observer.observe(el))
  setInterval(()=>{
   if(!document.hidden&&!reduce.matches)toggle.forEach(btn=>{
    if(!btn.dataset.manual&&btn.parentElement.classList.contains('onstage')&&!btn.matches(':hover,:focus'))cycle(btn)
   })
  },3500)
  function progress(){
   const el=$('.roadmap'),r=el.getBoundingClientRect()
   el.style.setProperty('--done',Math.max(0,Math.min(1,(innerHeight*.73-r.top)/r.height)))
  }
  window.addEventListener('scroll',progress,{passive:true});progress()
  if(location.hash)requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'}))
 }
 function validLinks(value){
  return value.split(/\r?\n/).every(raw=>{
   if(!raw.trim())return true
   try{return /^https?:$/.test(new URL(raw.trim()).protocol)&&!/\s/.test(raw.trim())}catch{return false}
  })
 }
 function validEmail(value){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)}
 return {creative,roles,route,freelance,page,mount,drafts,gmail,receipt}
}
const studio=createStudio()
if(typeof window!=='undefined')window.portfolioMail=studio
if(typeof module!=='undefined')module.exports=studio


const $ = s => document.querySelector(s)
const key='kotoba.library.v1'
const state={last:1,progress:{},saved:[],known:[],romaji:true,examples:true,listenSpeed:0.75,spellSpeed:0.65}
try {
  const stored=localStorage.getItem(key)
  if(stored) Object.assign(state,JSON.parse(stored))
  else {
    const old=JSON.parse(localStorage.getItem('kotoba.chapter1.v1'))
    if(old){
      for(const k of ['saved','known','romaji','examples'])state[k]=old[k]
      state.progress[1]={part:old.part,positions:old.positions,scores:{}}
    }
  }
} catch {}
let chapter,parts,progress
function selectChapter(id){
  chapter=chapters.find(c=>c.id===id)
  let offset=0
  parts=chapter.parts.map(([name,icon,count])=>({name,icon,words:chapter.cards.slice(offset,offset+=count)}))
  progress=state.progress[id]??={part:0,positions:[],scores:{}}
  if(!parts[progress.part])progress.part=0
  parts.forEach((p,i)=>{
    if(!p.words[progress.positions[i]])progress.positions[i]=0
  })
  state.last=id
  quiz=null
}
let quiz=null
const dialog=$('dialog'),audio=$('audio')
const icon=name=>icons[name].replace('<svg','<svg aria-hidden="true"')
const button=(action,html,cls='',title='',disabled=false)=>`<button data-action="${action}" class="${cls}" ${title?'aria-label="'+title+'" title="'+title+'"':''} ${disabled?'disabled':''}>${html}</button>`
const current=()=>parts[progress.part].words
const position=()=>progress.positions[progress.part]
const word=()=>quiz ? quiz.items[quiz.index] : current()[position()]
const marked=w=>state.saved.includes(w.id)
const learned=w=>state.known.includes(w.id)
const shuffle=list=>{
  const result=[...list]
  for(let i=result.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[result[i],result[j]]=[result[j],result[i]]
  }
  return result
}
function startQuiz(items=current(),quick=false){
  if(quick){
    const pool=shuffle(current()).sort((a,b)=>Number(learned(a))-Number(learned(b)))
    items=pool.slice(0,5)
  }
  quiz={items:shuffle(items),index:0,misses:[],quick}
  prepareQuestion()
}
function prepareQuestion(){
  quiz.answer=null
  quiz.flipped=false
  const w=word()
  if(!w)return
  // Avoid equivalent glosses and explicitly grouped near-synonyms.
  const meanings=x=>x.en.toLowerCase().split('/').map(s=>s.trim())
  const answers=meanings(w)
  const candidates=current().filter(x=>
    !(w.contrastGroup && x.contrastGroup===w.contrastGroup) &&
    !meanings(x).some(s=>answers.includes(s)))
  const distractors=shuffle([...new Map(candidates.map(x=>[x.en,x])).values()])
  quiz.options=shuffle([w,...distractors.slice(0,3)])
}
let frame
function stop(keepGroups=false){
  audio.pause()
  cancelAnimationFrame(frame)
  audio.ontimeupdate=null
  $('.speaking')?.classList.remove('speaking')
  if(!keepGroups)$('.spelling')?.remove()
  $('.playing')?.classList.remove('playing')
}
audio.onended=()=>stop(true)
function spell(w,index){
  let display=$('.spelling')
  if(!display){
    display=document.createElement('div')
    display.className='spelling'
    display.setAttribute('role','group')
    display.setAttribute('aria-label','Replay a sound')
    w.units.forEach((unit,i)=>{
      const key=document.createElement('button')
      key.type='button'
      key.dataset.action='sound:'+i
      key.lang='ja'
      key.textContent=unit
      key.title='Replay '+unit
      display.append(key)
    })
    $('.play').after(display)
  }
  const single=index!==undefined
  if(single)audio.currentTime=w.ends[index-1] || 0
  function highlight(){
    // End inside the silent gap, including when animation frames are throttled.
    if(single && audio.currentTime>=w.ends[index]-.06){
      stop(true)
      return
    }
    const active=single?index:w.ends.findIndex(end=>audio.currentTime<end)
    Array.from(display.children).forEach((el,i)=>el.classList.toggle('speaking',active===i))
    cancelAnimationFrame(frame)
    frame=requestAnimationFrame(highlight)
  }
  audio.ontimeupdate=highlight
  highlight()
}
const informalExamples=()=>chapter.id>=11 && chapter.id<=20
function play(type,control,index){
  stop(index!==undefined)
  const file=word().id+'-'+type+'.mp3'
  const speed=type==='spell'?state.spellSpeed:state.listenSpeed
  const rate=speed/(word().nativeSpeed?.[type] || 1)
  audio.defaultPlaybackRate=rate
  if(index===undefined){
    const version=type==='spell'?'?v=nemo1':type==='example' && informalExamples()?'?v=casual1':''
    audio.src=chapter.audio?.[file] || 'audio/'+file+version
  }
  audio.playbackRate=rate
  audio.preservesPitch=true
  control.classList.add('playing')
  if(type==='spell')spell(word(),index)
  audio.play().catch(e=>{
    if(e.name!=='AbortError'){
      stop()
      show('Audio unavailable','Please reload the page and try again.')
    }
  })
}
function render(){
  stop()
  try{localStorage.setItem(key,JSON.stringify(state))}catch{}
  $('.layout').hidden=!chapter
  $('#home').hidden=!!chapter
  document.body.classList.toggle('at-home',!chapter)
  document.title='Kotoba · '+(chapter?'Chapter '+chapter.id:'Home')
  $('#nav').innerHTML=(chapter?button('home',icon('house')+'<span>Home</span>','','Home'):'')+button('saved',icon('bookmark')+'Saved'+(state.saved.length?' ('+state.saved.length+')':''))+button('settings',icon('settings'),'','Settings')
  if(!chapter)return home()
  $('.hero h1').textContent='Chapter '+chapter.id
  $('#metadata').innerHTML=`<span>${icon('book-open')} ${chapter.cards.length} words</span><span>${icon('layers')} ${parts.length} parts</span>`
  $('#parts').innerHTML=`<div class="parthead"><h2>Chapter parts</h2><span>${chapter.cards.filter(learned).length}/${chapter.cards.length} known</span></div>
    <div class="parts">${parts.map((p,i)=>button('part:'+i,`
    <span class="pic">${icon(p.icon)}</span><span class="details"><small>Part ${i+1}</small>
    <b>${p.name}</b><em>${p.words.length} words${p.words.some(learned)?' · '+p.words.filter(learned).length+' known':''}</em></span>${icon('chevron-right')}`,'part '+(i===progress.part?'active':''))).join('')}</div>
    ${button('list',icon('list')+'Word list','listlink')}`
  const w=word()
  const n=quiz?quiz.index:position(), total=quiz?quiz.items.length:current().length
  $('#workspace').innerHTML=`<div class="row"><div class="tabs">
    ${button('learn',icon('book-open')+'Learn',quiz?'':'active')}
    ${button('quiz',icon('brain')+'Quiz',quiz?'active':'')}</div>
    ${w?`<div class="counter">${n+1} / ${total} ${button('save',icon('bookmark'),marked(w)?'marked':'',marked(w)?'Remove bookmark':'Save word')}</div>`:''}</div>
    <div class="progress"><div style="width:${Math.min(100,(n+1)*100/total)}%"></div></div>
    <div aria-live="polite">${!w?results():study(w)+(quiz?answers(w):lesson(w))}</div>`
}
function withReadings(text){
  return text.replace(/(\[[ぁ-ん・ー]+\])/g,'<span class="kana">$1</span>')
}
function flashcard(w,japanese){
  return `<button class="flashcard" data-action="flip" aria-pressed="${quiz.flipped}">
    <span class="faces">
      <span class="front" aria-hidden="${quiz.flipped}">${japanese}</span>
      <span class="back" aria-hidden="${!quiz.flipped}">${w.roma}</span>
    </span>
    <span class="hint">${icon('rotate-ccw')}<span>${quiz.flipped?'Flip to Japanese':'Flip for romaji'}</span></span>
  </button>`
}
function study(w){
  const japanese=`<span class="word ${w.wordReading.length>7?'long':''}" lang="ja">${withReadings(w.wordReading)}</span>`
  return `<div class="study">
    ${quiz?'<p class="muted">What does this mean?</p>':''}
    ${quiz?flashcard(w,japanese):japanese}
    ${!quiz&&state.romaji?'<div class="romaji">'+w.roma+'</div>':''}
    ${quiz?'':'<div class="meaning">'+w.en+'</div>'}
    ${!quiz&&w.dictionary?`<div class="muted dictionary">Dictionary form · <span lang="ja">${withReadings(w.dictionary)}</span>${state.romaji?' · '+w.dictionaryRoma:''}</div>`:''}
    <div class="play">${button('play:word',icon('volume-2')+'Listen')}${button('play:spell',icon('audio-lines')+'Spell out')}</div></div>`
}
function lesson(w){
  const last=position()===current().length-1
  return `${state.examples?`<div class="example"><div><small>${informalExamples()?'Informal example':'Example sentence'}</small>
    <div lang="ja">${withReadings(w.exampleReading)}</div>
    ${state.romaji?'<div class="example-roma">'+w.exampleRoma+'</div>':''}
    <div class="muted">${w.translation}</div></div>
    ${button('play:example',icon('volume-2'),'','Listen to example')}</div>`:''}
    <div class="footer">
    ${button('prev',icon('arrow-left')+'<span>Previous</span>','outline','Previous word',!position())}
    ${button('known',icon('circle-check')+(learned(w)?'Known':'Mark as known'),learned(w)?'known':'')}
    ${button(last?'quiz':'next',(last?'Take quiz':'Next')+icon('arrow-right'),'primary')}</div>`
}
function answers(w){
  const picked=quiz.answer
  return `<div class="answers">${quiz.options.map((x,i)=>button('answer:'+i,x.en,'outline '+(!picked?'':x===w?'correct':x===picked?'wrong':''),'',!!picked)).join('')}</div>
    ${picked?`<div class="footer"><b>${picked===w?'Correct!':'Answer · '+w.en}</b>${button('continue',(quiz.index+1===quiz.items.length?'Results':'Next')+icon('arrow-right'),'primary')}</div>`:''}`
}
function results(){
  const misses=quiz.misses.length
  return `<div class="center"><h2>Quiz complete</h2><h1>${quiz.items.length-misses} / ${quiz.items.length}</h1>
    ${misses?button('retry',icon('rotate-ccw')+'Retry missed words ('+misses+')','primary'):'<p>All correct!</p>'}
    ${button('restart','Practice again','outline')}${button('learn','Back to Learn')}</div>`
}
function show(title,html){
  dialog.innerHTML=`<div class="row"><h2>${title}</h2>${button('close',icon('x'),'','Close')}</div>${html}`
  dialog.showModal()
}
function list(saved){
  const entries=saved?chapters.flatMap(c=>c.cards).filter(marked):current()
  show(saved?'Saved words':'Part '+(progress.part+1)+' · '+parts[progress.part].name,entries.map(w=>button('open:'+w.id,`
    <span lang="ja">${withReadings(w.wordReading)}<small>${state.romaji?w.roma:''}${saved?' · Ch. '+chapters.find(c=>c.cards.includes(w)).id:''}</small></span><span>${w.en}</span>${learned(w)?icon('check'):icon('chevron-right')}`,'entry')).join('')||'<p>Use the bookmark on a word to save it here.</p>')
}
function toggle(field){
  const id=word().id
  state[field]=state[field].includes(id)?state[field].filter(x=>x!==id):[...state[field],id]
}
document.addEventListener('click',e=>{
  const control=e.target.closest('button')
  if(!control)return
  const [action,arg]=control.dataset.action.split(':')
  switch(action){
    case 'flip':
      quiz.flipped=!quiz.flipped
      control.setAttribute('aria-pressed',quiz.flipped)
      control.querySelector('.front').setAttribute('aria-hidden',quiz.flipped)
      control.querySelector('.back').setAttribute('aria-hidden',!quiz.flipped)
      control.querySelector('.hint span').textContent=quiz.flipped?'Flip to Japanese':'Flip for romaji'
      return
    case 'home':chapter=null;quiz=null;window.scrollTo(0,0);break
    case 'study':selectChapter(+arg);window.scrollTo(0,0);break
    case 'pick':return choosePart(+arg)
    case 'quick':{
      const [id,i]=arg.split('-').map(Number)
      selectChapter(id)
      progress.part=i
      dialog.close()
      startQuiz(current(),true)
      window.scrollTo(0,0)
      break
    }
    case 'begin':{
      const [id,i]=arg.split('-').map(Number)
      selectChapter(id)
      progress.part=i
      dialog.close()
      startQuiz()
      window.scrollTo(0,0)
      break
    }
    case 'play':return play(arg,control)
    case 'sound':return play('spell',control,+arg)
    case 'saved':return list(true)
    case 'list':return list(false)
    case 'close':return dialog.close()
    case 'settings':return show('Settings',
      [['listenSpeed','Listen & examples'],['spellSpeed','Spell out']].map(([k,label])=>
        `<label class="switch">${label}<select name="${k}">${[0.5,0.6,0.65,0.7,0.75,0.8,0.9,1].map(rate=>
          `<option value="${rate}" ${state[k]===rate?'selected':''}>${rate}×</option>`).join('')}</select></label>`).join('')+
      [['romaji','Show romaji in Learn and lists'],['examples','Show example sentences']].map(([k,label])=>`<label class="switch">${label}<input type="checkbox" name="${k}" ${state[k]?'checked':''}></label>`).join('')+
      '<p class="muted">Progress and saved words stay in this browser. After Spell out, tap any kana group to hear it again.</p><p class="muted">Spell out uses <a href="https://voicevox.hiroshiba.jp/nemo/term/" target="_blank" rel="noopener noreferrer">VOICEVOX Nemo</a>. Listen and examples use Open JTalk and <a href="assets/voice-license.txt" target="_blank">Mei · MMDAgent Project Team</a>.</p>')
    case 'open':{
      selectChapter(chapters.find(c=>c.cards.some(w=>w.id===+arg)).id)
      const w=chapter.cards.find(x=>x.id===+arg)
      progress.part=parts.findIndex(p=>p.words.includes(w))
      progress.positions[progress.part]=current().indexOf(w)
      quiz=null
      dialog.close()
      break
    }
    case 'part':
      if(progress.part===+arg)return
      progress.part=+arg
      if(quiz)startQuiz()
      break
    case 'prev':progress.positions[progress.part]--;break
    case 'next':progress.positions[progress.part]++;break
    case 'save':toggle('saved');break
    case 'known':toggle('known');break
    case 'learn':quiz=null;break
    case 'quiz':if(!quiz)startQuiz();break
    case 'restart':startQuiz(current(),quiz.quick);break
    case 'retry':startQuiz(quiz.misses);break
    case 'answer':
      quiz.answer=quiz.options[arg]
      if(quiz.answer!==word())quiz.misses.push(word())
      break
    case 'continue':
      quiz.index++
      if(!word() && quiz.items.length===current().length){
        progress.scores[progress.part]=quiz.items.length-quiz.misses.length
      }
      prepareQuestion()
      break
  }
  render()
})
dialog.addEventListener('change',e=>{
  state[e.target.name]=e.target.type==='checkbox'?e.target.checked:Number(e.target.value)
  render()
})
document.addEventListener('keydown',e=>{
  if(!chapter||dialog.open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('.flashcard, .spelling, .play')&&e.key==='Enter')return
  const action=quiz?(e.key==='Enter'?'continue':Number(e.key)>0?'answer:'+(Number(e.key)-1):null):({ArrowLeft:'prev',ArrowRight:'next'})[e.key]
  const control=action && $('[data-action="'+action+'"]')
  if(control){e.preventDefault();control.click()}
})
loadLibrary().then(render)


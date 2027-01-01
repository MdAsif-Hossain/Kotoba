function home(){
  const last=chapters.find(c=>c.id===state.last)||chapters[0]
  const recent=state.progress[last.id]
  const cards=chapters.flatMap(c=>c.cards)
  $('.hero h1').textContent='My vocabulary'
  $('#metadata').innerHTML=button('study:'+last.id,
    (recent?'Resume':'Start')+' Chapter '+last.id+icon('arrow-right'),'primary')
  $('#home').innerHTML=`
    <div class="summary">
      <div>${icon('library')}<span><b>${chapters.length} / 20</b> Chapters</span></div>
      <div>${icon('book-open')}<span><b>${cards.length}</b> Total words</span></div>
      <div>${icon('circle-check')}<span><b>${cards.filter(learned).length}</b> Known</span></div>
      <div>${icon('bookmark')}<span><b>${cards.filter(marked).length}</b> Saved</span></div>
    </div>
    <div class="row shelf"><h2>Chapters</h2>
    <select id="jump" aria-label="Jump to chapter">
      <option value="">Jump to a chapter…</option>
      ${chapters.map(c=>`<option value="${c.id}">Chapter ${c.id} · ${c.title}</option>`).join('')}
    </select></div>
    <div class="grid">${chapters.map(chapterCard).join('')}</div>`
  $('#jump').onchange=e=>{
    if(!e.target.value)return
    const card=$('article [data-action="study:'+e.target.value+'"]')
    card.closest('article').scrollIntoView({block:'center'})
    card.focus({preventScroll:true})
    e.target.value=''
  }
}
function chapterCard(c){
  const n=c.cards.filter(learned).length
  const total=c.cards.length
  const recent=state.progress[c.id]
  return `<article>
    <div class="course"><div class="pic">${icon(c.icon)}</div>
      <div><small>Chapter ${c.id}</small><h3>${c.title}</h3></div></div>
    <div class="topics">${c.parts.map(p=>p[0]).join(' · ')}</div>
    <div class="row muted"><span>${n} / ${total} known</span><span>${Math.floor(100*n/total)}%</span></div>
    <div class="progress"><div style="width:${100*n/total}%"></div></div>
    <div class="actions">
      ${button('study:'+c.id,icon('book-open')+(recent?'Resume':'Learn'),'primary')}
      ${button('pick:'+c.id,icon('brain')+'Quiz','outline')}
    </div>
  </article>`
}
function choosePart(id){
  const c=chapters.find(c=>c.id===id)
  show('Chapter '+id+' · Quiz','<p class="muted">Choose a full quiz or practice five words, starting with ones you haven’t marked as known.</p>'+c.parts.map(([name,img,count],i)=>{
    const score=state.progress[id]?.scores[i]
    return `<div class="quiz-row">${button('begin:'+id+'-'+i,icon(img)+`<span>Part ${i+1} · ${name}<small>${count} questions${score==null?'':' · Last score '+score+'/'+count}</small></span>`+icon('chevron-right'),'entry')}${count>5?button('quick:'+id+'-'+i,'Quick 5','outline','Practice five words from part '+(i+1)):''}</div>`
  }).join(''))
}
// Preserve chapters previously installed in this browser, read-only.
let db
function readInstalledChapters(){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('chapters','readonly')
    const request=tx.objectStore('chapters').getAll()
    tx.oncomplete=()=>resolve(request.result)
    tx.onabort=()=>reject(tx.error)
  })
}
function register(c){
  const i=chapters.findIndex(x=>x.id===c.id)
  if(i<0)chapters.push(c)
  else chapters[i]=c
  chapters.sort((a,b)=>a.id-b.id)
}
async function loadLibrary(){
  try{
    db=await new Promise((resolve,reject)=>{
      const request=indexedDB.open('kotoba.packs',1)
      request.onupgradeneeded=()=>request.result.createObjectStore('chapters',{keyPath:'id'})
      request.onsuccess=()=>resolve(request.result)
      request.onerror=()=>reject(request.error)
    })
    for(const c of await readInstalledChapters()) register(validate(c))
  }catch(e){console.warn('Local chapter storage unavailable',e)}
}
function validate(c){
  function check(ok){if(!ok)throw new Error('Invalid chapter file')}
  const safe=s=>typeof s==='string' && s.trim() && s.length<300 && !/[<>&]/.test(s.replaceAll(' & ',' '))
  const validIcon=name=>typeof name==='string' && Object.hasOwn(icons,name)
  check(Number.isInteger(c.id)&&c.id>=1&&c.id<=20&&safe(c.title)&&validIcon(c.icon))
  check(Array.isArray(c.parts)&&c.parts.length===3&&Array.isArray(c.cards))
  let offset=0
  for(const [name,img,count] of c.parts){
    check(safe(name)&&validIcon(img)&&Number.isInteger(count)&&count>=4)
    check(new Set(c.cards.slice(offset,offset+count).map(w=>w.en)).size===count)
    offset+=count
  }
  check(offset===c.cards.length && new Set(c.cards.map(w=>w.id)).size===offset)
  for(const w of c.cards){
    check(Number.isInteger(w.id)&&(c.id===1?w.id>=0&&w.id<1000:Math.floor(w.id/1000)===c.id))
    for(const key of ['wordReading','en','roma','exampleReading','exampleRoma','translation'])check(safe(w[key]))
    if(w.dictionary!=null)check(safe(w.dictionary)&&safe(w.dictionaryRoma))
    for(const text of [w.wordReading,w.exampleReading])check(!/[一-龯]/.test(text.replace(/[一-龯]+\[[ぁ-ん・]+\]/g,'')))
    check(Array.isArray(w.units)&&w.units.length&&w.units.every(safe))
    check(Array.isArray(w.ends)&&w.ends.length===w.units.length&&w.ends.every(Number.isFinite))
    for(const type of ['word','spell','example']){
      const src=c.audio[w.id+'-'+type+'.mp3']
      check(typeof src==='string'&&src.startsWith('data:audio/mpeg;base64,')&&src.length>100)
    }
  }
  return c
}

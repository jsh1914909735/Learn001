const $ = id => document.getElementById(id)
const put = (id,text) => $(id).textContent=text
function add(parent,tag,text,click) {
  const el=document.createElement(tag)
  el.textContent=text
  if(click) el.onclick=click
  parent.append(el)
  return el
}
let course,index,client,user,revision=0
const keys=Object.keys(courses)
const storageKey=()=> 'LearnChinese-v1-'+(user?.id || 'guest')
function saved(){
  try { return new Set(JSON.parse(localStorage.getItem(storageKey()) || '[]')) }
  catch { return new Set() }
}
function savedTimes(){
  try {return JSON.parse(localStorage.getItem(storageKey()+'-times')) || {}}
  catch {return {}}
}
let done=saved(),times=savedTimes()

function count(id){return courses[id].filter(l=>done.has(l.id)).length}
function update(){
  const total=keys.reduce((sum,k)=>sum+count(k),0)
  put('total',total+' / 30 complete')
  put('start',total===30?'Review lessons →':total?'Continue learning →':'Start learning →')
  if($('history').open) renderHistory()
  $('cards').replaceChildren()
  keys.forEach((id,i)=>{
    const card=add($('cards'),'button','',()=>openCourse(id))
    add(card,'em',['拼音','汉字','会话'][i])
    add(card,'div',names[id]+' ↗')
    add(card,'span',['Sounds and tones','Everyday words','School and daily life'][i])
    const bar=add(card,'progress','')
    bar.max=10
    bar.value=count(id)
    add(card,'span',count(id)+' of 10 lessons complete')
  })
}
function home(){
  window.speechSynthesis?.cancel()
  $('hub').hidden=false
  $('lesson').hidden=true
  update()
  window.scrollTo(0,0)
}
$('close').onclick=$('home').onclick=home
$('start').onclick=()=>openCourse(keys.find(k=>count(k)<10)||keys[0])
function openCourse(id){
  course=id
  index=Math.max(0,courses[id].findIndex(l=>!done.has(l.id)))
  $('hub').hidden=true
  $('lesson').hidden=false
  show()
}
function listen(text){
  const speech=window.speechSynthesis
  if(!speech) return put('sound','Speech unavailable. Follow the Pinyin above.')
  speech.cancel()
  const audio=new SpeechSynthesisUtterance(text)
  audio.lang='zh-CN'
  audio.rate=.75
  audio.onerror=e=>{if(!['canceled','interrupted'].includes(e.error)) put('sound','Check your Mandarin voice settings or follow the Pinyin.')}
  put('sound','')
  speech.speak(audio)
}
function show(){
  window.speechSynthesis?.cancel()
  window.scrollTo(0,0)
  const l=courses[course][index]
  put('number',names[course]+' · '+(index+1)+' / 10')
  put('title',l.title)
  put('intro',l.text)
  put('examples','')
  put('sound','')
  for(const [zh,py,en] of l.examples){
    const row=add($('examples'),'div','')
    add(row,'span',zh).lang='zh-CN'
    add(row,'span',py)
    add(row,'span',en)
    add(row,'button','▷ Listen',()=>listen(zh))
  }
  $('practice').hidden=false
  put('question',l.question)
  put('answers','')
  put('feedback','')
  $('prev').hidden=index===0
  $('next').disabled=true
  put('next',index===9?'Finish course ✓':'Next lesson →')
  l.answers.forEach((answer,i)=>{
    const btn=add($('answers'),'button',answer,()=>{
      const ok=i===l.correct
      btn.className=ok?'good':'bad'
      put('feedback',ok?'Correct! Great job!':'Not quite. Try again!')
      if(ok){
        $('next').disabled=false
        for(const b of $('answers').children) b.onclick=null
        if(!done.has(l.id)) times[l.id]=new Date().toISOString()
        done.add(l.id)
        update()
        save()
      }
    })
  })
}
$('prev').onclick=()=>{index--;show()}
$('next').onclick=()=>{
  if(index===10) return home()
  if(++index<10) return show()
  window.speechSynthesis?.cancel()
  put('number',names[course])
  put('title','太棒了！ Course complete')
  put('intro','You completed all 10 lessons. Download your study notes from the course page.')
  put('examples','')
  put('sound','')
  $('practice').hidden=true
  put('next','All courses →')
  window.scrollTo(0,0)
}
$('export').onclick=()=>{
  const lines=['# LearnChinese','', $('total').textContent]
  for(const k of keys){
    lines.push('','## '+names[k])
    for(const l of courses[k].filter(l=>done.has(l.id))){
      lines.push('','### '+l.title,l.text,...l.examples.map(e=>'- '+e.join(' · ')),l.question+' — '+l.answers[l.correct])
    }
  }
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/markdown'}))
  a.download='LearnChinese.md'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
async function loadLessons(){
  try{
    const {data,error}=await client.from('lessons').select('id,course_id,position,title,body,examples,questions(prompt,answers,correct)').order('position')
    if(error||data.length!==30)throw Error()
    const loaded={}
    for(const k of keys){
      loaded[k]=data.filter(l=>l.course_id===k).map((l,i)=>{
        const q=Array.isArray(l.questions)?l.questions[0]:l.questions
        if(l.position!==i+1||!q||!Array.isArray(l.examples)||q.answers.length!==4)throw Error()
        return {id:l.id,title:l.title,text:l.body,examples:l.examples,question:q.prompt,answers:q.answers,correct:q.correct}
      })
      if(loaded[k].length!==10)throw Error()
    }
    Object.assign(courses,loaded)
    update()
  }catch{put('status','Online lessons unavailable. Using built-in lessons.')}
}
function renderHistory(){
  put('owner',user?.email || 'Guest · This browser only')
  put('historyStatus',$('syncState').textContent)
  put('summary','')
  put('entries','')
  const rows=[]
  for(const k of keys){
    add($('summary'),'span',names[k]+' '+count(k)+'/10')
    courses[k].forEach((l,i)=>{
      if(done.has(l.id)) rows.push({k,l,i,time:times[l.id]})
    })
  }
  if(!rows.length) return put('entries','Answer a quiz correctly to record your first lesson.')
  rows.sort((a,b)=>(b.time||'').localeCompare(a.time||''))
  for(const {k,l,i,time} of rows){
    const row=add($('entries'),'div','')
    const info=add(row,'div','')
    add(info,'div',names[k]+' · '+(i+1)+' · '+l.title)
    add(info,'span',time?new Date(time).toLocaleString():'Completed · Date unavailable')
    add(row,'button','Review',()=>{
      $('history').close()
      openCourse(k)
      index=i
      show()
    })
  }
}
$('records').onclick=()=>{
  renderHistory()
  $('history').showModal()
  syncProgress()
}
$('dismiss').onclick=()=>$('history').close()
$('history').onclose=()=>{for(const id of ['entries','summary','owner','historyStatus'])put(id,'')}
function state(text){
  put('syncState',text)
  put('historyStatus',text)
}
function cache(){
  try{
    localStorage.setItem(storageKey(),JSON.stringify([...done]))
    localStorage.setItem(storageKey()+'-times',JSON.stringify(times))
  }catch{put('status','Local storage unavailable. Keep this tab open.')}
}
function save(){
  cache()
  if(user)syncProgress()
}
let active=null
// Serialize writes per session. A new answer during a request schedules another pass.
async function syncProgress(){
  if(!user)return
  if(active){active.again=true;return}
  const job=active={again:false}
  const uid=user.id
  const turn=revision
  $('sync').disabled=true
  state('Syncing…')
  try{
    do{
      job.again=false
      const rows=[...done].map(lesson_id=>{
        const row={lesson_id,user_id:uid}
        if(times[lesson_id])row.completed_at=times[lesson_id]
        return row
      })
      if(rows.length){
        const {error}=await client.from('user_progress').upsert(rows,{onConflict:'user_id,lesson_id',ignoreDuplicates:true,defaultToNull:false})
        if(error)throw error
      }
      if(turn!==revision)return
      const {data,error}=await client.from('user_progress').select('lesson_id,completed_at').eq('user_id',uid)
      if(turn!==revision)return
      if(error)throw error
      for(const row of data){
        done.add(row.lesson_id)
        times[row.lesson_id]=new Date(row.completed_at).toISOString()
      }
      cache()
      update()
    }while(job.again)
    state('Synced · '+new Date().toLocaleTimeString())
  }catch{
    if(turn===revision)state('Not synced · Select Sync now to retry.')
  }finally{
    if(active===job){active=null;$('sync').disabled=false}
  }
}
$('sync').onclick=syncProgress
window.addEventListener('online',syncProgress)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncProgress()})
function changeUser(next){
  if(next?.id===user?.id)return
  revision++
  active=null
  user=next
  done=saved()
  times=savedTimes()
  $('history').close()
  $('auth').close()
  $('sync').hidden=!user
  $('sync').disabled=false
  $('register').hidden=!!user
  put('account',user?'Sign out':'Sign in')
  put('mode',user?user.email:'Guest · Saved on this device')
  state('')
  home()
  syncProgress()
}
let signup=false
function authMode(create){
  signup=create
  const title=create?'Sign up':'Sign in'
  put('authTitle',title)
  put('submit',title)
  put('switch',create?'Back to sign in':'Create an account')
  $('repeatLabel').hidden=!create
  $('repeat').required=create
  $('password').minLength=create?8:1
  $('password').autocomplete=create?'new-password':'current-password'
  $('password').placeholder=create?'At least 8 characters':''
  $('password').value=$('repeat').value=''
  $('setup').hidden=!!client
  $('credentials').hidden=!client
  put('message','')
}
function openAuth(create){
  authMode(create)
  $('auth').showModal()
  if(client)$('email').focus()
}
$('account').onclick=async()=>{
  if(!user)return openAuth(false)
  try{
    const {error}=await client.auth.signOut({scope:'local'})
    if(error)throw error
    changeUser(null)
  }catch{put('status','Sign out failed. Check your connection and try again.')}
}
$('register').onclick=()=>openAuth(true)
$('switch').onclick=()=>authMode(!signup)
$('cancel').onclick=()=>$('auth').close()
$('auth').onclose=()=>$('credentials').reset()
$('credentials').onsubmit=async e=>{
  e.preventDefault()
  if(!client||$('submit').disabled)return
  if(signup&&$('password').value!==$('repeat').value)return put('message','Passwords do not match.')
  $('submit').disabled=$('switch').disabled=true
  put('message','Please wait…')
  try{
    const action=signup?'signUp':'signInWithPassword'
    const {data,error}=await client.auth[action]({email:$('email').value.trim(),password:$('password').value})
    if(error)return put('message',error.message)
    if(!data.session){
      authMode(false)
      return put('message','Check your inbox to confirm your email, then sign in.')
    }
    changeUser(data.session.user)
  }catch{put('message','Connection failed. Please try again.')}
  finally{$('submit').disabled=$('switch').disabled=false}
}
async function cloud(){
  if(!config.url||!config.key)return
  try{
    const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm')
    client=createClient(config.url,config.key)
    client.auth.onAuthStateChange((event,session)=>{
      setTimeout(()=>changeUser(session?.user||null),0)
    })
    if($('auth').open)authMode(signup)
    loadLessons()
  }catch{put('status','Cloud connection unavailable. Refresh to retry.')}
}
home()
cloud()

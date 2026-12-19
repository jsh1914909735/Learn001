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
let done=saved()
function count(id){return courses[id].filter(l=>done.has(l.id)).length}
function update(){
  const total=keys.reduce((sum,k)=>sum+count(k),0)
  put('total',total+' / 30 complete')
  put('start',total===30?'Review lessons →':total?'Continue learning →':'Start learning →')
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
async function save(){
  try { localStorage.setItem(storageKey(),JSON.stringify([...done])) }
  catch {put('status','Browser storage unavailable. Keep this tab open.')}
  if(!user||!done.size)return
  const uid=user.id
  const {error}=await client.from('user_progress').upsert([...done].map(lesson_id=>({lesson_id,user_id:uid})),{ignoreDuplicates:true})
  if(uid===user?.id) put('status',error?'Cloud sync failed. Retry by reopening the page.':'Progress synced.')
}
async function changeUser(next){
  const turn=++revision
  user=next
  done=saved()
  put('account',user?'Sign out':'Sign in')
  put('mode',user?'Personal progress · Cloud account':'Guest · Progress stays in this browser.')
  put('status','')
  home()
  if(!user)return
  const {data,error}=await client.from('user_progress').select('lesson_id').eq('user_id',user.id)
  if(turn!==revision)return
  if(error)return put('status','Cannot load cloud progress. Showing local records.')
  data.forEach(row=>done.add(row.lesson_id))
  update()
  await save()
}
const dialog=document.querySelector('dialog')
$('account').onclick=async()=>{
  if(!user)return dialog.showModal()
  const {error}=await client.auth.signOut()
  if(error)put('status',error.message)
}
$('cancel').onclick=()=>dialog.close()
dialog.onclose=()=>{document.querySelector('form').reset();put('message','')}
document.querySelector('form').onsubmit=async e=>{
  e.preventDefault()
  const [email,password]=e.target.querySelectorAll('input')
  const action=e.submitter?.value==='new'?'signUp':'signInWithPassword'
  const {data,error}=await client.auth[action]({email:email.value.trim(),password:password.value})
  if(error)return put('message',error.message)
  if(!data.session)return put('message','Check your email to confirm, then sign in.')
  dialog.close()
}
async function cloud(){
  if(!config.url||!config.key)return
  try{
    const {createClient}=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm')
    client=createClient(config.url,config.key)
    const {data,error}=await client.from('lessons').select('id,course_id,position,title,body,examples,questions(prompt,answers,correct)').order('position')
    if(error||data.length!==30)throw Error()
    const loaded={}
    for(const k of keys){
      loaded[k]=data.filter(l=>l.course_id===k).map((l,i)=>{
        const q=l.questions[0]
        if(l.position!==i+1||!q||!Array.isArray(l.examples)||q.answers.length!==4)throw Error()
        return {id:l.id,title:l.title,text:l.body,examples:l.examples,question:q.prompt,answers:q.answers,correct:q.correct}
      })
      if(loaded[k].length!==10)throw Error()
    }
    Object.assign(courses,loaded)
    $('account').hidden=false
    client.auth.onAuthStateChange((event,session)=>{
      if(event==='INITIAL_SESSION'||session?.user?.id!==user?.id)
        setTimeout(()=>changeUser(session?.user||null),0)
    })
  }catch{put('status','Cloud unavailable. Using the built-in lessons and guest progress.')}
}
home()
cloud()

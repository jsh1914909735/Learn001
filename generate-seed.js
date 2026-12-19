// Run from the project directory after editing docs/data.js.
const fs=require('fs')
const vm=require('vm')
const {courses,names}=vm.runInNewContext(fs.readFileSync('docs/data.js','utf8')+'\n;({courses,names})')
const q=s=>"'"+s.replaceAll("'","''")+"'"
const lines=['begin;']
for(const [id,rows] of Object.entries(courses)){
  lines.push('insert into public.courses values ('+q(id)+','+q(names[id])+');')
  rows.forEach((l,i)=>{
    lines.push('insert into public.lessons values ('+[q(l.id),q(id),i+1,q(l.title),q(l.text),q(JSON.stringify(l.examples))].join(',')+');')
    lines.push('insert into public.questions (id,lesson_id,prompt,answers,correct) values ('+[q('q-'+l.id),q(l.id),q(l.question),'ARRAY['+l.answers.map(q)+']',l.correct].join(',')+');')
  })
}
fs.writeFileSync('seed.sql',lines.concat('commit;','').join('\n'))

const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.join(process.cwd(),'course');
const json=n=>JSON.parse(fs.readFileSync(path.join(root,'data',n),'utf8'));
const lessons=json('lessons.json'), books=json('catholic_books.json');
const weekly=json('weekly_reviews.json'), monthly=json('monthly_reviews.json'), glossary=json('kabbalah_glossary.json');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const ids=[...html.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);
const checks=[]; const pending=[];
function check(name,fn){pending.push(Promise.resolve().then(fn).then(()=>{checks.push(name);console.log('PASS '+name)}));}
check('365 lessons, sequential day numbers and complete 2027 dates',()=>{
 assert.equal(lessons.length,365);
 lessons.forEach((l,i)=>{assert.equal(l.day,i+1);assert.equal(l.date,new Date(Date.UTC(2027,0,i+1)).toISOString().slice(0,10));});
});
check('73-book Catholic canon and 46/27 testament split',()=>{
 assert.equal(books.length,73);
 assert.equal(books.filter(b=>b.testament==='Old Testament').length,46);
 assert.equal(books.filter(b=>b.testament==='New Testament').length,27);
});
check('Every Catholic Bible chapter scheduled exactly once',()=>{
 const byName=new Map(books.map(b=>[b.book,b.chapters]));
 const seen=new Map(books.map(b=>[b.book,new Set()]));
 const sorted=[...byName.keys()].sort((a,b)=>b.length-a.length);
 for(const l of lessons){
   assert.ok(Array.isArray(l.reading_books)&&l.reading_books.length,'missing reading_books on day '+l.day);
   for(const segment of l.reading.split(';').map(s=>s.trim())){
     const book=sorted.find(n=>segment.startsWith(n+' '));
     assert.ok(book,'unparsed reading segment: '+segment);
     const ref=segment.slice(book.length).trim();
     const m=ref.match(/^(\d+)(?:[–-](\d+))?$/);
     assert.ok(m,'unparsed chapter range: '+segment);
     const start=+m[1],end=+(m[2]||m[1]);
     assert.ok(start>=1&&end>=start&&end<=byName.get(book),'invalid chapter range: '+segment);
     for(let c=start;c<=end;c++){assert.ok(!seen.get(book).has(c),'duplicate '+book+' '+c);seen.get(book).add(c);}
   }
 }
 let total=0; for(const [b,n] of byName){assert.equal(seen.get(b).size,n,'chapter coverage for '+b);total+=n;}
 assert.equal(total,1334);
});
check('52 weekly reviews, 12 monthly reviews and populated glossary',()=>{
 assert.equal(weekly.length,52);assert.equal(monthly.length,12);assert.ok(glossary.length>=10);
 weekly.forEach((x,i)=>{assert.equal(x.week,i+1);assert.ok(x.questions.length>=3&&x.practice);});
 monthly.forEach(x=>assert.ok(x.review_prompts.length>=3));
});
check('Every daily lesson has Catholic, prayer and reflection content',()=>{
 for(const l of lessons){
  for(const k of ['title','reading','reading_note','lesson','historical_literary_context','translation_comparison','philosophy','daily_action','reflection_question','prayer','passage_focus','learning_objective']) assert.ok(typeof l[k]==='string'&&l[k].trim(), 'day '+l.day+' missing '+k);
  assert.ok(l.scripture_study?.study_questions?.length>=2,'day '+l.day+' missing study questions');
  assert.ok(l.catholic_lens?.connection&&l.catholic_lens?.method&&l.catholic_lens?.catechism_reference,'day '+l.day+' missing Catholic lens');
  assert.ok(l.kabbalah?.concept&&l.kabbalah?.reflection&&l.kabbalah?.boundary,'day '+l.day+' missing Kabbalah boundary');
 }
});
check('App HTML IDs and data assets are internally consistent',()=>{
 const used=[...app.matchAll(/\$\('([^']+)'\)/g)].map(m=>m[1]);
 for(const id of used) assert.ok(ids.includes(id),'missing HTML element id='+id);
 for(const file of ['lessons.json','weekly_reviews.json','monthly_reviews.json','kabbalah_glossary.json','catholic_books.json']) assert.ok(fs.existsSync(path.join(root,'data',file)),'missing '+file);
 for(const file of ['index.html','styles.css','app.js','manifest.webmanifest','data/lessons.json','data/weekly_reviews.json','data/monthly_reviews.json','data/kabbalah_glossary.json','data/catholic_books.json']) assert.ok(sw.includes(file),'service worker cache missing '+file);
});
check('JavaScript parses without syntax errors',()=>{new vm.Script(app);new vm.Script(sw);});
class El{
 constructor(id=''){this.id=id;this.textContent='';this.innerHTML='';this.value='';this.disabled=false;this.dataset={};this.children=[];this.className='';this.style={};this.onclick=null;this.classList={toggle:(name,on)=>{this._classes??=new Set();if(on===undefined){if(this._classes.has(name))this._classes.delete(name);else this._classes.add(name);}else if(on)this._classes.add(name);else this._classes.delete(name);}};}
 append(...xs){this.children.push(...xs);} appendChild(x){this.children.push(x);return x;}
}
check('Browser interaction simulation: load, navigate, complete, bookmark, journal and reviews',async()=>{
 const store={};const elements=new Map(ids.map(id=>[id,new El(id)]));
 const tabs=['today','journey','journal','reviews'].map(tab=>{const e=new El();e.dataset.tab=tab;return e;});
 const document={getElementById:id=>{if(!elements.has(id))elements.set(id,new El(id));return elements.get(id);},querySelectorAll:s=>s==='.tab'?tabs:[],createElement:()=>new El()};
 const files={'data/lessons.json':lessons,'data/weekly_reviews.json':weekly,'data/monthly_reviews.json':monthly,'data/kabbalah_glossary.json':glossary,'data/catholic_books.json':books};
 const context={document,localStorage:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=v},fetch:p=>Promise.resolve({json:()=>Promise.resolve(files[p])}),window:{scrollTo(){}},navigator:{},Intl,Date,Math,JSON,Promise,Set,Object,Array,String,Number,console,setTimeout:()=>0};
 vm.runInNewContext(app,context);
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(elements.get('lesson-title').textContent,lessons[0].title);
 elements.get('next-day').onclick();assert.equal(elements.get('day-number').textContent,'DAY 2');
 elements.get('complete-btn').onclick();assert.match(elements.get('complete-btn').textContent,/completed/i);
 elements.get('bookmark-btn').onclick();assert.match(elements.get('bookmark-btn').textContent,/Bookmarked/);
 elements.get('reflection-input').value='Simulation reflection';elements.get('save-reflection').onclick();
 tabs.find(x=>x.dataset.tab==='journey').onclick();assert.equal(elements.get('journey-list').children.length,365);
 tabs.find(x=>x.dataset.tab==='journal').onclick();assert.equal(elements.get('journal-list').children.length,1);assert.equal(elements.get('bookmark-list').children.length,1);
 tabs.find(x=>x.dataset.tab==='reviews').onclick();assert.equal(elements.get('weekly-review-list').children.length,52);assert.equal(elements.get('monthly-review-list').children.length,12);assert.equal(elements.get('books-list').children.length,73);
});
Promise.all(pending).then(()=>console.log('SIMULATION SUMMARY: '+checks.length+' checks passed.')).catch(error=>{console.error(error);process.exitCode=1;});

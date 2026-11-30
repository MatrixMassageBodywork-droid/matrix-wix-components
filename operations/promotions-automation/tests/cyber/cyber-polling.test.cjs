const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(path.resolve(process.env.MATRIX_CYBER_SOURCE_ROOT||path.join(__dirname,'../../../../pages/campaigns/cyber-monday')),'wix/WIX_PAGE_CODE.js'),'utf8').replace(/^import .*;\n/gm,'');
let passed=0;
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function deferred(){let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return {promise,resolve,reject};}
function setup({browser=true,preview=false,responses=[]}={}){
  const timers=new Map(),attrs=[],seomarkups=[];
  let id=0,readCount=0,activeCalls=0,previewCalls=0,onReady;
  const element={setAttribute:(name,value)=>attrs.push({name,value})};
  Object.defineProperty(element,'seoMarkup',{set:value=>seomarkups.push(value)});
  const $w=()=>element;$w.onReady=fn=>{onReady=fn;};
  const read=()=>{readCount++;return Promise.resolve(responses.length?responses.shift():[]).then(value=>Array.isArray(value)?{offers:value,images:{hero:{src:'https://images.matrixmedia.com/default.jpg'},logo:{src:'https://images.matrixmedia.com/logo.png'}}}:value);};
  const context=vm.createContext({Promise,Error,
    $w,page:rows=>JSON.stringify(rows),pageImages:v=>v||{hero:{src:'https://images.matrixmedia.com/default.jpg'},logo:{src:'https://images.matrixmedia.com/logo.png'}},legacySafeOffers:v=>v,
    wixWindowFrontend:{viewMode:preview?'Preview':'Site',rendering:{env:browser?'browser':'backend'}},
    activeCyberContent:()=>{activeCalls++;return read();},
    previewCyberContent:()=>{previewCalls++;return read();},
    setTimeout:(fn,ms)=>{timers.set(++id,{fn,ms});return id;},
    clearTimeout:timer=>timers.delete(timer)
  });
  vm.runInContext(source,context);
  return {timers,attrs,seomarkups,run:()=>onReady(),counts:()=>({readCount,activeCalls,previewCalls}),fire(ms){const found=[...timers].find(([,t])=>t.ms===ms);assert.ok(found,'Timer '+ms+' exists');timers.delete(found[0]);return found[1].fn();}};
}
async function test(name,fn){await fn();passed++;console.log('PASS '+name);}
(async()=>{
  await test('normal refresh clears timeout and schedules one later poll',async()=>{
    const s=setup({responses:[Promise.resolve([{price:'$175'}])]});await s.run();
    assert.equal(s.attrs.at(-1).value,'[{"price":"$175"}]');
    assert.deepEqual([...s.timers.values()].map(t=>t.ms),[30000]);
  });
  await test('a stalled read clears stale content and polling recovers without accepting the late result',async()=>{
    const stale=deferred();
    const s=setup({responses:[Promise.resolve([{price:'$175'}]),stale.promise,Promise.resolve([{price:'$185'}])]});
    await s.run();
    const stalled=s.fire(30000);await tick();
    s.fire(10000);await stalled;
    assert.equal(s.attrs.at(-1).value,'[]');
    await s.fire(30000);
    assert.equal(s.attrs.at(-1).value,'[{"price":"$185"}]');
    const count=s.attrs.length;
    stale.resolve([{price:'$170 old'}]);await tick();
    assert.equal(s.attrs.length,count);
    assert.equal(s.attrs.at(-1).value,'[{"price":"$185"}]');
    assert.deepEqual([...s.timers.values()].map(t=>t.ms),[30000]);
  });
  await test('a rejected read retains the empty fallback and retries at the next poll',async()=>{
    const failure=deferred();const s=setup({responses:[failure.promise,Promise.resolve([{price:'$135'}])]});
    const running=s.run();failure.reject(Error('offline'));await running;
    assert.equal(s.attrs.at(-1).value,'[]');
    await s.fire(30000);assert.equal(s.attrs.at(-1).value,'[{"price":"$135"}]');
  });
  await test('server rendering performs one read with no timers',async()=>{
    const s=setup({browser:false,responses:[Promise.resolve([{price:'$175'}])]});await s.run();
    assert.equal(s.counts().readCount,1);assert.equal(s.timers.size,0);
  });
  await test('editor Preview continues to read only the private preview method',async()=>{
    const s=setup({preview:true,responses:[Promise.resolve([])]});await s.run();
    assert.equal(s.counts().previewCalls,1);assert.equal(s.counts().activeCalls,0);
  });

  await test('image-only change refreshes the already-open component without changing the offers',async()=>{
    const first={offers:[{price:'$175'}],images:{hero:{src:'https://images.matrixmedia.com/one.jpg'},logo:{src:'https://images.matrixmedia.com/logo.png'}}};
    const second={...first,images:{...first.images,hero:{src:'https://images.matrixmedia.com/two.jpg'}}};
    const s=setup({responses:[first,second]});await s.run();await s.fire(30000);
    assert.equal(JSON.parse(s.attrs.filter(x=>x.name==='page-images').at(-1).value).hero.src,second.images.hero.src);assert.equal(s.attrs.at(-1).value,'[{"price":"$175"}]');
  });
  await test('a failed refresh clears stale offers but retains last safe custom page images',async()=>{
    const first={offers:[{price:'$175'}],images:{hero:{src:'https://images.matrixmedia.com/custom.jpg'},logo:{src:'https://images.matrixmedia.com/logo.png'}}};
    const failure=deferred(),s=setup({responses:[first,failure.promise]});await s.run();const running=s.fire(30000);failure.reject(Error('offline'));await running;
    assert.equal(s.attrs.at(-1).value,'[]');assert.equal(JSON.parse(s.attrs.filter(x=>x.name==='page-images').at(-1).value).hero.src,first.images.hero.src);
  });
  console.log('\n'+passed+' polling behavior checks passed. Live browser verification is still required.');
})().catch(error=>{console.error(error);process.exitCode=1;});

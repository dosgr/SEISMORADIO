import assert from 'node:assert/strict';

const {chromium,webkit,devices}=await import(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin=process.env.SEISMORADIO_TEST_URL||'http://127.0.0.1:8780/';
const targets={
  chromium:{engine:chromium,device:devices['Pixel 7'],options:{
    executablePath:process.env.CHROMIUM_TEST_EXECUTABLE||undefined,
  }},
  webkit:{engine:webkit,device:devices['iPhone 13'],options:{}},
};

async function run(name) {
  const {engine,device,options}=targets[name];
  const browser=await engine.launch(options);
  const context=await browser.newContext({...device});
  const page=await context.newPage();
  const errors=[];
  page.on('pageerror',error=>errors.push(String(error)));
  await page.addInitScript(()=>{
    const request=window.requestAnimationFrame.bind(window);
    window.testFrames=0;
    window.requestAnimationFrame=callback=>request(time=>{window.testFrames++;callback(time);});
    const Actual=window.AudioContext||window.webkitAudioContext;
    if(Actual) window.AudioContext=new Proxy(Actual,{construct(Target,args) {
      const instance=new Target(...args);
      window.testAudioContext=instance;
      return instance;
    }});
  });
  const result={engine:name,version:browser.version(),layouts:[]};
  const cards=page.locator('article[data-method]');
  async function checkLayout(width,height,lang='el') {
    await page.setViewportSize({width,height});
    await page.goto(new URL((lang==='en'?'en/':'./')+'?recordings=archive',origin).href);
    await cards.first().waitFor({state:'attached'});
    await page.locator('#station-list button').first().waitFor();
    await page.locator('#donate-button').tap();
    assert.equal(await page.locator('#donate').getAttribute('open'),'');
    assert.deepEqual(await cards.evaluateAll(items=>items.map(item=>item.dataset.method)),['bitcoin','revolut','facebook']);
    assert.equal(await page.locator('.payment-method img.support-qr').count(),3);
    const dimensions=await page.evaluate(()=>{
      const body=document.documentElement;
      return {
        vw:body.clientWidth,scroll:body.scrollWidth,
        controls:['play','mute','fullscreen','donate-button'].map(id=>{
          const {width,height}=document.getElementById(id).getBoundingClientRect();
          return [Math.round(width),Math.round(height)];
        }),
        panel:Math.round(document.querySelector('.panel').getBoundingClientRect().width),
      };
    });
    assert.ok(dimensions.scroll<=dimensions.vw,`${name} overflow at ${width}: ${JSON.stringify(dimensions)}`);
    assert.ok(dimensions.controls.every(pair=>pair.every(n=>n>=44)));
    assert.ok(dimensions.panel>250);
    await page.locator('#donate summary').tap();
    await page.waitForFunction(()=>document.querySelector('#donate-button').getAttribute('aria-expanded')==='false');
    result.layouts.push({width,height,lang});
  }
  try {
    await checkLayout(320,640);
    await checkLayout(390,844,'en');
    await checkLayout(844,390);
    await checkLayout(768,1024,'en');
    await checkLayout(1024,768);
    await page.setViewportSize({width:390,height:844});
    const play=page.locator('#play');
    await play.tap();
    await page.waitForFunction(()=>window.testAudioContext?.state==='running'&&document.querySelector('#frequency').dataset.active==='true',
                               null,{timeout:14000});
    result.outputAnalyser=true;
    await page.evaluate(()=>window.testAudioContext.suspend());
    await page.waitForFunction(()=>document.querySelector('#play').getAttribute('aria-label')==='Συνέχεια αναπαραγωγής');
    await play.tap();
    await page.waitForFunction(()=>window.testAudioContext.state==='running');
    result.suspendResume=true;
    await page.locator('.station-card').first().tap();
    assert.match(await page.locator('#station-details').innerText(),/SHA-256/);
    await page.locator('#zoom-plus').tap();
    await page.locator('#map-reset').tap();
    result.globe=await page.locator('#stage').getAttribute('data-render');
    await page.locator('#fullscreen').tap();
    await page.waitForFunction(()=>document.fullscreenElement?.id==='dashboard'||document.querySelector('#dashboard').classList.contains('expanded'));
    await page.locator('#fullscreen').tap();
    await page.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('#dashboard').classList.contains('expanded'));
    await page.locator('#donate-button').tap();
    await page.locator('[data-method=bitcoin] button').tap();
    await page.waitForFunction(()=>Boolean(document.querySelector('[data-method=bitcoin] [role=status]').textContent));
    await page.locator('.footer-credits').scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const frames=await page.evaluate(()=>window.testFrames);
    await page.waitForTimeout(450);
    assert.ok((await page.evaluate(()=>window.testFrames))-frames<=2);
    assert.equal(await page.evaluate(()=>window.testAudioContext.state),'running');
    result.offscreenGlobePaused=true;
    await page.evaluate(()=>scrollTo(0,0));
    await page.locator('#language-en').tap();
    await page.waitForFunction(()=>document.documentElement.lang==='en');
    assert.equal(await page.evaluate(()=>window.testAudioContext.state),'running');
    assert.equal(await cards.count(),3);
    assert.deepEqual(errors,[]);
    return result;
  } finally {await browser.close();}
}

for(const name of process.argv.slice(2).length?process.argv.slice(2):Object.keys(targets)){
  console.log(JSON.stringify(await run(name)));
}

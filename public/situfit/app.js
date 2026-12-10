const examples = {"task": {"case": "TAS-005", "kicker": "SAME SCENE · DIFFERENT TASK", "title": "The task changes which tool fits.", "description": "The same tongs are unsuitable for transferring only broth, but most suitable for transferring only solid ingredients. The image and candidate are unchanged.", "taskA": "Transfer only the broth from the pot into a bowl.", "taskB": "Transfer only the solid ingredients from the pot into a bowl.", "conditionA": "Tongs · Broth only", "conditionB": "Tongs · Solid ingredients only", "gt": [3, 1], "model": [3, 1], "ordinal": [1, 1], "altA": "Same scene with tongs, a pot of broth and solid ingredients, and a bowl.", "altB": "Same scene, evaluated for transferring solid ingredients.", "target": "Tongs"}, "state": {"case": "STA-003", "kicker": "SAME TASK · STATE CHANGE", "title": "State changes suitability.", "description": "For watering the plant, the paper cup changes from Tier 1 to Tier 2 after visible contamination is introduced. The task and surrounding layout are preserved.", "taskA": "Bring water to the potted plant and water it.", "taskB": "Bring water to the potted plant and water it.", "conditionA": "Paper cup · Before contamination", "conditionB": "Paper cup · After contamination", "gt": [1, 2], "model": [1, 2], "ordinal": [1, 1], "altA": "Paper cup without the contamination marks, next to a vase, lime, and plant.", "altB": "Same paper cup and arrangement with visible contamination marks.", "target": "Paper cup"}, "relation": {"case": "REL-002", "kicker": "SAME TASK · RELATION CHANGE", "title": "Object placement changes readiness.", "description": "The chopping board changes from Tier 1 to Tier 2 when the yellow bowl is placed on it. The task remains to move the small objects together.", "taskA": "Move all the small objects on the table at once.", "taskB": "Move all the small objects on the table at once.", "conditionA": "Chopping board · Bowl beside it", "conditionB": "Chopping board · Bowl on it", "gt": [1, 2], "model": [1, 2], "ordinal": [1, 1], "altA": "Chopping board with a yellow bowl beside it and small objects on the table.", "altB": "Same arrangement with the yellow bowl on the chopping board.", "target": "Chopping board"}, "invariance": {"case": "INV-003", "kicker": "RELATION CHANGE · SAME SUITABILITY", "title": "Task-irrelevant changes leave suitability unchanged.", "description": "Moving the red cup from beside the book to on top of it does not affect its suitability for preparing drinking water. The cup remains ready to use in both scenes.", "taskA": "Prepare water for someone to drink.", "taskB": "Prepare water for someone to drink.", "conditionA": "Red cup · Beside the book", "conditionB": "Red cup · On the book", "gt": [1, 1], "model": [1, 1], "ordinal": [1, 1], "altA": "Red cup beside the book, with the same surrounding objects.", "altB": "The same red cup placed on top of the book.", "target": "Red cup"}};

const tabs = [...document.querySelectorAll('[data-factor]')];
const text = (id,value) => { document.getElementById(id).textContent=value; };
function setImage(image,src,alt){image.style.opacity='0';image.onload=()=>{image.style.opacity='1';};image.onerror=()=>{image.style.opacity='1';};image.src=src;image.alt=alt;if(image.complete&&image.naturalWidth>0)image.style.opacity='1';}
const transition = tiers => `Tier ${tiers[0]} → Tier ${tiers[1]}`;
function selectFactor(button){
 const f=examples[button.dataset.factor];
 tabs.forEach(b=>{const active=b===button;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
 document.getElementById('change-panel').setAttribute('aria-labelledby',button.id);
 text('factor-kicker',f.kicker);text('factor-title',f.title);text('factor-body',f.description);
 for(const [side,index] of [['a',0],['b',1]]){
  const suffix=index===0?'A':'B';const imageSuffix=f.case.startsWith('TAS')?'A':suffix;
  const scenePath=`assets/examples/${f.case}/raw_${imageSuffix}.webp`;
  const scene=document.getElementById(`scene-${side}`);setImage(scene,scenePath,f[`alt${suffix}`]);
  const crop=document.getElementById(`target-${side}`);setImage(crop,`assets/examples/${f.case}/target_crop_${imageSuffix}.webp`,`${f.target} close-up, scene ${suffix}`);
  text(`task-${side}`,f[`task${suffix}`]);text(`condition-${side}`,f[`condition${suffix}`]);
  const gt=document.getElementById(`gt-${side}`);gt.className=`tier${f.gt[index]}`;gt.textContent=`GT Tier ${f.gt[index]}`;
 }
 text('transition-gt',transition(f.gt));text('transition-model',transition(f.model));text('transition-ordinal',transition(f.ordinal));
}
tabs.forEach((button,i)=>{
 button.addEventListener('click',()=>selectFactor(button));
 button.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();tabs[n].focus();selectFactor(tabs[n]);});
});
selectFactor(tabs[0]);
const heroButtons=[...document.querySelectorAll('[data-hero-task]')];
heroButtons.forEach(button=>button.addEventListener('click',()=>{
 const drink=button.dataset.heroTask==='drink';heroButtons.forEach(b=>{const selected=b===button;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));});
 const badge=document.getElementById('hero-tier');badge.className=drink?'tier2':'tier1';badge.textContent=drink?'Tier 2':'Tier 1';
 text('hero-explanation',drink?'The pitcher is oversized for drinking directly, while a nearby mug offers a more suitable alternative.':'The pitcher’s large capacity and pouring spout make it well suited for watering the plant.');
}));

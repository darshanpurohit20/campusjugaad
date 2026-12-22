'use strict';
/* CampusJugaad — every tool runs locally in your browser. */
const $=(s,el=document)=>el.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* ---------- icons: inline SVG, Lucide-style 24px stroke set (no emoji) ---------- */
const ICONS={
'id-card':'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16.5c.6-1.4 1.7-2 3-2s2.4.6 3 2"/><path d="M15 9h4M15 13h4"/>',
'pen-line':'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
'calendar-check':'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
'grad-cap':'<path d="M22 9 12 4 2 9l10 5 10-5Z"/><path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 9v5"/>',
'percent':'<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
'target':'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
'book-open':'<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2Z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7Z"/>',
'file-text':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>',
'calendar-days':'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
'timer':'<path d="M10 2h4"/><path d="M12 14v-4"/><circle cx="12" cy="14" r="8"/>',
'stopwatch':'<path d="M9 2h6"/><path d="M12 2v4"/><circle cx="12" cy="14" r="8"/><path d="M12 10v4l2.5 2.5"/>',
'files':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M4 6H2v14a2 2 0 0 0 2 2"/>',
'scissors':'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9"/><path d="M14.5 14.5 20 20"/><path d="M8.1 8.1 12 12"/>',
'zap':'<path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/>',
'image':'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4.5-4.5L6 21"/>',
'shrink':'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',
'refresh':'<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/>',
'crop':'<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M18 22V8a2 2 0 0 0-2-2H2"/>',
'qr':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM21 14v.01M14 21v.01M18 18h3v3h-3z"/>',
'key':'<circle cx="7.5" cy="15.5" r="4.5"/><path d="m11 12 9.5-9.5"/><path d="M15.5 7.5 19 11"/>',
'landmark':'<path d="m3 9 9-6 9 6"/><path d="M4 9v10M9.3 9v10M14.7 9v10M20 9v10"/><path d="M2 21h20M2 9h20"/>',
'trending-up':'<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
'ruler':'<path d="M21.3 8.7 15.3 2.7a1 1 0 0 0-1.4 0L2.7 13.9a1 1 0 0 0 0 1.4l6 6a1 1 0 0 0 1.4 0L21.3 10a1 1 0 0 0 0-1.3Z"/><path d="m7.5 10.5 2 2M10.5 7.5l2 2M13.5 4.5l2 2"/>',
'palette':'<circle cx="12" cy="12" r="10"/><circle cx="8" cy="9" r="1" fill="currentColor"/><circle cx="12" cy="7" r="1" fill="currentColor"/><circle cx="16" cy="9" r="1" fill="currentColor"/><path d="M12 22a2.5 2.5 0 0 1 0-5h2.5a4.5 4.5 0 0 0 4.5-4.5"/>',
'align-left':'<path d="M21 6H3M15 12H3M17 18H3"/>',
'braces':'<path d="M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1"/><path d="M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"/>',
'table':'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
'file-spreadsheet':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8M12 13v4"/>',
'binary':'<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/><path d="M14 7h4M16 4v6M4 17h6M7 14v6"/>',
'link':'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
'fingerprint':'<path d="M12 10a2 2 0 0 0-2 2c0 2.5-.5 5-1.5 7"/><path d="M17.5 6.5A8 8 0 0 0 4 12c0 2-.2 4-.8 6"/><path d="M7 8.5A6 6 0 0 1 18 12c0 3-.3 5.5-1 8"/><path d="M12 14v3a8 8 0 0 1-1 4"/>',
'clock':'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
'file-code':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="m10 13-2 2 2 2M14 13l2 2-2 2"/>',
'git-compare':'<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><path d="M11 18H8a2 2 0 0 1-2-2V9"/>',
'hash':'<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
'case':'<path d="m4 17 6-11 6 11"/><path d="M6.5 13h7"/><path d="M16 21v-6a3 3 0 0 1 6 0v6"/><path d="M16 18h6"/>',
'search':'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
'home':'<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22v-8h6v8"/>',
'contrast':'<circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20Z" fill="currentColor" stroke="none"/>',
'arrow-up-right':'<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
'arrow-left':'<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
'check':'<path d="M20 6 9 17l-5-5"/>',
'alert':'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
'code':'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
'type':'<path d="M4 7V4h16v3"/><path d="M12 4v16"/><path d="M9 20h6"/>',
'sparkles':'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8Z"/>',
'upload':'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
'wrench':'<path d="M14.7 6.3a4.5 4.5 0 0 0-6 6L3 18l3 3 5.7-5.7a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.7-3.7Z"/>'
};
function icon(name,cls='ic-svg'){return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]||ICONS.wrench}</svg>`}
const CAT_ICONS={'Student life':'grad-cap','PDF & files':'files','Everyday':'sparkles','Developer':'code','Text':'type'};
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function copyBtn(text){return `<button class="btn ghost" onclick="navigator.clipboard.writeText(this.dataset.t);this.textContent='Copied ✓'" data-t="${esc(text)}">Copy</button>`}
function num(id,el){return parseFloat($('#'+id,el).value)}
function field(id,label,val,type='number',step='any'){return `<div><label for="${id}">${label}</label><input id="${id}" type="${type}" step="${step}" value="${val}"></div>`}
function loadImage(file){return new Promise((res,rej)=>{const img=new Image();img.onload=()=>res(img);img.onerror=rej;img.src=URL.createObjectURL(file)})}
function canvasBlob(canvas,type='image/jpeg',q=.92){return new Promise(r=>canvas.toBlob(r,type,q))}
/* Resize image to target KB by binary-searching JPEG quality (and scaling if needed) */
async function toTargetKB(img,w,h,targetKB,bg='#ffffff'){
  let scale=1;
  for(let attempt=0;attempt<8;attempt++){
    const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*scale));c.height=Math.max(1,Math.round(h*scale));
    const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);
    // cover-crop
    const s=Math.max(c.width/img.width,c.height/img.height);
    x.drawImage(img,(c.width-img.width*s)/2,(c.height-img.height*s)/2,img.width*s,img.height*s);
    let lo=.05,hi=.98,best=null;
    for(let i=0;i<14;i++){const q=(lo+hi)/2;const b=await canvasBlob(c,'image/jpeg',q);
      if(b.size<=targetKB*1024){best=b;lo=q}else hi=q}
    if(best)return{blob:best,w:c.width,h:c.height};
    scale*=.8;
  }
  throw new Error('Could not reach that size — try a larger KB target.');
}
function imageTool(el,{presets,defaultW,defaultH,defaultKB,name}){
  el.innerHTML=`
   <div class="filepick"><input type="file" id="f" accept="image/*"><p>Pick an image — it never leaves your device.</p></div>
   <div class="row"><div><label>Preset</label><select id="preset">${presets.map((p,i)=>`<option value="${i}">${p[0]}</option>`).join('')}<option value="custom">Custom…</option></select></div>
   ${field('w','Width (px)',defaultW)}${field('h','Height (px)',defaultH)}${field('kb','Max size (KB)',defaultKB)}
   <button class="btn" id="go">Resize & download</button></div>
   <div class="out" id="out"></div><div id="prev"></div>`;
  $('#preset',el).onchange=e=>{const p=presets[e.target.value];if(p){$('#w',el).value=p[1];$('#h',el).value=p[2];$('#kb',el).value=p[3]}};
  $('#go',el).onclick=async()=>{
    const file=$('#f',el).files[0];if(!file)return $('#out',el).textContent='Pick an image first.';
    $('#out',el).textContent='Working…';
    try{const img=await loadImage(file);
      const{blob,w,h}=await toTargetKB(img,num('w',el),num('h',el),num('kb',el));
      $('#out',el).innerHTML=`Done: <b>${w}×${h}px</b>, <b>${(blob.size/1024).toFixed(1)} KB</b> (target ≤ ${num('kb',el)} KB)`;
      $('#prev',el).innerHTML=`<img class="preview" src="${URL.createObjectURL(blob)}">`;
      download(blob,name+'.jpg');
    }catch(err){$('#out',el).textContent=err.message}
  };
}
function simpleImage(el,mode){
  el.innerHTML=`<div class="filepick"><input type="file" id="f" accept="image/*"></div>
  <div class="row">${mode==='compress'?field('kb','Target size (KB)',100):''}
  ${mode==='resize'?field('w','Width (px)',800)+field('h','Height (px) — 0 = auto',0):''}
  ${mode==='convert'?'<div><label>Format</label><select id="fmt"><option value="image/png">PNG</option><option value="image/jpeg">JPG</option><option value="image/webp">WebP</option></select></div>':''}
  <button class="btn" id="go">Process & download</button></div><div class="out" id="out"></div><div id="prev"></div>`;
  $('#go',el).onclick=async()=>{
    const file=$('#f',el).files[0];if(!file)return $('#out',el).textContent='Pick an image first.';
    const img=await loadImage(file);let blob,ext='jpg';
    if(mode==='compress'){({blob}=await toTargetKB(img,img.width,img.height,num('kb',el)))}
    else{const c=document.createElement('canvas');
      if(mode==='resize'){c.width=num('w',el);c.height=num('h',el)||Math.round(img.height*c.width/img.width)}
      else{c.width=img.width;c.height=img.height}
      const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
      const fmt=mode==='convert'?$('#fmt',el).value:'image/jpeg';ext=fmt.split('/')[1].replace('jpeg','jpg');
      blob=await canvasBlob(c,fmt,.92)}
    $('#out',el).innerHTML=`Original ${(file.size/1024).toFixed(1)} KB → <b>${(blob.size/1024).toFixed(1)} KB</b>`;
    $('#prev',el).innerHTML=`<img class="preview" src="${URL.createObjectURL(blob)}">`;
    download(blob,'campusjugaad.'+ext);
  };
}
async function readPDFs(files){const docs=[];for(const f of files)docs.push(await PDFLib.PDFDocument.load(await f.arrayBuffer()));return docs}
function pdfTool(el,mode){
  el.innerHTML=`<div class="filepick"><input type="file" id="f" accept="application/pdf" ${mode==='merge'?'multiple':''}>
  <p>${mode==='merge'?'Pick 2+ PDFs, in order.':'Pick a PDF.'} Processed locally with pdf-lib.</p></div>
  ${mode==='split'?'<div class="row">'+field('from','From page',1)+field('to','To page (0 = last)',0)+'</div>':''}
  <div class="row"><button class="btn" id="go">${mode==='merge'?'Merge & download':mode==='split'?'Split & download':'Re-save (strip metadata) & download'}</button></div>
  <div class="out" id="out"></div>`;
  $('#go',el).onclick=async()=>{
    const files=[...$('#f',el).files];if(!files.length)return $('#out',el).textContent='Pick a PDF first.';
    $('#out',el).textContent='Working…';
    try{
      if(mode==='merge'){const out=await PDFLib.PDFDocument.create();
        for(const d of await readPDFs(files)){const pages=await out.copyPages(d,d.getPageIndices());pages.forEach(p=>out.addPage(p))}
        download(new Blob([await out.save()],{type:'application/pdf'}),'merged.pdf');
        $('#out',el).textContent=`Merged ${files.length} PDFs into ${out.getPageCount()} pages ✓`;}
      else{const[doc]=await readPDFs(files);const total=doc.getPageCount();
        if(mode==='split'){const from=Math.max(1,num('from',el)),to=num('to',el)||total;
          const out=await PDFLib.PDFDocument.create();
          const idx=[];for(let i=from-1;i<Math.min(to,total);i++)idx.push(i);
          (await out.copyPages(doc,idx)).forEach(p=>out.addPage(p));
          download(new Blob([await out.save()],{type:'application/pdf'}),'split.pdf');
          $('#out',el).textContent=`Extracted pages ${from}–${Math.min(to,total)} of ${total} ✓`;}
        else{doc.setTitle('');doc.setAuthor('');doc.setCreator('CampusJugaad');
          const bytes=await doc.save({useObjectStreams:true});
          download(new Blob([bytes],{type:'application/pdf'}),'optimized.pdf');
          $('#out',el).textContent=`${total} pages. ${(files[0].size/1024).toFixed(0)} KB → ${(bytes.length/1024).toFixed(0)} KB. Note: true PDF compression needs re-encoding images; this re-saves with object streams and strips metadata.`;}}
    }catch(e){$('#out',el).textContent='Error: '+e.message}
  };
}
function calc(el,fields,fn,btn='Calculate'){
  el.innerHTML=`<div class="row">${fields}</div><button class="btn" id="go">${btn}</button><div class="out" id="out"></div>`;
  const run=()=>{try{$('#out',el).innerHTML=fn(el)}catch(e){$('#out',el).textContent=e.message}};
  $('#go',el).onclick=run;el.addEventListener('input',run);run();
}
function textTool(el,fn,ph='Paste or type here…',extra=''){
  el.innerHTML=`${extra}<textarea id="t" placeholder="${ph}"></textarea><div class="row"><button class="btn" id="go">Go</button></div><div class="out" id="out"></div>`;
  const run=()=>{try{$('#out',el).innerHTML=fn($('#t',el).value,el)}catch(e){$('#out',el).textContent='Error: '+e.message}};
  $('#go',el).onclick=run;$('#t',el).addEventListener('input',run);
}

const TOOLS=[
{id:'photo-resizer',name:'Exam Photo Resizer',cat:'Student life',icon:'id-card',desc:'Resize your photo to exact exam-form specs — dimensions AND max KB (SSC, UPSC, NEET, college portals).',render:el=>imageTool(el,{name:'photo',defaultW:413,defaultH:531,defaultKB:50,presets:[['SSC / UPSC style — 413×531, ≤50 KB',413,531,50],['NEET / JEE — 200×230, 10–200 KB',200,230,100],['Passport 2×2in — 600×600, ≤100 KB',600,600,100],['College portal — 150×200, ≤20 KB',150,200,20],['Strict 20 KB — 300×400',300,400,20]]})},
{id:'signature-resizer',name:'Signature Resizer',cat:'Student life',icon:'pen-line',desc:'Shrink your signature scan to form specs (usually ≤20 KB) on a clean white background.',render:el=>imageTool(el,{name:'signature',defaultW:400,defaultH:200,defaultKB:20,presets:[['Standard — 400×200, ≤20 KB',400,200,20],['SSC — 300×150, 10–20 KB',300,150,20],['Tiny — 200×100, ≤10 KB',200,100,10]]})},
{id:'bunk',name:'Attendance Bunk Calculator',cat:'Student life',icon:'calendar-check',desc:'How many lectures can you safely bunk and still stay above 75%?',render:el=>calc(el,field('att','Lectures attended',60)+field('tot','Total lectures held',80)+field('req','Required %',75),el=>{
  const a=num('att',el),t=num('tot',el),r=num('req',el)/100;if(!t)throw Error('Enter totals');
  const cur=a/t*100;const canBunk=Math.max(0,Math.floor(a/r-t));
  const need=a/r>=t?0:Math.ceil((r*t-a)/(1-r));
  return `Current attendance: <span class="big">${cur.toFixed(1)}%</span>\n`+(need?`${icon('alert','inline-ic')} Below ${num('req',el)}%. Attend the next <b>${need}</b> lectures in a row to recover.`:`${icon('check','inline-ic')} You can bunk <b>${canBunk}</b> more lecture${canBunk===1?'':'s'} and stay ≥ ${num('req',el)}%.`)})},
{id:'cgpa',name:'CGPA / SGPA Calculator',cat:'Student life',icon:'grad-cap',desc:'Credit-weighted GPA. One subject per line: credits,grade-point (e.g. 4,9).',render:el=>textTool(el,v=>{
  let c=0,s=0;v.split('\n').forEach(l=>{const[a,b]=l.split(/[,\s]+/).map(Number);if(a&&b){c+=a;s+=a*b}});
  if(!c)throw Error('Add lines like: 4,9');
  const g=s/c;return `SGPA/CGPA: <span class="big">${g.toFixed(2)}</span>  (${c} credits)\nApprox percentage (×9.5): <b>${(g*9.5).toFixed(1)}%</b>`},'4,9\n3,8\n4,10\n2,9')},
{id:'percentage',name:'Percentage & CGPA Converter',cat:'Student life',icon:'percent',desc:'Marks ↔ percentage ↔ CGPA (×9.5) ↔ GPA (4.0 scale).',render:el=>calc(el,field('got','Marks obtained',425)+field('max','Out of',500),el=>{
  const p=num('got',el)/num('max',el)*100;
  return `Percentage: <span class="big">${p.toFixed(2)}%</span>\nCGPA (÷9.5): <b>${(p/9.5).toFixed(2)}</b> · GPA 4.0: <b>${Math.min(4,p/25).toFixed(2)}</b>`})},
{id:'marks-needed',name:'Marks Needed Calculator',cat:'Student life',icon:'target',desc:'What do you need in the final to hit your target overall?',render:el=>calc(el,field('cur','Current score %',68)+field('weight','Final exam weight %',60)+field('target','Target overall %',80),el=>{
  const w=num('weight',el)/100,need=(num('target',el)-num('cur',el)*(1-w))/w;
  return need>100?`You'd need <b>${need.toFixed(1)}%</b> — not possible. Max achievable: <b>${(num('cur',el)*(1-w)+100*w).toFixed(1)}%</b>`
    :need<=0?`${icon('check','inline-ic')} Already secured! Even 0 in the final keeps you at ${(num('cur',el)*(1-w)).toFixed(1)}%.`
    :`Score at least <span class="big">${need.toFixed(1)}%</span> in the final.`})},
{id:'citation',name:'Citation Generator',cat:'Student life',icon:'book-open',desc:'APA & MLA citations for assignments and reports.',render:el=>{
  el.innerHTML=`<div class="row">${field('author','Author (Last, First)','Sharma, Priya','text')}${field('year','Year',2025)}${field('title','Title','Attention is all you need','text')}${field('source','Journal / Publisher / Site','NeurIPS','text')}${field('url','URL (optional)','','text')}</div><button class="btn" id="go">Generate</button><div class="out" id="out"></div>`;
  $('#go',el).onclick=()=>{const a=$('#author',el).value,y=$('#year',el).value,t=$('#title',el).value,s=$('#source',el).value,u=$('#url',el).value;
    const apa=`${a} (${y}). ${t}. ${s}.${u?' '+u:''}`;
    const mla=`${a}. "${t}." ${s}, ${y}.${u?' '+u+'.':''}`;
    $('#out',el).innerHTML=`<b>APA:</b> ${esc(apa)}\n<b>MLA:</b> ${esc(mla)}`};}},
{id:'ats',name:'Resume Keyword Checker',cat:'Student life',icon:'file-text',desc:'Paste your resume + a job description. See which keywords you are missing. Runs locally — your resume is never uploaded.',render:el=>{
  el.innerHTML=`<label>Your resume text</label><textarea id="r"></textarea><label style="margin-top:12px">Job description</label><textarea id="j"></textarea><div class="row"><button class="btn" id="go">Check match</button></div><div class="out" id="out"></div>`;
  $('#go',el).onclick=()=>{const stop=new Set('the and for with you will are our this that from have has your work team years experience using use used ability strong good skills including etc who what when where which their they them then than into over per all any can'.split(' '));
    const words=s=>[...new Set(s.toLowerCase().match(/[a-z][a-z+#.]{2,}/g)||[])].filter(w=>!stop.has(w));
    const jd=words($('#j',el).value),res=new Set(words($('#r',el).value));
    const hit=jd.filter(w=>res.has(w)),miss=jd.filter(w=>!res.has(w));
    $('#out',el).innerHTML=jd.length?`Match: <span class="big">${Math.round(hit.length/jd.length*100)}%</span> (${hit.length}/${jd.length} keywords)\n\nPresent: ${esc(hit.join(', ')||'—')}\n\nMissing (add only if true!): ${esc(miss.join(', ')||'—')}`:'Paste a job description first.'};}},
{id:'timetable',name:'Timetable Maker',cat:'Student life',icon:'calendar-days',desc:'Fill the grid, then print or save as PDF from your browser.',render:el=>{
  const days=['Mon','Tue','Wed','Thu','Fri','Sat'],slots=['9–10','10–11','11–12','12–1','2–3','3–4'];
  el.innerHTML=`<div style="overflow:auto"><table><tr><th>Time</th>${days.map(d=>`<th>${d}</th>`).join('')}</tr>
  ${slots.map(s=>`<tr><th>${s}</th>${days.map(()=>'<td><input placeholder="—"></td>').join('')}</tr>`).join('')}</table></div>
  <div class="row"><button class="btn" onclick="window.print()">Print / Save PDF</button></div>`}},
{id:'pomodoro',name:'Pomodoro Timer',cat:'Student life',icon:'timer',desc:'25 minutes focus, 5 minutes break. With a beep.',render:el=>timerTool(el,[['Focus 25m',25*60],['Break 5m',5*60],['Long break 15m',15*60],['Deep 50m',50*60]])},
{id:'stopwatch',name:'Stopwatch & Timer',cat:'Student life',icon:'stopwatch',desc:'Simple stopwatch with laps, plus countdown presets.',render:el=>timerTool(el,[['1 min',60],['5 min',300],['10 min',600]],true)},

{id:'pdf-merge',name:'Merge PDF',cat:'PDF & files',icon:'files',desc:'Combine PDFs into one — assignments, certificates, ID proofs.',render:el=>pdfTool(el,'merge')},
{id:'pdf-split',name:'Split PDF',cat:'PDF & files',icon:'scissors',desc:'Extract a page range into a new PDF.',render:el=>pdfTool(el,'split')},
{id:'pdf-optimize',name:'PDF Optimizer',cat:'PDF & files',icon:'zap',desc:'Re-save a PDF with object streams and strip metadata to shrink it for portals.',render:el=>pdfTool(el,'opt')},
{id:'img-to-pdf',name:'Images to PDF',cat:'PDF & files',icon:'image',desc:'Turn photos/scans of pages into one PDF for submission.',render:el=>{
  el.innerHTML=`<div class="filepick"><input type="file" id="f" accept="image/*" multiple><p>Pick images in page order.</p></div><div class="row"><button class="btn" id="go">Make PDF</button></div><div class="out" id="out"></div>`;
  $('#go',el).onclick=async()=>{const files=[...$('#f',el).files];if(!files.length)return $('#out',el).textContent='Pick images first.';
    const doc=await PDFLib.PDFDocument.create();
    for(const f of files){const img=await loadImage(f);const c=document.createElement('canvas');
      const scale=Math.min(1,1600/img.width);c.width=img.width*scale;c.height=img.height*scale;
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      const jpg=await doc.embedJpg(await (await canvasBlob(c,'image/jpeg',.85)).arrayBuffer());
      const page=doc.addPage([595,842]);const s=Math.min(555/jpg.width,802/jpg.height);
      page.drawImage(jpg,{x:(595-jpg.width*s)/2,y:(842-jpg.height*s)/2,width:jpg.width*s,height:jpg.height*s});}
    download(new Blob([await doc.save()],{type:'application/pdf'}),'campusjugaad.pdf');
    $('#out',el).textContent=`Made a ${files.length}-page PDF ✓`};}},
{id:'img-compress',name:'Compress Image to KB',cat:'PDF & files',icon:'shrink',desc:'Shrink any image to a target size in KB.',render:el=>simpleImage(el,'compress')},
{id:'img-convert',name:'Image Converter',cat:'PDF & files',icon:'refresh',desc:'PNG ↔ JPG ↔ WebP, locally.',render:el=>simpleImage(el,'convert')},
{id:'img-resize',name:'Image Resizer',cat:'PDF & files',icon:'crop',desc:'Resize to exact pixel dimensions.',render:el=>simpleImage(el,'resize')},

{id:'qr',name:'QR Code Generator',cat:'Everyday',icon:'qr',desc:'QR for links, UPI IDs, Wi-Fi, anything. Download as PNG.',render:el=>{
  el.innerHTML=`<div class="row"><div style="flex:1"><label>Text / URL / UPI ID</label><input id="t" type="text" style="width:100%" placeholder="https://… or name@upi"></div><button class="btn" id="go">Generate</button><button class="btn teal" id="dl">Download PNG</button></div><div id="qr" style="margin-top:18px"></div>`;
  const gen=()=>{$('#qr',el).innerHTML='';new QRCode($('#qr',el),{text:$('#t',el).value||'CampusJugaad',width:256,height:256,correctLevel:QRCode.CorrectLevel.M})};
  $('#go',el).onclick=gen;$('#t',el).addEventListener('input',gen);gen();
  $('#dl',el).onclick=()=>{const img=$('#qr img',el),cv=$('#qr canvas',el);
    if(cv)cv.toBlob(b=>download(b,'qr.png'));else if(img)fetch(img.src).then(r=>r.blob()).then(b=>download(b,'qr.png'))};}},
{id:'password',name:'Password Generator',cat:'Everyday',icon:'key',desc:'Strong passwords from your browser’s crypto RNG. Never sent anywhere.',render:el=>calc(el,field('len','Length',16),el=>{
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*';
  const buf=new Uint32Array(Math.min(128,Math.max(6,num('len',el)||16)));crypto.getRandomValues(buf);
  const pw=[...buf].map(n=>chars[n%chars.length]).join('');
  return `<span class="big" style="word-break:break-all">${esc(pw)}</span>\n${copyBtn(pw)}`},'Generate new')},
{id:'emi',name:'EMI Calculator',cat:'Everyday',icon:'landmark',desc:'Loan EMI, total interest, total payable.',render:el=>calc(el,field('p','Loan amount ₹',500000)+field('r','Interest % / year',10)+field('y','Years',5),el=>{
  const P=num('p',el),r=num('r',el)/1200,n=num('y',el)*12,emi=P*r/(1-Math.pow(1+r,-n));
  return `Monthly EMI: <span class="big">₹${Math.round(emi).toLocaleString('en-IN')}</span>\nTotal interest: ₹${Math.round(emi*n-P).toLocaleString('en-IN')} · Total payable: ₹${Math.round(emi*n).toLocaleString('en-IN')}`})},
{id:'sip',name:'SIP Calculator',cat:'Everyday',icon:'trending-up',desc:'What monthly investing could grow to. (Illustration, not advice.)',render:el=>calc(el,field('m','Monthly ₹',5000)+field('r','Expected return % / year',12)+field('y','Years',10),el=>{
  const m=num('m',el),r=num('r',el)/1200,n=num('y',el)*12,fv=m*((Math.pow(1+r,n)-1)/r)*(1+r);
  return `Future value: <span class="big">₹${Math.round(fv).toLocaleString('en-IN')}</span>\nYou invest ₹${(m*n).toLocaleString('en-IN')} · growth ₹${Math.round(fv-m*n).toLocaleString('en-IN')}`})},
{id:'units',name:'Unit Converter',cat:'Everyday',icon:'ruler',desc:'Length, weight, temperature, data, speed.',render:el=>{
  const U={Length:{m:1,km:1000,cm:.01,mm:.001,ft:.3048,in:.0254,mi:1609.34},Weight:{kg:1,g:.001,lb:.4536,tonne:1000},Data:{MB:1,KB:.001,GB:1000,TB:1e6,bytes:1e-6},Speed:{'km/h':1,'m/s':3.6,mph:1.609}};
  el.innerHTML=`<div class="row">${field('v','Value',1)}<div><label>Category</label><select id="cat">${Object.keys(U).concat('Temperature').map(c=>`<option>${c}</option>`).join('')}</select></div>
  <div><label>From</label><select id="from"></select></div><div><label>To</label><select id="to"></select></div></div><div class="out" id="out"></div>`;
  const fill=()=>{const c=$('#cat',el).value,opts=c==='Temperature'?['°C','°F','K']:Object.keys(U[c]);
    $('#from',el).innerHTML=opts.map(o=>`<option>${o}</option>`).join('');
    $('#to',el).innerHTML=opts.map((o,i)=>`<option ${i===1?'selected':''}>${o}</option>`).join('');run()};
  const run=()=>{const c=$('#cat',el).value,v=num('v',el),f=$('#from',el).value,t=$('#to',el).value;let r;
    if(c==='Temperature'){const cels=f==='°C'?v:f==='°F'?(v-32)*5/9:v-273.15;r=t==='°C'?cels:t==='°F'?cels*9/5+32:cels+273.15}
    else r=v*U[c][f]/U[c][t];
    $('#out',el).innerHTML=`${v} ${f} = <span class="big">${(+r.toPrecision(8)).toLocaleString('en-IN')}</span> ${t}`};
  $('#cat',el).onchange=fill;el.addEventListener('input',run);fill();}},
{id:'color',name:'Color Picker & Converter',cat:'Everyday',icon:'palette',desc:'HEX ↔ RGB ↔ HSL with a live swatch.',render:el=>{
  el.innerHTML=`<div class="row"><div><label>Pick</label><input type="color" id="c" value="#F2A007" style="width:90px;height:48px;padding:4px"></div></div><div class="out" id="out"></div>`;
  const run=()=>{const hex=$('#c',el).value,r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
    const mx=Math.max(r,g,b)/255,mn=Math.min(r,g,b)/255,l=(mx+mn)/2;let h=0,s=0;
    if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);
      h=mx===r/255?(g-b)/255/d+(g<b?6:0):mx===g/255?(b-r)/255/d+2:(r-g)/255/d+4;h*=60}
    $('#out',el).innerHTML=`<div style="height:70px;border-radius:10px;border:2px solid var(--line);background:${hex}"></div>\nHEX ${hex.toUpperCase()} ${copyBtn(hex.toUpperCase())}\nRGB rgb(${r}, ${g}, ${b})\nHSL hsl(${Math.round(h)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`};
  $('#c',el).addEventListener('input',run);run();}},
{id:'lorem',name:'Lorem Ipsum Generator',cat:'Everyday',icon:'align-left',desc:'Placeholder text for mockups and assignments.',render:el=>calc(el,field('n','Paragraphs',3),el=>{
  const w='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat'.split(' ');
  const para=()=>Array.from({length:5},()=>{const s=Array.from({length:8+Math.floor(Math.random()*8)},()=>w[Math.floor(Math.random()*w.length)]).join(' ');return s[0].toUpperCase()+s.slice(1)+'.'}).join(' ');
  const txt=Array.from({length:Math.min(20,Math.max(1,num('n',el)))},para).join('\n\n');
  return esc(txt)+'\n'+copyBtn(txt)},'Generate')},

{id:'json',name:'JSON Formatter & Validator',cat:'Developer',icon:'braces',desc:'Pretty-print, minify and validate JSON.',render:el=>textTool(el,v=>{
  const o=JSON.parse(v);const pretty=JSON.stringify(o,null,2);
  return `${icon('check','inline-ic')} Valid JSON\n\n${esc(pretty)}\n${copyBtn(pretty)}`},'{"paste":"json here"}')},
{id:'csv-json',name:'CSV → JSON',cat:'Developer',icon:'table',desc:'Convert CSV (first row = headers) to JSON.',render:el=>textTool(el,v=>{
  const lines=v.trim().split('\n');const head=lines[0].split(',').map(s=>s.trim());
  const rows=lines.slice(1).map(l=>{const cells=l.split(',');return Object.fromEntries(head.map((h,i)=>[h,(cells[i]||'').trim()]))});
  const out=JSON.stringify(rows,null,2);return esc(out)+'\n'+copyBtn(out)},'name,marks\nAsha,92\nRahul,85')},
{id:'json-csv',name:'JSON → CSV',cat:'Developer',icon:'file-spreadsheet',desc:'Convert a JSON array of objects to CSV.',render:el=>textTool(el,v=>{
  const arr=JSON.parse(v);if(!Array.isArray(arr)||!arr.length)throw Error('Need a non-empty JSON array');
  const head=[...new Set(arr.flatMap(o=>Object.keys(o)))];
  const csv=[head.join(','),...arr.map(o=>head.map(h=>JSON.stringify(o[h]??'')).join(','))].join('\n');
  return esc(csv)+'\n'+copyBtn(csv)},'[{"name":"Asha","marks":92}]')},
{id:'base64',name:'Base64 Encode / Decode',cat:'Developer',icon:'binary',desc:'UTF-8 safe base64 both ways.',render:el=>textTool(el,v=>{
  let dec='';try{dec=new TextDecoder().decode(Uint8Array.from(atob(v.trim()),c=>c.charCodeAt(0)))}catch(e){dec='(not valid base64)'}
  const enc=btoa(String.fromCharCode(...new TextEncoder().encode(v)));
  return `<b>Encoded:</b> ${esc(enc)} ${copyBtn(enc)}\n\n<b>Decoded:</b> ${esc(dec)}`})},
{id:'url-codec',name:'URL Encode / Decode',cat:'Developer',icon:'link',desc:'Percent-encoding both ways.',render:el=>textTool(el,v=>{
  let dec='';try{dec=decodeURIComponent(v)}catch(e){dec='(invalid encoding)'}
  return `<b>Encoded:</b> ${esc(encodeURIComponent(v))}\n\n<b>Decoded:</b> ${esc(dec)}`})},
{id:'uuid',name:'UUID Generator',cat:'Developer',icon:'fingerprint',desc:'Random UUID v4s.',render:el=>calc(el,field('n','How many',5),el=>{
  const list=Array.from({length:Math.min(100,Math.max(1,num('n',el)))},()=>crypto.randomUUID()).join('\n');
  return esc(list)+'\n'+copyBtn(list)},'Generate')},
{id:'timestamp',name:'Timestamp Converter',cat:'Developer',icon:'clock',desc:'Unix epoch ↔ human date, both directions.',render:el=>{
  el.innerHTML=`<div class="row">${field('ts','Unix timestamp (s or ms)',Math.floor(Date.now()/1000))}<div><label>Or pick a date</label><input type="datetime-local" id="dt"></div></div><div class="out" id="out"></div>`;
  const run=()=>{let v=num('ts',el);if(v<1e12)v*=1000;const d=new Date(v);
    $('#out',el).innerHTML=`<b>${esc(d.toString())}</b>\nISO: ${d.toISOString()}\nRelative: ${relTime(d)}`};
  el.addEventListener('input',e=>{if(e.target.id==='dt'&&e.target.value)$('#ts',el).value=Math.floor(new Date(e.target.value).getTime()/1000);run()});run();}},
{id:'markdown',name:'Markdown Preview',cat:'Developer',icon:'file-code',desc:'Write markdown, see it rendered. Great for READMEs.',render:el=>{
  el.innerHTML=`<textarea id="t"># Hello\n\nWrite **markdown** here.\n\n- point one\n- point two</textarea><div class="out" id="out" style="font-family:Inter"></div>`;
  const run=()=>{$('#out',el).innerHTML=window.marked?marked.parse($('#t',el).value):esc($('#t',el).value)};
  $('#t',el).addEventListener('input',run);run();}},
{id:'diff',name:'Text Diff Checker',cat:'Developer',icon:'git-compare',desc:'Line-by-line comparison of two texts.',render:el=>{
  el.innerHTML=`<label>Original</label><textarea id="a"></textarea><label style="margin-top:12px">Changed</label><textarea id="b"></textarea><div class="row"><button class="btn" id="go">Compare</button></div><div class="out" id="out"></div>`;
  $('#go',el).onclick=()=>{const A=$('#a',el).value.split('\n'),B=$('#b',el).value.split('\n'),setB=new Set(B),setA=new Set(A);
    const lines=[...A.filter(l=>!setB.has(l)).map(l=>`<span style="color:#c0392b">− ${esc(l)}</span>`),
                 ...B.filter(l=>!setA.has(l)).map(l=>`<span style="color:#0E7C6B">+ ${esc(l)}</span>`)];
    $('#out',el).innerHTML=lines.length?lines.join('\n'):`${icon('check','inline-ic')} Identical (line-wise).`};}},

{id:'word-count',name:'Word & Character Counter',cat:'Text',icon:'hash',desc:'Words, characters, sentences, reading time — for essays with limits.',render:el=>textTool(el,v=>{
  const words=(v.trim().match(/\S+/g)||[]).length;
  return `Words: <span class="big">${words}</span>\nCharacters: ${v.length} (no spaces: ${v.replace(/\s/g,'').length})\nSentences: ${(v.match(/[.!?]+/g)||[]).length} · Paragraphs: ${v.trim()?v.trim().split(/\n\s*\n/).length:0}\nReading time: ~${Math.max(1,Math.round(words/200))} min`})},
{id:'case',name:'Case Converter',cat:'Text',icon:'case',desc:'UPPER, lower, Title, camelCase, snake_case, kebab-case.',render:el=>textTool(el,v=>{
  const words=v.toLowerCase().match(/[a-z0-9]+/g)||[];
  const forms={UPPERCASE:v.toUpperCase(),lowercase:v.toLowerCase(),
    'Title Case':v.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase()),
    camelCase:words.map((w,i)=>i?w[0].toUpperCase()+w.slice(1):w).join(''),
    PascalCase:words.map(w=>w[0].toUpperCase()+w.slice(1)).join(''),
    snake_case:words.join('_'),'kebab-case':words.join('-')};
  return Object.entries(forms).map(([k,val])=>`<b>${k}:</b> ${esc(val)} ${copyBtn(val)}`).join('\n')})},
];
function relTime(d){const s=(Date.now()-d)/1000,a=Math.abs(s);
  const u=a<60?'seconds':a<3600?'minutes':a<86400?'hours':a<2592000?'days':'months';
  const n=Math.round(a/({seconds:1,minutes:60,hours:3600,days:86400,months:2592000}[u]));
  return s>=0?`${n} ${u} ago`:`in ${n} ${u}`}
function timerTool(el,presets,stopwatch=false){
  el.innerHTML=`<div class="timer-face" id="face">00:00</div>
  <div class="row" style="justify-content:center">${presets.map(p=>`<button class="btn ghost" data-s="${p[1]}">${p[0]}</button>`).join('')}
  ${stopwatch?'<button class="btn ghost" id="sw">Stopwatch</button><button class="btn ghost" id="lap">Lap</button>':''}
  <button class="btn" id="toggle">Start</button><button class="btn ghost" id="reset">Reset</button></div>
  <div class="out" id="laps"></div>`;
  let remain=presets[0][1],total=remain,running=false,iv=null,mode='down',elapsed=0,laps=[];
  const fmt=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  const show=()=>{$('#face',el).textContent=fmt(mode==='down'?remain:elapsed)};
  const beep=()=>{try{const ctx=new AudioContext(),o=ctx.createOscillator();o.frequency.value=880;o.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.6)}catch(e){}};
  const stop=()=>{running=false;clearInterval(iv);$('#toggle',el).textContent='Start'};
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{stop();mode='down';remain=total=+b.dataset.s;show()});
  if(stopwatch){$('#sw',el).onclick=()=>{stop();mode='up';elapsed=0;laps=[];$('#laps',el).textContent='';show()};
    $('#lap',el).onclick=()=>{laps.push(fmt(elapsed));$('#laps',el).textContent=laps.map((l,i)=>`Lap ${i+1}: ${l}`).join('\n')};}
  $('#toggle',el).onclick=()=>{if(running)return stop();running=true;$('#toggle',el).textContent='Pause';
    iv=setInterval(()=>{if(mode==='down'){remain--;if(remain<=0){remain=0;stop();beep();$('#face',el).textContent='Done!';return}}
      else elapsed++;show()},1000)};
  $('#reset',el).onclick=()=>{stop();remain=total;elapsed=0;show()};show();
}

/* ---------- shell: routing, search, palette, theme, drop ---------- */
const CATS=['All',...new Set(TOOLS.map(t=>t.cat))];
let activeCat='All',query='';
function cardHTML(t){return `<a class="card" href="#/tool/${t.id}"><div class="ic">${icon(t.icon)}</div><h3>${t.name}</h3><p>${t.desc}</p><span class="tag">${t.cat}</span></a>`}
function renderGrid(){
  const q=query.toLowerCase();
  const list=TOOLS.filter(t=>(activeCat==='All'||t.cat===activeCat)&&(!q||(t.name+' '+t.desc+' '+t.cat).toLowerCase().includes(q)));
  if(q||activeCat!=='All'){$('#toolGrid').innerHTML=list.length?`<div class="grid">${list.map(cardHTML).join('')}</div>`:'<p style="text-align:center;color:var(--muted)">No tool matches — try “pdf”, “photo”, “bunk”.</p>';return}
  $('#toolGrid').innerHTML=CATS.slice(1).map(c=>`<h2 class="cat-title">${icon(CAT_ICONS[c]||'wrench','cat-ic')}${c}</h2><div class="grid">${TOOLS.filter(t=>t.cat===c).map(cardHTML).join('')}</div>`).join('');
}
function renderCats(){$('#cats').innerHTML=CATS.map(c=>`<button class="${c===activeCat?'active':''}" data-c="${c}">${icon(c==='All'?'wrench':(CAT_ICONS[c]||'wrench'),'chip-ic')}${c}</button>`).join('');
  document.querySelectorAll('#cats button').forEach(b=>b.onclick=()=>{activeCat=b.dataset.c;renderCats();renderGrid()})}
function route(){
  const m=location.hash.match(/^#\/tool\/([\w-]+)/);
  const tool=m&&TOOLS.find(t=>t.id===m[1]);
  $('#home').hidden=!!tool;$('#toolView').hidden=!tool;
  if(tool){$('#toolTitle').innerHTML=`<span class="title-ic">${icon(tool.icon)}</span>${tool.name}`;$('#toolDesc').textContent=tool.desc;
    $('#toolBody').innerHTML='';tool.render($('#toolBody'));document.title=tool.name+' — CampusJugaad';window.scrollTo(0,0)}
  else document.title='CampusJugaad — every jugaad a student needs, free';
}
window.addEventListener('hashchange',route);
$('#backBtn').onclick=()=>{location.hash='#/'};
$('#heroSearch').addEventListener('input',e=>{query=e.target.value;renderGrid()});
$('#toolCount').textContent=TOOLS.length;$('#statTools').textContent=TOOLS.length;
renderCats();renderGrid();route();
/* theme */
const savedTheme=localStorage.getItem('cj-theme');
if(savedTheme)document.documentElement.dataset.theme=savedTheme;
$('#themeBtn').onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=next;localStorage.setItem('cj-theme',next)};
/* Ctrl+K palette */
const palette=$('#palette'),pInput=$('#paletteInput');
function openPalette(){palette.hidden=false;pInput.value='';renderPalette('');pInput.focus()}
function closePalette(){palette.hidden=true}
function renderPalette(q){const list=TOOLS.filter(t=>(t.name+' '+t.desc).toLowerCase().includes(q.toLowerCase())).slice(0,9);
  $('#paletteResults').innerHTML=list.map(t=>`<a href="#/tool/${t.id}">${icon(t.icon,'pal-ic')}<span>${t.name}</span><span style="color:var(--muted);font-weight:400">· ${t.cat}</span></a>`).join('')||'<a>No matches</a>';
  document.querySelectorAll('#paletteResults a').forEach(a=>a.onclick=closePalette)}
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();palette.hidden?openPalette():closePalette()}
  if(e.key==='Escape')closePalette();
  if(e.key==='Enter'&&!palette.hidden){const first=$('#paletteResults a');if(first){location.hash=first.getAttribute('href');closePalette()}}});
$('#searchBtn').onclick=openPalette;
const bottomSearch=$('#bottomSearch');if(bottomSearch)bottomSearch.onclick=openPalette;
pInput.addEventListener('input',()=>renderPalette(pInput.value));
palette.addEventListener('click',e=>{if(e.target===palette)closePalette()});
/* drop-file suggestions */
const dz=$('#dropZone');
['dragover','dragenter'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.add('over')}));
['dragleave','drop'].forEach(ev=>dz.addEventListener(ev,e=>{e.preventDefault();dz.classList.remove('over')}));
function suggestForFile(f){
  if(!f)return;
  let ids=[];
  if(f.type==='application/pdf')ids=['pdf-merge','pdf-split','pdf-optimize'];
  else if(f.type.startsWith('image/'))ids=['photo-resizer','img-compress','img-to-pdf','img-convert'];
  else if(f.name.endsWith('.csv'))ids=['csv-json'];
  else if(f.name.endsWith('.json'))ids=['json','json-csv'];
  else ids=['word-count','case'];
  $('#dropSuggest').innerHTML=`<div style="margin-top:10px"><b>${esc(f.name)}</b> (${(f.size/1024).toFixed(0)} KB) — try:</div>`+
    ids.map(id=>{const t=TOOLS.find(x=>x.id===id);return `<a href="#/tool/${id}">${icon(t.icon,'pal-ic')}<span>${t.name}</span></a>`}).join('');
}
dz.addEventListener('drop',e=>suggestForFile(e.dataTransfer.files[0]));
/* tap-to-upload on touch devices */
const dropInput=$('#dropInput');
dz.addEventListener('click',e=>{if(e.target.closest('a')||e.target===dropInput)return;dropInput.click()});
dz.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dropInput.click()}});
dropInput.addEventListener('change',()=>suggestForFile(dropInput.files[0]));

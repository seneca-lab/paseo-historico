'use strict';
const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const external=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
const files=a=>'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(a.file.replace(/ /g,'_'));
const paths={
 inicio:'M3 10 12 3l9 7v11h-6v-8H9v8H3Z',
 ruta:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',
 selfie:'M2 7h5l2-3h6l2 3h5v14H2ZM16 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0M18 10h1',
 guion:'M2 3h20v14H2ZM12 17v4m-5 1 5-3 5 3M7 12l4-4 3 3 3-3',
 next:'M4 12h16m-7-7 7 7-7 7', pin:'M19 10q0 4-7 12Q5 14 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 down:'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',check:'M4 13l5 5L20 6'
};
const icon=k=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const links={inicio:'Inicio',ruta:'Recorrido',selfie:'Selfie',guion:'Guion'};
const N=STOPS.length,key='paseo-historico-valladolid.v5',blank=()=>({answers:{},done:{},current:0,visited:false});
let state=blank(),timer,available=true;
try{
 const previous=JSON.parse(localStorage.getItem(key));
 if(previous?.answers&&previous.done&&Number.isInteger(previous.current)&&STOPS[previous.current])state=cleanState(previous);
}catch{available=false}
function save(){
 try{localStorage.setItem(key,JSON.stringify(state));available=true}catch{available=false}
 $('status').textContent=available?'Cuaderno guardado en este navegador.':'El navegador no guarda los datos. Descargad el cuaderno antes de cerrar.';
 $('warning').hidden=available;
}
function toast(t){clearTimeout(timer);$('toast').hidden=false;$('toast').textContent=t;timer=setTimeout(()=>$('toast').hidden=true,4100)}
const count=()=>STOPS.filter((s,i)=>state.done[i]).length;
const note=i=>state.answers[i]?.photo||'';
const stop=i=>'#mision-'+(i+1);
const num=i=>String(i+1).padStart(2,'0');
const map=i=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(STOPS[i].where);
function route(a,b){
 const qs=new URLSearchParams({api:'1',travelmode:'walking',origin:STOPS[a].where,destination:STOPS[b].where});
 if(b>a+1)qs.set('waypoints',STOPS.slice(a+1,b).map(s=>s.where).join('|'));
 return 'https://www.google.com/maps/dir/?'+qs;
}
const button=(href,label,style='',sign='')=>`<a class="btn ${style}" href="${esc(href)}" ${href.startsWith('https:')?'target="_blank" rel="noopener noreferrer"':''}>${esc(label)}${sign?icon(sign):''}</a>`;
function progress(){
 $('counter').textContent=count()+' / '+N;$('progress').value=count();
 document.querySelectorAll('.steps a').forEach((a,i)=>{a.classList.toggle('done',!!state.done[i]);a.setAttribute('aria-label',(i+1)+'. '+STOPS[i].title+(state.done[i]?', realizada':''));a.textContent=(state.done[i]?'✓':'')+(i+1)});
}
function picture(i,cover=false){
 const a=STOPS[i].archive;
 return `<figure class="${cover?'postcard':'archive card'}"><img data-archive="${i}" src="${esc(a.src)}" alt="${esc(a.caption)}">
 <div class="missing" hidden>${icon('ruta')}<p>${esc(STOPS[i].title)} · No se ha cargado la foto. Consultad la fuente cuando tengáis conexión.</p></div>
 <figcaption>${cover?'Plaza Mayor · Valladolid ·':esc(a.caption)+'<br>'}
 ${external(files(a),a.author)} · ${external(a.licenseUrl,a.license)}
 ${!cover&&a.more?'<br>'+external(a.more.url,a.more.title):''}</figcaption></figure>`;
}
function list(){
 return '<div class="list">'+STOPS.map((s,i)=>`<a class="stop ${state.done[i]?'done':''}" href="${stop(i)}"><span class="num">${state.done[i]?icon('check'):num(i)}</span><span>${state.done[i]?'<small>Realizada · '+num(i)+'</small>':''}<b>${esc(s.title)}</b><small>${esc(s.clue)}</small></span>${icon('next')}</a>`).join('')+'</div>';
}
function home(){
 const started=Object.keys(state.answers).length||count()||state.current>0;
 return `<section class="hero"><div><span class="label">Historia · 4.º ESO</span>
 <h1>Valladolid<br><em>en el tiempo</em></h1>
 <p class="lead">De la Plaza Mayor a la estación de tren. En cada parada, comparad una imagen de archivo con la ciudad que tenéis delante.</p>
 <p class="lead"><b>8 paradas · 8 fotos propias · 1 presentación en grupo para Classroom</b></p>
 <div class="actions">${button('#ruta','Ver recorrido','light','ruta')}${started?button(count()===N?'#guion':stop(state.current),count()===N?'Ver guion':'Continuar','outline','next'):''}</div></div>
 ${picture(0,true)}</section>
 <div class="plan"><section>
 <span class="label">${icon('guion')} Trabajo en grupo</span><h2>¿Qué tenéis que entregar?</h2>
 <p>Subid a <b>Classroom</b> una presentación de <b>9 diapositivas</b>. En la portada poned el título, los nombres de los integrantes y el curso.</p>
 <p>En las otras ocho, incluid el nombre de la parada y <b>una foto propia por misión</b>. Guardad las fotos en la galería del móvil, en orden.</p>
 <p>Debajo de cada foto, explicad en <b>dos o tres frases</b> qué detalle se ve, con qué proceso histórico lo relacionáis y qué ha cambiado o se ha mantenido.</p>
 <a href="#guion" class="miniLink">Ver el guion de las diapositivas ${icon('next')}</a>
 </section><section><span class="label">${icon('selfie')} Durante el recorrido</span><h2>El selfie de control</h2>
 <p>Aproximadamente <b>cada media hora</b>, ${enabledForm?'envía un selfie al profesor.':'hazte un selfie para el profesor.'} Elige un fondo reconocible e indica en qué lugar estás.</p>
 <p>El selfie se envía por separado y queda fuera de las ocho fotos del trabajo.</p>
 ${button('#selfie',enabledForm?'Enviar selfie':'Preparar selfie','rust','selfie')}</section></div>
 <details><summary>Antes de salir</summary><div><ul><li>Usad un mismo móvil para anotar los pies de foto del grupo. Podéis guardar una copia del cuaderno desde «Guion».</li><li>Permaneced juntos, guardad el móvil al cruzar y avisad al profesor si hay algún problema.</li><li>Si un edificio está cerrado, observadlo desde fuera. Evitad que se reconozca a otras personas en las fotos.</li></ul></div></details>
 <section class="card space" id="offline" hidden><h3>Preparar la visita sin conexión</h3><p class="small">Hacedlo con wifi en este navegador. El formulario del selfie, los mapas y las fuentes externas necesitan internet.</p><div class="actions"><button class="btn outline" id="prepare">Guardar guía e imágenes</button></div><p role="status" id="cacheStatus" class="small space"></p></section>`;
}
function itinerary(){
 return `<span class="label">De la Plaza Mayor a la estación</span><h1>Recorrido y misiones</h1>
 <p class="intro">Tocad una parada para abrir su misión. Observad la imagen de archivo, comentad las preguntas y haced una foto que os sirva para explicar la historia del lugar.</p>
 ${list()}
 <details class="space"><summary>Cómo seguir la ruta en Google Maps</summary><div>En el móvil, abrid el recorrido en dos tramos. Ambos coinciden en la Casa Mantilla, en la Acera de Recoletos. También podéis ir de una parada a la siguiente desde cada misión.
 <div class="actions">${button(route(0,4),'1 a 5 · Plaza Mayor a Recoletos','','ruta')}${button(route(4,7),'5 a 8 · Recoletos a la estación','','ruta')}${button(route(0,7),'Ruta completa ↗','outline')}</div></div></details>`;
}
const formUrl=String(window.PASEO_HISTORIA_FORMULARIO||'').trim();
const enabledForm=/^https:\/\/script\.google\.com\/(?:a\/macros\/[\w.-]+|macros)\/s\/[a-zA-Z0-9_-]+\/exec$/.test(formUrl);
const places=STOPS.map((s,i)=>num(i)+' · '+s.title);
function selfie(){
 const current=state.visited?state.current:'';
 return `<span class="label">Historia · Seguimiento del paseo</span><h1>Selfie de control</h1>
 <p class="intro">Cada media hora, para en un lugar seguro y hazte una foto con un edificio, una placa o un monumento reconocible al fondo. Evita que aparezcan personas ajenas al grupo.</p>
 <div class="selflayout"><div><section class="card">
 <h2>¿Dónde estás ahora?</h2>
 <label for="place">Elige la parada de la foto</label>
 <select id="place"><option value="">Selecciona el lugar</option>${places.map((s,i)=>`<option value="${i}" ${i===current?'selected':''}>${esc(s)}</option>`).join('')}<option value="8">Entre dos paradas</option></select>
 <label id="otherPlace" hidden>Nombre de la calle o del lugar<input type="text" maxlength="70" id="street" placeholder="Calle o plaza"></label>
 <p class="notice">Comprueba el lugar antes de continuar. La guía sugiere la última misión abierta y no utiliza el GPS.</p>
 ${enabledForm?`<div class="actions"><button type="button" class="btn rust" id="launchForm">Abrir el formulario de Historia ↗</button></div><p class="small space">Indica quién aparece en la foto, comprueba la parada e introduce el código que te ha dado el profesor. Espera la confirmación del formulario antes de cerrar.</p>`:`<p class="note space"><b>Envío pendiente de activación.</b> Guarda la foto con el lugar y la hora. Entrégala solo por el canal privado que te indique el profesor.</p>`}
 <p id="placeMsg" role="status" class="small space"></p></section>
 <div class="actions">${button(state.visited?stop(state.current):'#ruta',state.visited?'Volver a la misión':'Ver recorrido','outline','ruta')}</div></div>
 <div><section class="card"><span class="label">${icon('selfie')} Copia en tu móvil</span><h2>${enabledForm?'¿Sin conexión?':'Guardar el selfie'}</h2>
 <p>Selecciona el lugar y haz la foto. La copia llevará el lugar que has indicado y la hora del móvil al preparar la imagen.</p>
 <div class="actions"><label class="btn capture" for="take">${icon('selfie')} Hacer selfie<input type="file" id="take" accept="image/*" capture="user"></label><label class="btn outline capture" for="choose">Elegir foto<input type="file" id="choose" accept="image/*"></label></div>
 <p id="photoMsg" role="status" class="small space"></p><div id="readyPhoto" hidden><img id="localPreview" alt="Vista previa del selfie con la parada y la hora"><div class="actions"><a class="btn" id="savePhoto" download>Guardar foto ${icon('down')}</a><button type="button" class="btn outline" id="discard">Quitar foto</button></div></div>
 <p class="notice space"><b>Guardar la foto no la envía.</b> ${enabledForm?'Al recuperar la conexión, adjunta la copia en el formulario de Historia. ':''}El selfie queda fuera de la presentación y del cuaderno.</p></section></div></div>`;
}
let tempPhoto='',job=0;
function clearPhoto(){
 job++;
 if(tempPhoto)URL.revokeObjectURL(tempPhoto);
 tempPhoto='';
 if($('readyPhoto')){
 $('readyPhoto').hidden=true;$('localPreview').removeAttribute('src');$('savePhoto').removeAttribute('href');
 $('take').value='';$('choose').value='';$('photoMsg').textContent='';
 }
}
function selectedPlace(){
 const p=$('place').value;
 const label=p==='8'?$('street').value.trim():places[p];
 $('placeMsg').textContent=label?'':'Indica el lugar en el que estás antes de continuar.';
 if(!label)$(p==='8'?'street':'place').focus();
 return label;
}
function launchForm(){
 if(!enabledForm)return;
 const label=selectedPlace();if(!label)return;
 const url=new URL(formUrl);
 url.searchParams.set('parada',$('place').value);
 if($('place').value==='8')$('placeMsg').textContent='Escribe el nombre de la calle también en el formulario privado.';
 window.open(url.href,'_blank','noopener,noreferrer');
}
async function compose(file){
 if(!file)return;
 const label=selectedPlace();clearPhoto();if(!label)return;
 const localJob=job;
 const date=new Date(),when=date.toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'});
 const msg=$('photoMsg');
 msg.textContent='Preparando la copia…';
 let source;
 try{
 if(file.size>25000000||!file.type.startsWith('image/'))throw Error();
 source=URL.createObjectURL(file);
 const img=new Image();
 await new Promise((ok,fail)=>{img.onload=ok;img.onerror=fail;img.src=source});
 if(job!==localJob)return;
 const width=1200,height=Math.min(2100,Math.round(width*img.naturalHeight/img.naturalWidth));
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height+170;
 const c=canvas.getContext('2d');c.fillStyle='#153d3c';c.fillRect(0,0,width,canvas.height);
 const scale=Math.min(width/img.naturalWidth,height/img.naturalHeight);
 const iw=img.naturalWidth*scale,ih=img.naturalHeight*scale;
 c.drawImage(img,(width-iw)/2,(height-ih)/2,iw,ih);
 c.fillStyle='#ffffff';c.font='bold 45px sans-serif';c.fillText(label,42,height+65,1116);
 c.fillStyle='#f5cf98';c.font='33px sans-serif';c.fillText('Historia · Valladolid · Copia preparada el '+when,42,height+128,1116);
 const blob=await new Promise(ok=>canvas.toBlob(ok,'image/jpeg',.86));
 if(!blob)throw Error();if(job!==localJob)return;
 tempPhoto=URL.createObjectURL(blob);$('localPreview').src=tempPhoto;$('savePhoto').href=tempPhoto;
 $('savePhoto').download='Historia_selfie_'+($('place').value==='8'?'trayecto':num(Number($('place').value)))+'_'+date.getTime()+'.jpg';
 $('readyPhoto').hidden=false;msg.textContent='Revisa el lugar y guarda la copia antes de cambiar de pantalla.';
 }catch{if(job===localJob)msg.textContent='No se ha podido preparar la foto. Prueba con una imagen JPG más pequeña.'}
 finally{if(source)URL.revokeObjectURL(source)}
}
function mission(i){
 const s=STOPS[i],a=state.answers[i]||{};
 const q=(k,t)=>`<label>${esc(t)}<textarea data-answer="${k}" rows="3" placeholder="Anotad lo que habéis observado…">${esc(a[k])}</textarea></label>`;
 return `<div class="between"><span class="label">Misión ${num(i)} de 08 · ${esc(s.period)}</span><a class="miniLink" href="${map(i)}" target="_blank" rel="noopener noreferrer">${icon('pin')} Ver ubicación ↗</a></div>
 <div class="steps" role="group" aria-label="Cambiar de misión">${STOPS.map((t,j)=>`<a href="${stop(j)}" ${i===j?'aria-current="step"':''}>${j+1}</a>`).join('')}</div>
 <h1>${esc(s.title)}</h1><p class="intro">${esc(s.era)}</p>
 <div class="grid"><div>${picture(i)}
 <div class="note space"><b>Pista visual</b><p>${esc(s.archive.tip)}</p></div>
 <div class="space"><h2>${esc(s.clue)}</h2><p>${esc(s.history)}</p>
 ${s.sources?'<p class="small">'+s.sources.map(t=>external(t.url,t.title)).join('<br>')+'</p>':''}</div></div>
 <div><details><summary>Observad e investigad · 3 preguntas</summary><div>${q('0',s.questions[0])}${q('1',s.questions[1])}${q('challenge',s.challenge)}</div></details>
 <section class="card photo"><span class="label">Fotografía ${i+1} de 8 · Diapositiva ${i+2}</span>
 <h2>Vuestra fotografía</h2><p>${esc(s.photo)}</p>
 <p class="small">Guardadla en la galería del móvil como «Misión ${i+1}». Esta web solo recoge el texto en vuestro navegador.</p>
 <label class="space" for="caption">Pie de foto · 2 o 3 frases</label>
 <p class="small" id="help">${esc(s.guide)}</p>
 <textarea data-answer="photo" id="caption" rows="4" maxlength="400" aria-describedby="help" placeholder="En nuestra foto se ve… Lo relacionamos con… porque…">${esc(a.photo)}</textarea>
 <span class="small" id="chars">${note(i).length} / 400</span>
 <label class="tick"><input id="complete" type="checkbox" ${state.done[i]?'checked':''}>Tenemos la foto y hemos redactado su explicación.</label></section>
 <div class="actions">${button(i?stop(i-1):'#ruta',i?'← Anterior':'← Ruta','outline')}${button(i<N-1?stop(i+1):'#guion',i<N-1?'Siguiente misión':'Revisar guion','','next')}</div>
 ${i<N-1?`<a class="miniLink space" href="${esc(route(i,i+1))}" target="_blank" rel="noopener noreferrer">${icon('ruta')} Cómo llegar a ${esc(STOPS[i+1].title)} ↗</a>`:''}</div></div>`;
}
function backup(){return '<div class="actions"><button class="btn outline" data-download="notes">Descargar cuaderno</button><button class="btn outline" data-download="backup">Guardar copia</button><button class="btn outline" id="openfile">Recuperar copia</button><input id="import" type="file" accept=".json,application/json" hidden></div>'}
const written=()=>STOPS.filter((s,i)=>note(i).trim()).length;
const summaryCaptions=()=>count()+'/8 misiones marcadas · '+written()+'/8 pies de foto';
function slideCard(s,i){
 const title='pie-'+i;
 return `<section class="card slideCard" aria-labelledby="slide-${i}">
 <span class="label">Diapositiva ${i+2} · Misión ${num(i)}</span>
 <h3 id="slide-${i}">${esc(s.title)}</h3>
 <p class="frameInfo">${esc(s.context)}</p>
 <div class="explain"><b>¿Qué debéis explicar?</b><p id="guide-${i}">${esc(s.guide)}</p></div>
 <div class="draft">
 <label for="${title}">Vuestro pie de foto · 2 o 3 frases</label>
 <textarea data-slide="${i}" id="${title}" rows="4" maxlength="400" aria-describedby="guide-${i}" placeholder="En nuestra foto se ve…">${esc(note(i))}</textarea>
 <div class="between"><a class="miniLink" href="${stop(i)}">Ver foto de archivo y misión ${i+1} →</a><small id="len-${i}">${note(i).length} / 400</small></div>
 </div></section>`;
}
function finalView(){
 return `<span class="label">De las fotos a las diapositivas</span><h1>Guion de la presentación</h1>
 <p class="intro">Preparad una presentación de grupo de <b>9 diapositivas</b>. Después de la portada, dedicad una diapositiva a cada parada con su título, una foto propia y una explicación breve.</p>
 <section class="card slideIntro"><span class="label">Diapositiva 1 · Portada</span><h2>Valladolid en el tiempo</h2><p>Añadid los nombres de los integrantes y el curso.</p></section>
 <div class="between space"><h2>Diapositivas 2 a 9</h2><b id="slideCount">${summaryCaptions()}</b></div>
 <p class="intro">En dos o tres frases, describid el detalle que habéis fotografiado, relacionadlo con su época y explicad un cambio o una continuidad. Usad las preguntas como guía y redactad con vuestras palabras.</p>
 <p class="small">Podéis escribir aquí o en la misión. Los dos apartados comparten el mismo texto en este navegador. Los selfies quedan fuera de la presentación.</p>
 <div class="list space slides">${STOPS.map(slideCard).join('')}</div>
 <section class="card space"><h2>Antes de entregar</h2>
 <p>Colocad cada explicación debajo de su foto. Comprobad que las ocho imágenes son vuestras y que el texto explica algo que se aprecia en ellas. Subid la presentación a Classroom.</p>
 <div class="actions"><button class="btn" data-download="script">Descargar guion ${icon('down')}</button><button class="btn outline" id="copy">Copiar pies de foto</button></div>
 <p class="small space">La descarga incluye el contexto, las preguntas y vuestros textos. Al copiar, solo se incluyen los títulos y los pies de foto. Añadid las imágenes desde la galería del móvil.</p>
 <div id="fallback" hidden><label>Seleccionad el texto y copiadlo<textarea readonly rows="8"></textarea></label></div></section>
 <details><summary>Guardar, recuperar o borrar el cuaderno</summary><div><p>El cuaderno de texto incluye las respuestas y los pies de foto. Para cambiar de dispositivo, guardad una copia y recuperad el archivo JSON en el otro móvil.</p>
 ${backup()}<button id="reset" class="btn outline space">Borrar este cuaderno</button>
 <div class="note space" id="confirm" hidden>Se perderán las respuestas guardadas en este navegador.<div class="actions"><button class="btn" id="erase">Sí, borrar</button><button class="btn outline" id="cancel">Cancelar</button></div></div></div></details>`;

}
function script(full=false){
 const lines=[full?'CUADERNO · VALLADOLID EN EL TIEMPO':'DIAPOSITIVA 1 · VALLADOLID EN EL TIEMPO','Añadid los nombres de los integrantes y el curso en la portada.'];
 STOPS.forEach((s,i)=>{
 lines.push('','DIAPOSITIVA '+(i+2)+' · MISIÓN '+(i+1)+' · '+s.title);
 if(full)[...s.questions,s.challenge].forEach((q,j)=>lines.push(q,state.answers[i]?.[j===2?'challenge':j]||'(Pendiente)'));
 lines.push('Foto propia · '+s.photo,'Contexto histórico',s.context,'¿Qué debéis explicar?',s.guide,'Vuestro pie de foto · 2 o 3 frases',note(i).trim()||'(Pendiente)');
 });
 lines.push('','La entrega es una presentación de 9 diapositivas con 8 fotografías propias. Insertad las imágenes y entregad la presentación en Classroom.');
 return lines.join('\n');
}
function captionsOnly(){
 return ['Valladolid en el tiempo',...STOPS.map((s,i)=>s.title+'\n'+(note(i).trim()||'[Pie de foto pendiente]'))].join('\n\n');
}
function download(kind){
 const copy=kind==='backup',content=copy?JSON.stringify({guia:'valladolid-v5',state}):'\ufeff'+script(kind==='notes');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:copy?'application/json':'text/plain;charset=utf-8'}));
 a.download='Valladolid_'+({script:'guion.txt',notes:'cuaderno.txt',backup:'copia.json'})[kind];
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
function cleanState(entry){
 const clean=blank();
 clean.visited=entry.visited===true||Object.keys(entry.answers).length>0;
 if(Number.isInteger(entry.current)&&STOPS[entry.current])clean.current=entry.current;
 STOPS.forEach((s,i)=>{
 for(const k of ['0','1','challenge','photo'])if(typeof entry.answers[i]?.[k]==='string'){
 if(!clean.answers[i])clean.answers[i]={};clean.answers[i][k]=entry.answers[i][k].slice(0,k==='photo'?400:1000000)}
 clean.done[i]=entry.done[i]===true&&!!clean.answers[i]?.photo?.trim();
 });
 return clean;
}
function recover(raw){
 const obj=JSON.parse(raw),entry=obj.state;
 if(!['valladolid-v4','valladolid-v5'].includes(obj.guia)||!entry?.answers||!entry.done)throw Error();
 const clean=cleanState(entry);
 if(!window.confirm('¿Sustituir el cuaderno de este navegador por la copia seleccionada?'))return;
 state=clean;render();toast('Copia recuperada. Revisad vuestras misiones.');
}
function render(){
 clearPhoto();
 let page=location.hash.slice(1)||'inicio';
 const match=/^mision-([1-8])$/.exec(page);
 if(match){page='ruta';state.current=Number(match[1])-1;state.visited=true}
 if(page==='entrega')page='guion';
 if(!Object.prototype.hasOwnProperty.call(links,page))page='inicio';
 $('nav').innerHTML=Object.entries(links).map(([id,t])=>`<a href="#${id}" ${id===page?'aria-current="page"':''}>${icon(id)}${t}</a>`).join('');
 const main=$('contenido');
 main.innerHTML='<p id="warning" class="note" hidden>Sin almacenamiento local. Guardad una copia en Guion antes de cerrar.</p>'+(match?mission(state.current):({inicio:home,ruta:itinerary,selfie,guion:finalView})[page]());
 document.title=(match?STOPS[state.current].title:links[page])+' · Valladolid en el tiempo';
 if($('offline')&&offlineEnabled)$('offline').hidden=false;
 save();progress();window.scrollTo(0,0);main.focus({preventScroll:true});
}
document.addEventListener('error',e=>{
 const img=e.target;if(img.tagName!=='IMG'||!img.hasAttribute('data-archive'))return;
 const a=STOPS[Number(img.dataset.archive)].archive;
 if(!img.dataset.retry){img.dataset.retry='1';img.src='https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(a.file.replace(/ /g,'_'));return}
 img.hidden=true;img.nextElementSibling.hidden=false;
},true);
document.addEventListener('input',e=>{
 const el=e.target,i=state.current;
 if(el.id==='street'){clearPhoto();$('placeMsg').textContent='';return}
 if(el.dataset.slide!==undefined){
 const j=Number(el.dataset.slide);
 if(!Number.isInteger(j)||!STOPS[j])return;
 if(!state.answers[j])state.answers[j]={};
 state.answers[j].photo=el.value;
 if(!el.value.trim())state.done[j]=false;
 $('len-'+j).textContent=el.value.length+' / 400';
 $('slideCount').textContent=summaryCaptions();
 $('fallback').hidden=true;
 progress();save();return;
 }
 if(el.dataset.answer){
 if(!state.answers[i])state.answers[i]={};state.answers[i][el.dataset.answer]=el.value;
 if(el.id==='caption'){
 $('chars').textContent=el.value.length+' / 400';
 if(!el.value.trim()){state.done[i]=false;$('complete').checked=false;progress()}
 }
 }else if(el.id==='complete'){
 if(el.checked&&!note(i).trim()){el.checked=false;$('caption').focus();toast('Escribid primero el pie de la fotografía.')}
 state.done[i]=el.checked;progress()
 }else return;
 save();
});
document.addEventListener('change',async e=>{
 if(e.target.id==='place'){
 clearPhoto();$('otherPlace').hidden=e.target.value!=='8';$('placeMsg').textContent='';return;
 }
 if(e.target.id==='take'||e.target.id==='choose'){await compose(e.target.files[0]);return}
 if(e.target.id!=='import'||!e.target.files.length)return;
 const file=e.target.files[0];e.target.value='';
 try{if(file.size>5000000)throw Error();recover(await file.text())}catch{toast('Elegid una copia JSON de este paseo. El cuaderno sigue igual.')}
});
document.addEventListener('click',async e=>{
 if((e.target.id==='take'||e.target.id==='choose')&&!selectedPlace()){e.preventDefault();return}
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='discard')clearPhoto();
 if(b.id==='launchForm')launchForm();
 if(b.dataset.download)download(b.dataset.download);
 if(b.id==='openfile')$('import').click();
 if(b.id==='reset')$('confirm').hidden=false;
 if(b.id==='cancel')$('confirm').hidden=true;
 if(b.id==='erase'){state=blank();render();toast('Cuaderno borrado.')}
 if(b.id==='copy'){
 try{await navigator.clipboard.writeText(captionsOnly());toast('Títulos y pies de foto copiados.')}catch{if($('fallback')){$('fallback').hidden=false;const t=$('fallback').querySelector('textarea');t.value=captionsOnly();t.select()}}
 }
 if(b.id==='prepare')await prepare();
});
const offlineEnabled=location.protocol!=='file:'&&window.isSecureContext&&'serviceWorker' in navigator&&'caches' in window;
let registered;
if(offlineEnabled)registered=navigator.serviceWorker.register('./sw.js').catch(()=>null);
async function prepare(){
 const btn=$('prepare'),msg=$('cacheStatus');btn.disabled=true;msg.textContent='Guardando las misiones…';
 try{
 if(!await registered)throw Error();
 await Promise.race([navigator.serviceWorker.ready,new Promise((_,fail)=>setTimeout(fail,15000))]);
 const cache=await caches.open('valladolid-fotos-v4');
 let n=0;
 for(const {archive:a} of STOPS){
 try{
 if(!await cache.match(a.src)){
 const res=await fetch(a.src,{credentials:'omit',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(10000):undefined});
 if(!res.ok||!res.headers.get('Content-Type')?.startsWith('image/'))continue;
 await cache.put(a.src,res)
 }n++;msg.textContent='Guardando imágenes · '+n+'/8'
 }catch{}
 }
 msg.textContent='Guía disponible sin conexión en este navegador. Imágenes guardadas: '+n+'/8.'+(n<8?' Podéis volver a intentarlo con wifi.':'');
 }catch{msg.textContent='No se ha podido confirmar la copia sin conexión. Mantened la guía abierta y guardad el cuaderno.'}
 finally{btn.disabled=false}
}
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();$('contenido').focus()});
window.addEventListener('hashchange',render);
render();

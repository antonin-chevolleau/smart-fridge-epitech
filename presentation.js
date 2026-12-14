(() => {
const slides=[...document.querySelectorAll('.slide')],prev=document.querySelector('#prev'),next=document.querySelector('#next'),notes=document.querySelector('#notes');
let index=0,step=0,showNotes=false;
const diagrams={
'Une trajectoire technique organisée':[['Intégration','M1 → M4'],['Mode local','M7 → M9'],['Conformité','Avant G2']],
'Des engagements progressifs':[['G0','Études'],['PC1 · M4','Besoin'],['G1 · M9','Produit'],['G2 · M18','Industrie'],['G3 · M29','Lancement']],
'Adoption · prix · concurrence':[['Adoption','Entretiens'],['Prix','Volonté de payer'],['Concurrence','Benchmark']],
'2,2 à 4,5 M€':[['G0 : 195–425 k€','Première tranche'],['G1 / G2 / G3','Financement progressif'],['10 %','Réserve incluse']],
'Les moyens du projet':[['Compétences','7 rôles'],['Prototype','3 à 6 appareils'],['Pilote','200 appareils']],
'Piloter la rentabilité':[['Budget','2,2 à 4,5 M€'],['÷ Marge','100 à 200 € / appareil'],['Point mort','≈ 11 000 à 45 000']],
'Les priorités après le GO':[['Études','Confirmer le besoin'],['Devis','Préciser les coûts'],['Démonstrateur','Mesurer la performance']],
'GO : lancer Smart Fridge':[['GO / G0','195 à 425 k€'],['Engager','Équipe et études'],['Piloter','PC1 puis G1']]
};
slides.forEach(slide=>{
const title=slide.querySelector('h1').textContent;
if(title.startsWith('GO :')||title==='Smart Fridge')slide.classList.add('go-slide');
if(diagrams[title]){
const diagram=document.createElement('div');diagram.className='diagram';diagram.setAttribute('role','group');diagram.setAttribute('aria-label','Schéma de synthèse');
diagrams[title].forEach(([label,detail])=>{const node=document.createElement('div');node.className='node';const strong=document.createElement('strong');strong.textContent=label;const span=document.createElement('span');span.textContent=detail;node.append(strong,span);diagram.append(node)});
slide.querySelector('ul').before(diagram);slide.classList.add('has-diagram');
}
slide.querySelectorAll('li').forEach(li=>li.classList.add('fragment'));
});
const full=document.createElement('button');full.type='button';full.textContent='Plein écran (F)';document.querySelector('#print').before(full);
async function fullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{full.textContent='Utiliser F11'}}
full.onclick=fullscreen;
const fragments=()=>[...slides[index].querySelectorAll('.fragment')];
function render(){
slides.forEach((s,i)=>{s.hidden=i!==index;s.querySelector('.notes').hidden=!showNotes});
fragments().forEach((li,i)=>{li.classList.toggle('visible',i<step);li.setAttribute('aria-hidden',String(i>=step))});
document.querySelector('#count').textContent=(index+1)+' / '+slides.length;document.querySelector('progress').value=index+1;
prev.disabled=index===0&&step===0;next.disabled=index===slides.length-1&&step===fragments().length;
notes.setAttribute('aria-pressed',String(showNotes));notes.textContent=showNotes?'Masquer les notes':'Notes orales';
document.title=slides[index].querySelector('h1').textContent+' — Smart Fridge';history.replaceState(null,'','#'+(index+1));
}
function go(n,reveal=false){index=Math.max(0,Math.min(slides.length-1,n));step=reveal?fragments().length:0;slides[index].scrollTop=0;render()}
function advance(){if(step<fragments().length){step++;render()}else if(index<slides.length-1)go(index+1)}
function back(){if(step>0){step--;render()}else if(index>0)go(index-1,true)}
prev.onclick=back;next.onclick=advance;notes.onclick=()=>{showNotes=!showNotes;render()};document.querySelector('#print').onclick=()=>window.print();
document.addEventListener('keydown',e=>{
if(e.target.closest('input,textarea,select')||e.ctrlKey||e.altKey||e.metaKey)return;
if(e.target.closest('button,a')&&(e.key===' '||e.key==='Enter'))return;
if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();advance()}
if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();back()}
if(e.key==='Home'){e.preventDefault();go(0)}
if(e.key==='End'){e.preventDefault();go(slides.length-1,true)}
if(e.key.toLowerCase()==='n'){showNotes=!showNotes;render()}
if(e.key.toLowerCase()==='f')fullscreen();
});
const hash=Number(location.hash.slice(1));go(Number.isInteger(hash)&&hash>0?hash-1:0);
})();

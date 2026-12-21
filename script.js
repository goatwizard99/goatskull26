const works = [
  {"title":"Bone Master","src":"images/BoneMaster.png"},
  {"title":"Cerebral Mutation","src":"images/CerebralMutation.png"},
  {"title":"Death Smasher","src":"images/DeathSmasher.png"},
  {"title":"Demoni","src":"images/Demoni.png"},
  {"title":"Unholy Warlock","src":"images/UnholyWarlock.png"},
  {"title":"Dementor","src":"images/Dementor.png"},
  {"title":"Desikrator","src":"images/Desikrator.png"},
  {"title":"Mortuary Beast","src":"images/MortuaryBeast-insta.png"},
  {"title":"Primitive War Beast","src":"images/PrimitiveWarBeast-insta.png"},
  {"title":"Sacred Cytoplast","src":"images/SacredCytoplast-insta.png"},
  {"title":"Vampire Skull 1","src":"images/VampireSkull1-insta.png"},
  {"title":"Vampiric Majesty","src":"images/VampiricMajesty.jpg"},
  {"title":"Wormicron","src":"images/WormicronSquared.png"}
];

const grid = document.querySelector('#gallery-grid');
works.forEach(({title, src}, index) => {
  const card = document.createElement('article');
  card.className = 'gallery-card'; card.tabIndex = 0; card.setAttribute('role','button');
  card.setAttribute('aria-label', `View ${title}`);
  card.innerHTML = `<div class="thumb-wrap"><img src="${src}" alt="${title}" /></div><div class="card-meta"><span>${String(index+1).padStart(2,'0')}</span><strong>${title.toUpperCase()}</strong></div>`;
  card.addEventListener('click',()=>openViewer(index));
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openViewer(index)}});
  grid.append(card);
});

const viewer=document.querySelector('#viewer'), image=document.querySelector('#viewer-image');
let active=0;
function updateViewer(){
  const {title, src} = works[active];
  image.src = src;
  image.alt = title;
  document.querySelector('#viewer-count').textContent = String(active+1).padStart(2,'0') + ' / ' + works.length;
  document.querySelector('#viewer-title').textContent = title.toUpperCase();

}
function openViewer(index){active=index;updateViewer();viewer.showModal();document.body.style.overflow='hidden'}
function closeViewer(){viewer.close();document.body.style.overflow=''}
document.querySelector('.viewer-close').addEventListener('click',closeViewer);
document.querySelector('.viewer-prev').addEventListener('click',()=>{active=(active+works.length-1)%works.length;updateViewer()});
document.querySelector('.viewer-next').addEventListener('click',()=>{active=(active+1)%works.length;updateViewer()});
viewer.addEventListener('click',e=>{if(e.target===viewer)closeViewer()});
document.addEventListener('keydown',e=>{if(!viewer.open)return;if(e.key==='ArrowLeft'){active=(active+works.length-1)%works.length;updateViewer()}if(e.key==='ArrowRight'){active=(active+1)%works.length;updateViewer()}});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.gallery-card').forEach(c=>observer.observe(c));
const sound=document.querySelector('.sound-toggle');sound.addEventListener('click',()=>{const on=sound.getAttribute('aria-pressed')==='true';sound.setAttribute('aria-pressed',String(!on));sound.lastElementChild.textContent=on?'SOUND OFF':'SOUND ON'});

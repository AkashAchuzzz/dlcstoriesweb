const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.story-card')];
filters.forEach(button=>button.addEventListener('click',()=>{
  filters.forEach(x=>x.classList.remove('active'));
  button.classList.add('active');
  const selected=button.dataset.filter;
  cards.forEach(card=>card.hidden=selected!=='All'&&card.dataset.category!==selected);
}));
const panel=document.getElementById('searchPanel'),input=document.getElementById('searchInput');
document.getElementById('searchToggle').addEventListener('click',()=>{panel.classList.add('open');input.focus()});
document.getElementById('searchClose').addEventListener('click',()=>panel.classList.remove('open'));
input.addEventListener('input',()=>{
  const q=input.value.trim().toLowerCase();
  filters.forEach(x=>x.classList.toggle('active',x.dataset.filter==='All'));
  cards.forEach(card=>card.hidden=!card.dataset.search.includes(q));
});
document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.topbar nav').classList.toggle('show'));

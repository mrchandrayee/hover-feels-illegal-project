const cards=[...document.querySelectorAll('.squad-card')];
const group=document.querySelector('#cardGroup');
function activate(card){
  cards.forEach(item=>item.classList.toggle('is-active',item===card));
  group.classList.add('has-focus');
}
cards.forEach(card=>{
  card.addEventListener('pointerenter',()=>activate(card));
  card.addEventListener('focus',()=>activate(card));
  card.addEventListener('click',()=>activate(card));
  card.addEventListener('keydown',event=>{
    if(event.key==='Enter'||event.key===' '){event.preventDefault();activate(card);}
  });
  card.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch'||!card.classList.contains('is-active'))return;
    const rect=card.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width-.5;
    const y=(event.clientY-rect.top)/rect.height-.5;
    card.style.transform=`translateY(-9px) scale(1.035) rotateX(${-y*7}deg) rotateY(${x*8}deg)`;
  });
  card.addEventListener('pointerleave',()=>{card.style.removeProperty('transform');});
});
document.querySelectorAll('.mode').forEach(button=>{
  button.addEventListener('click',()=>{
    document.body.classList.toggle('premium',button.dataset.mode==='premium');
    document.querySelectorAll('.mode').forEach(b=>b.classList.toggle('active',b===button));
  });
});

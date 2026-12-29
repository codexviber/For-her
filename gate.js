(()=>{
const root=document.getElementById('root'),g=document.createElement('div');g.id='gate';root.inert=true;document.body.append(g);
g.innerHTML=`<button class="gift" aria-label="Open the gift"><svg width="200" height="190" viewBox="0 0 200 190"><rect x="30" y="80" width="140" height="100" rx="8" fill="#800000"/><rect x="20" y="58" width="160" height="34" rx="6" fill="#9b1c1c"/><path d="M88 58h24v122H88z" fill="#e8c47a"/><path d="M100 58C60 10 30 50 100 58C170 50 140 10 100 58" fill="none" stroke="#e8c47a" stroke-width="10"/></svg></button><h1>Something is waiting for you</h1><small>Tap the gift</small>`;
const ask=(title,attrs,label,done)=>{g.innerHTML=`<form><h1>${title}</h1><input ${attrs} required aria-label="${title}"><button>${label}</button><small role="alert"></small></form>`;const f=g.firstChild,i=f.querySelector('input');i.focus();f.onsubmit=e=>{e.preventDefault();done(i,f.querySelector('small'))}};
g.querySelector('.gift').onclick=()=>ask('First, tell me your name','maxlength="30" autocomplete="off"','Continue',(i,m)=>{const name=i.value.trim();if(!name){m.textContent='Please write your name.';return}
ask('Enter the password','type="password" inputmode="numeric" maxlength="4"','Open the letter',(p,w)=>{if(p.value!=='3070'){w.textContent='That is not the password. Please try again.';p.value='';return}
document.documentElement.style.setProperty('--reader',JSON.stringify(name+','));location.hash='#page-1';
g.innerHTML='<h1></h1>';g.firstChild.textContent='Welcome, '+name;
for(let n=0;n<45;n++){const l=document.createElement('i');l.style.left=Math.random()*100+'vw';l.style.animationDelay=Math.random()*.9+'s';g.append(l)}
g.classList.add('open');root.inert=false;setTimeout(()=>g.remove(),3200)})})
})();

for(let n=0;n<18;n++){const f=document.createElement('div'),r=Math.random,size=16+r()*18,col=['#800000','#c2455a','#e58a9a'][n%3];f.className='flower';f.setAttribute('aria-hidden','true');
f.innerHTML=`<svg width="${size}" height="${size}" viewBox="-20 -20 40 40">${[0,72,144,216,288].map(a=>`<ellipse cy="-10" rx="7" ry="10" fill="${col}" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="#e8c47a"/></svg>`;
f.style.cssText=`left:${r()*95}vw;animation-duration:${8+r()*8}s;animation-delay:${-r()*16}s;--x:${r()*80-40}px`;document.body.append(f)}

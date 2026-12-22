'use strict';
const $ = selector => document.querySelector(selector);
const menu = $('#menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'close' : 'menu';
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
$('#links').onclick = () => toggleMenu(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
$('header').addEventListener('focusout', e => {
  if (!$('header').contains(e.relatedTarget)) toggleMenu(false);
});
const brand = $('.brand');
brand.firstChild.textContent = hollow.name.replace(/★$/, '').trim() + ' ';
brand.querySelector('span').hidden = !hollow.name.endsWith('★');
document.querySelectorAll('[data-name]').forEach(el => el.textContent = hollow.name);
$('#history').textContent = new Intl.NumberFormat('en-US').format(hollow.history.messages)
  + ' exported messages · ' + hollow.history.dates;
for (const [label, url] of Object.entries(hollow.socials)) {
  if (!url.startsWith('https://')) continue;
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = label;
  $('#socials').append(link);
}
const join = $('.cta');
join.textContent = 'Join ' + hollow.name.replace(/★$/, '').trim() + ' ↗';
if (hollow.invite) {
  join.href = hollow.invite;
  join.target = '_blank';
  join.rel = 'noopener noreferrer';
  join.setAttribute('aria-label', join.textContent + ' (opens in a new tab)');
  $('#inviteNote').replaceChildren(join.cloneNode(true));
}

const demo = [
  ['can you ban my friend for skipping my song?', "i'm a pet rock, not a mod bro"],
  ['what if i just turn you off?', "bro if you kill my process, who's gonna roast you?"],
  ['so you run on electricity and make things crispy?', "yeah i'm basically a very expensive toaster"],
  ['how’s your monday going?', "i feel like a never-ending loading screen."],
  ['can you give me budgeting advice?', "ironic, since i don't have my own wallet"]
];
let index = 0;
function exchange() {
  $('#prompt').textContent = demo[index][0];
  $('#quote').textContent = demo[index][1];
  index = (index + 1) % demo.length;
}
$('#next').onclick = exchange;
exchange();

const pets = [
  ['owl','Moon Owl','Knows who’s still awake. Will sit with you until the sun comes up.'],
  ['raccoon','Raccoon','Collects bottle caps and every cable you’ve ever lost.'],
  ['fox','Fox','Always suggests a shortcut. Always gets us home late.'],
  ['spirit','Forest Spirit','A shy little sprout. Hums along when you play something soft.'],
  ['cat','Black Cat','Pretends to hate company. Sleeps on the only chair next to yours.'],
  ['squirrel','Squirrel','Has a backup plan, three snacks and no idea where they are.'],
  ['panda','Red Panda','Offers excellent hugs. Falls asleep halfway through them.'],
  ['otter','Otter','Brings you a smooth stone every time you look sad.'],
  ['hedgehog','Hedgehog','Quiet at first. Ask about mushrooms and clear your evening.'],
  ['bunny','Bunny','Hears a snack bag open from the other side of the lake.']
];
const grove = $('#grove');
const eyelids = {
  owl:'#ffe4b2', raccoon:'#423842', fox:'#ef7028', spirit:'#477459', cat:'#423947',
  squirrel:'#bf6037', panda:'#57232b', otter:'#a3694d', hedgehog:'#d69160', bunny:'#ffe1ce'
};
let reaction;
function petReaction() {
  clearTimeout(reaction);
  grove.classList.add('happy');
  reaction = setTimeout(() => grove.classList.remove('happy'), 850);
}
grove.onclick = petReaction;
$('#pick').onclick = () => {
  const others = document.querySelectorAll('#choices button[aria-pressed=false]');
  others[Math.floor(Math.random()*others.length)].click();
};
for (const [id,name,bio] of pets) {
  const button = document.createElement('button');
  const img = new Image(36,36);
  img.loading = 'lazy';
  img.alt = name;
  img.src = 'assets/pets/' + id + '.png';
  button.title = name;
  button.append(img);
  button.onclick = () => {
    for (const other of $('#choices').children) other.setAttribute('aria-pressed',String(other === button));
    if (grove.dataset.pet) petReaction();
    grove.dataset.pet = id;
    grove.setAttribute('aria-label', 'Pet ' + name);
    grove.style.setProperty('--lid', eyelids[id]);
    $('#portrait').src = img.src;
    $('#portrait').alt = name + ' pixel art';
    $('#petName').textContent = name;
    $('#bio').textContent = bio;
  };
  $('#choices').append(button);
}
$('#choices button').click();
let clicks = 0;
brand.onclick = () => {
  if (++clicks % 4 === 0) {
    $('#secret').textContent = 'Willow ★ “' + demo[2][1] + '”';
    setTimeout(() => $('#secret').textContent = '', 5000);
  }
};
$('#pie').onclick = () => {
  $('#oven').textContent = $('#oven').textContent ? '' : 'Willow ★ who put shepherd’s pie in my toaster?';
};

// Coordinates match the native pixels in night.png.
const canvas = $('canvas');
const ctx = canvas.getContext('2d');
const motion = $('#motion');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reduced.matches, visible = false, timer, tick = 0, sparks = 0, heart = 0;
function dot(x,y,color,w=1,h=1) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x),Math.round(y),w,h);
}
function draw() {
  ctx.clearRect(0,0,360,250);
  const t = tick / 12;
  const {sin,cos} = Math;
  if (!paused) {
    for (let i=0;i<15;i++) {
      if (sin(t*1.6+i*7)>.45) dot(88+i*13,18+(i*29)%53,'#ffe9b9');
      dot(166+i*2+sin(t+i)*4,129+i*2,'#ffd09299',3+i%5);
    }
    const meteor = (t+11)%19;
    if (meteor<.75) for (let j=0;j<20;j++) {
      ctx.globalAlpha = (1-j/20)*sin(meteor*4.18);
      dot(240-meteor*88+j,23+meteor*42-j/2,'#fff2cb');
    }
    for (let i=0;i<9;i++) {
      const x = (i%2 ? 80 : 247)+i*4+10*sin(t*.6+i);
      const y = 132+6*i+6*cos(t*.7+i);
      ctx.globalAlpha = .45+.45*sin(t*1.7+i*4);
      dot(x-1,y-1,'#ffd55c40',3,3);
      dot(x,y,'#ffe979');
    }
    for (let i=0;i<4;i++) {
      const a = (t+i*6)%17;
      ctx.globalAlpha = Math.min(1,a,17-a);
      const x = (i%2 ? 60 : 305)+16*sin(a+i)+a*(i%2 ? 3 : -3);
      dot(x,34+a*9,'#e87133',2,1);
      dot(x+sin(a*4),33+a*9,'#c6441f',2,1);
    }
    ctx.globalAlpha = 1;
    for (let i=0;i<5;i++) {
      const h = Math.round(4+3*sin(t*9+i));
      dot(183+i*2,185-h,'#ffb729',3,h);
      dot(184+i*2,190-h,'#fff39a',2,h);
    }
    if ((tick+27)%67<2) for(const x of [149,159]) dot(x,170,'#090810',2,3);
    if ((tick+12)%93<2) for(const x of [218,228]) dot(x,167,'#ff7427',2,3);
  }
  for(let i=0;i<(sparks ? 36 : paused ? 0 : 7);i++) {
    const age = (tick*1.4+i*13)%37;
    dot(188+sin(i*3+t)*(i<7?7:22),178-age,'#ffb13e',1,i%2+1);
  }
  if (heart) ['11011','11111','11111','01110','00100'].forEach((row,y) => {
    [...row].forEach((v,x) => {if (+v) dot(146+x*2,143+y*2,'#ff915d',2,2)});
  });
}
function refresh() {
  clearInterval(timer);
  grove.classList.toggle('still',paused);
  motion.textContent = paused ? '▶' : 'Ⅱ';
  motion.setAttribute('aria-label',paused ? 'Play animation' : 'Pause animation');
  draw();
  if (visible && !paused) timer = setInterval(() => {tick++;draw()}, 1000/12);
}
new IntersectionObserver(([entry]) => {visible = entry.isIntersecting;refresh()}).observe(canvas);
motion.onclick = () => {paused = !paused;refresh()};
reduced.onchange = () => {paused = reduced.matches;refresh()};
$('#cat').onclick = () => {
  clearTimeout(heart);
  heart = setTimeout(() => {heart=0;draw()},1600);
  draw();
};
$('#fire').onclick = () => {
  clearTimeout(sparks);
  sparks = setTimeout(() => {sparks=0;draw()},1100);
  draw();
};
refresh();

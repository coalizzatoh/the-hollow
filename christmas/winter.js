const $=q=>document.querySelector(q);
const snow=$('.snow');
function toggle(on){
 document.body.classList.toggle('off',!on);
 snow.setAttribute('aria-pressed',String(on));
 snow.title=on?'Pause snowfall':'Start snowfall';
 snow.style.opacity=on?'1':'.6';
}
toggle(!matchMedia('(prefers-reduced-motion: reduce)').matches);
snow.onclick=()=>toggle(document.body.classList.contains('off'));
for(let i=0;i<80;i++){
 let dot=document.createElement('b'),size=i%3+2;
 dot.style.cssText='left:'+Math.random()*99+'%;width:'+size+'px;height:'+size+'px;animation-duration:'+(12+Math.random()*20)+'s;animation-delay:-'+Math.random()*33+'s';
 $('.flakes').append(dot);
}
const milestones=[['2026-12-23','Gifts unlock in'],['2026-12-25','Christmas in'],['2027-01-01','Gift season ends in'],['2027-12-25','Letters open in']].map(([d,title])=>[Date.parse(d+'T00:00:00+01:00'),title]);
function tick(now=Date.now()){
 const upcoming=milestones.find(([t])=>now<t);
 $('#timing').textContent=upcoming?upcoming[1]:'The letters are open';
 if(!upcoming){$('.clock').innerHTML='<a href="#letter" class="under">Read your letter on Discord</a>';return}
 let t=Math.ceil((upcoming[0]-now)/1000);
 $('.clock').innerHTML=[Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map((n,i)=>'<div class="unit"><span class="num">'+String(n).padStart(2,'0')+'</span><span class="small">'+['Days','Hours','Mins','Secs'][i]+'</span></div>').join('');
}
tick();setInterval(tick,1000);
document.querySelectorAll('.copy').forEach(b=>{
 const val=b.textContent,feedback=document.createElement('span');
 feedback.textContent='Copy';feedback.setAttribute('aria-live','polite');b.append(feedback);
 let timer;
 b.onclick=async()=>{
  try{await navigator.clipboard.writeText(val);feedback.textContent='Copied!'}
  catch{const range=document.createRange();range.selectNodeContents(b.firstChild);getSelection().removeAllRanges();getSelection().addRange(range);feedback.textContent='Select & copy'}
  clearTimeout(timer);timer=setTimeout(()=>feedback.textContent='Copy',2200)
 }
});
const colors={o:'#ee8042',a:'#ffbf61',g:'#51997c',G:'#2d6654',r:'#c43e46',R:'#ff6d57',w:'#ffefd2',b:'#a15e3c',l:'#dcb189',d:'#37212b',y:'#ffdb63',s:'#a5bdcc',t:'#fff9ad'};
const designs=[
['Fox in a scarf','o.......o/oo.....oo/owo...owo/owooooowo/ooooooooo/wodooodow/wwwwdwwww/.wwwwwww./.RRRRRRR./..rrrrrr./......RR.'.replaceAll(' ','')],
['Pine candle','....y..../...aya.../...tya.../....d..../..wwwww../..wlwwl../..wllwl../..wllll../g.wllll.g/.gggrggg./ggGrrrGgg'],
['Cinnamon cocoa','..w..w.../.w..w..../..w..w.../wwwwwww../wbbwwbw../rrrrrrrww/rRRRRRr.w/rRwwRRrww/rRRRRRr../.rrrrr.../llllllll.'],
['Gingerbread fox','.b.....b./.bb...bb./.bwbb bwb./.bbbbbbb./.bwbbbwb./..bb wbb../...rrr.../.bbbbbbb./b.bbwbb.b/..bbbbb../..bb.bb..'.replaceAll(' ','')],
['Woolly scarf','...RRRRR./..RrrrrrR/..Rr...rR/..Rr...rR/.RRRRRRrr/rrwwrrwwr/.rrrrrrr./.Rw..Rw../.RR..RR../.ww..ww../.rr..rr..'],
['Silver bell','....a..../...sss.../..swwws../.swwwwss./.swwwwss./.swwwwss./.swwwwss./swwwwwwss/sssssssss/...aya.../....a....'],
['Snowy owl','w.......w/ww.....ww/wwwwwwwww/swyywyyws/swdywydws/swwwa wwws/swwwwwwws/sswlslwss/sswwwwwss/.sswwwss./..aa.aa..'.replaceAll(' ','')],
['Treetop star','....y..../....t..../...yty.../...yty.../yyytttyyy/.ayyyyya./..ayyya../..yyayy../.yaa.aay./.a.....a.'],
['Tiny fir','....y..../...yty.../....g..../...ggg.../..grgyg../...GgG.../..gyggg../.ggggrgg./..GgggG../ggyrgggyg/...bbb...']
];
for(const [name,pattern] of designs){
 let pixels='';
 pattern.split('/').forEach((row,y)=>[...row].forEach((c,x)=>{if(colors[c])pixels+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+colors[c]+'"/>'}));
 $('.items').insertAdjacentHTML('beforeend','<div class="item"><svg viewBox="-1 0 11 11" shape-rendering="crispEdges" aria-hidden="true">'+pixels+'</svg>'+name+'</div>')
}

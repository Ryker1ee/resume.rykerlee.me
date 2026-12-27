/* Home page: switcher, experience timeline, coursework */

/* Switcher. Sources are built from HIGHLIGHTS: the newest replay clip of each
   sport (up to three) plus the newest camera clip, so new clips appear here
   without editing the page. */
(function(){
  var H=window.HIGHLIGHTS||[], pgm=document.getElementById('pgm'), bar=document.getElementById('sources');
  var kind=function(c){return c.sport.replace(/^(Men|Women)'s /,'');}, seen={}, picks=[];
  H.forEach(function(c){ if(c.yt&&c.role==='Replay Comp'&&!seen[kind(c)]&&picks.length<3){ seen[kind(c)]=1; picks.push(c); } });
  var cam=H.find(function(c){return c.yt&&c.role==='Camera Comp';}); if(cam) picks.push(cam);
  var lab=bar.querySelector('[data-view="lab"]');
  picks.forEach(function(c,n){
    var i=clipInfo(c), v=document.createElement('div'), b=document.createElement('button');
    v.className='view clip-view'; v.id='view-clip'+n; v.hidden=true;
    v.innerHTML='<div class="view-text"><h2>'+esc(i.match)+'</h2><p>'+esc(c.desc)+'</p><p>'+esc(c.venue)+'</p><a href="highlights.html">See all '+H.length+' clips</a></div><div class="view-pic">'+clipFrame(c,true)+'</div>';
    pgm.appendChild(v);
    b.type='button'; b.className='src'; b.dataset.view='clip'+n; b.setAttribute('aria-pressed','false');
    b.innerHTML='<span class="thumb"><img src="https://i.ytimg.com/vi/'+encodeURIComponent(c.yt)+'/mqdefault.jpg" alt=""></span><span class="name">'+esc(kind(c)+(c===cam?' camera':' replay'))+'</span>';
    bar.insertBefore(b,lab);
  });
  document.getElementById('labView').appendChild(document.getElementById('labmap').cloneNode(true)).removeAttribute('id');
  bar.hidden=false; document.getElementById('hint').hidden=false;
  bar.addEventListener('click',function(e){
    var b=e.target.closest('.src'); if(!b||b.getAttribute('aria-pressed')==='true') return;
    bar.querySelectorAll('.src').forEach(function(x){x.setAttribute('aria-pressed',String(x===b));});
    pgm.querySelectorAll('.view').forEach(function(v){
      v.hidden = v.id!=='view-'+b.dataset.view;
      var f=v.hidden&&v.querySelector('iframe'); /* cutting away stops the clip */
      if(f){ v.querySelector('.view-pic').innerHTML=clipFrame(picks[+v.id.replace('view-clip','')],true); }
    });
    var r=pgm.getBoundingClientRect(); if(r.top<0) pgm.scrollIntoView();
  });
})();

/* Timeline: months since January 2023. Current jobs run to today. */
(function(){
  var d=new Date(), total=(d.getFullYear()-2023)*12+d.getMonth()+1, h='';
  document.documentElement.style.setProperty('--total',total);
  for(var y=2023;y<=d.getFullYear();y++) if(total-(y-2023)*12>=4) h+='<span style="--s:'+(y-2023)*12+'">'+y+'</span>';
  document.querySelectorAll('.years').forEach(function(e){e.innerHTML=h;});
})();

/* Coursework */
(function(){
  var C=window.COURSES||[], cats=['All','Major','Minor','General Education'], active='All';
  var list=document.getElementById('courseList'), fil=document.getElementById('courseFilters');
  var note={upcoming:'starts next',in_progress:'in progress'}, order={Spring:1,Summer:2,Fall:3};
  var key=function(t){var p=t.split(' ');return p[1]*10+order[p[0]];};
  document.getElementById('courseStat').textContent=C.filter(function(c){return c.status==='completed';}).length+' courses completed so far.';
  function render(){
    var rows=C.filter(function(c){return active==='All'||c.category===active;});
    var terms=rows.map(function(c){return c.term;}).filter(function(v,i,a){return a.indexOf(v)===i;}).sort(function(a,b){return key(b)-key(a);});
    list.innerHTML=terms.map(function(t){
      var cs=rows.filter(function(c){return c.term===t;}), n=note[cs[0].status];
      return '<div class="term"><h3>'+esc(t)+(n?' <span>('+n+')</span>':'')+'</h3><ul>'+cs.map(function(c){return '<li><span class="code">'+esc(c.code)+'</span><span>'+esc(c.title)+'</span></li>';}).join('')+'</ul></div>';
    }).join('');
    fil.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.textContent===active));});
  }
  fil.innerHTML=cats.map(function(c){return '<button type="button">'+c+'</button>';}).join('');
  fil.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;active=b.textContent;render();});
  render();
})();

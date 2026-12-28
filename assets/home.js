/* Home page: clip strip and coursework */

/* The newest replay clip of three different sports, taken from HIGHLIGHTS */
(function(){
  var H=window.HIGHLIGHTS||[], seen={};
  var picks=H.filter(function(c){ var k=c.sport.replace(/^(Men|Women)'s /,''); if(c.role!=='Replay Comp'||seen[k]) return false; seen[k]=1; return true; }).slice(0,3);
  document.getElementById('strip').innerHTML=picks.map(function(c){return clipButton(c,true);}).join('');
  document.getElementById('allClips').textContent='See all '+H.length+' clips';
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

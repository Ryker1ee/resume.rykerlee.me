/* Shared by index.html and highlights.html */
(function(){ var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear(); })();
window.esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };

/* A clip button. "Team vs Team · Sport · Camera N" is split into its parts. */
window.clipButton = function(c, big){
  var p=c.title.split(' \u00b7 '), job=c.role==='Camera Comp' ? (p[2]||'Camera') : (c.gear?'replay on '+c.gear:'replay');
  var img=c.yt ? 'https://i.ytimg.com/vi/'+encodeURIComponent(c.yt)+(big?'/maxresdefault.jpg':'/mqdefault.jpg') : (c.poster||'');
  return '<button type="button" class="clip-btn" data-clip="'+window.HIGHLIGHTS.indexOf(c)+'">'+(img?'<img src="'+esc(img)+'" alt="" loading="lazy" decoding="async">':'')+
    '<span class="play"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3l16 9-16 9z"/></svg></span>'+
    '<span class="cap"><b>'+esc(p[0])+'</b><span>'+esc(c.sport+', '+job)+'</span><span>'+esc(c.venue+', '+c.date)+'</span></span></button>';
};

/* Clips play in a dialog. Closing it (button, Esc, click outside) stops the video. */
(function(){
  var d=document.createElement('dialog'); d.className='player';
  d.innerHTML='<div class="player-bar"><span></span><button type="button">Close</button></div><div class="screen"></div>';
  document.body.appendChild(d);
  var name=d.querySelector('span'), screen=d.querySelector('.screen');
  document.addEventListener('click', function(e){
    var b=e.target.closest('[data-clip]'); if(!b) return;
    var c=window.HIGHLIGHTS[b.dataset.clip], v;
    if(c.yt){
      v=document.createElement('iframe');
      v.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(c.yt)+'?autoplay=1&rel=0';
      v.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; v.allowFullscreen=true;
    } else { v=document.createElement('video'); v.src=c.mp4; v.controls=v.autoplay=true; }
    v.title=name.textContent=c.title; d.setAttribute('aria-label',c.title);
    screen.replaceChildren(v); d.showModal();
  });
  d.addEventListener('click', function(e){ if(e.target===d||e.target.tagName==='BUTTON') d.close(); });
  d.addEventListener('close', function(){ screen.replaceChildren(); });
})();

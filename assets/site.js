/* Theme toggle (the initial theme is set inline in <head> to avoid a flash) */
(function(){
  var root=document.documentElement, btn=document.getElementById('themeToggle');
  function sync(){
    var d=root.dataset.theme==='dark', m=document.querySelector('meta[name="theme-color"]');
    if(btn) btn.setAttribute('aria-label', d?'Switch to light mode':'Switch to dark mode');
    if(m) m.content = d ? '#0E2B32' : '#D8E0DD';
  }
  if(btn) btn.addEventListener('click', function(){
    root.dataset.theme = root.dataset.theme==='dark' ? 'light' : 'dark';
    try{ localStorage.setItem('theme', root.dataset.theme); }catch(e){}
    sync();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e){
    var saved=null; try{ saved=localStorage.getItem('theme'); }catch(_){}
    if(!saved){ root.dataset.theme = e.matches?'dark':'light'; sync(); }
  });
  sync();
  var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();
})();

/* Shared clip helpers (index + highlights) */
window.esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
/* "Team vs Team · Sport · Camera N" -> its parts */
window.clipInfo = function(c){
  var p=c.title.split(' \u00b7 ');
  return {match:p[0], job:c.role==='Camera Comp' ? (p[2]||'Camera') : (c.gear?'Replay on '+c.gear:'Replay')};
};
window.clipFrame = function(c, big){
  if(c.yt) return '<div class="frame"><img src="https://i.ytimg.com/vi/'+encodeURIComponent(c.yt)+(big?'/maxresdefault.jpg':'/mqdefault.jpg')+'" alt="" loading="lazy" decoding="async"><button type="button" class="play" data-yt="'+esc(c.yt)+'" aria-label="Play: '+esc(c.title)+'"><span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3l16 9-16 9z"/></svg></span></button></div>';
  if(c.mp4) return '<div class="frame"><video controls preload="none"'+(c.poster?' poster="'+esc(c.poster)+'"':'')+' src="'+esc(c.mp4)+'"></video></div>';
  return '<div class="frame"></div>';
};
document.addEventListener('click', function(e){
  var b=e.target.closest('.play[data-yt]'); if(!b) return;
  var f=b.closest('.frame'), i=document.createElement('iframe');
  i.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.yt)+'?autoplay=1&rel=0';
  i.title=b.getAttribute('aria-label').replace(/^Play: /,'');
  i.allow='autoplay; encrypted-media; picture-in-picture; fullscreen'; i.allowFullscreen=true;
  f.replaceChildren(i); i.focus();
});

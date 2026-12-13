/* Theme toggle (the initial theme is set inline in <head> to avoid a flash) */
(function(){
  var root=document.documentElement, btn=document.getElementById('themeToggle');
  function label(){ if(btn){ var d=root.dataset.theme==='dark'; btn.setAttribute('aria-label', d?'Switch to light mode':'Switch to dark mode'); btn.setAttribute('aria-pressed', d?'true':'false'); } }
  function meta(){ var m=document.querySelector('meta[name="theme-color"]'); if(m) m.content = root.dataset.theme==='dark' ? '#0D0F13' : '#FFFFFF'; }
  if(btn) btn.addEventListener('click', function(){
    root.dataset.theme = root.dataset.theme==='dark' ? 'light' : 'dark';
    try{ localStorage.setItem('theme', root.dataset.theme); }catch(e){}
    label(); meta();
  });
  if(window.matchMedia) window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(e){
    var saved=null; try{ saved=localStorage.getItem('theme'); }catch(_){}
    if(!saved){ root.dataset.theme = e.matches?'dark':'light'; label(); meta(); }
  });
  label(); meta();
  var y=document.getElementById('yr'); if(y) y.textContent=new Date().getFullYear();
})();

/* Shared clip rendering (index + highlights) */
window.esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
window.clipFrame = function(c){
  if(c.yt) return '<div class="frame"><img src="https://i.ytimg.com/vi/'+encodeURIComponent(c.yt)+'/hqdefault.jpg" alt="" loading="lazy" decoding="async"><button class="play" data-yt="'+esc(c.yt)+'" aria-label="Play: '+esc(c.title)+'"><span><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 3 21 12 6 21 6 3"/></svg></span></button></div>';
  if(c.mp4) return '<div class="frame"><video controls preload="none"'+(c.poster?' poster="'+esc(c.poster)+'"':'')+' src="'+esc(c.mp4)+'"></video></div>';
  return '<div class="frame"></div>';
};
window.clipTags = function(c){
  return '<div class="tags"><span class="t role">'+esc(c.role)+'</span>'+(c.gear?'<span class="t gear">'+esc(c.gear)+'</span>':'')+'<span class="t">'+esc(c.venue)+'</span><span class="t">'+esc(c.sport)+'</span><span class="t">'+esc(c.date)+'</span></div>';
};
document.addEventListener('click', function(e){
  var b=e.target.closest('.play[data-yt]'); if(!b) return;
  var f=b.closest('.frame');
  f.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(b.dataset.yt)+'?autoplay=1&rel=0" title="'+b.getAttribute('aria-label').replace(/^Play: /,'').replace(/"/g,'&quot;')+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
});

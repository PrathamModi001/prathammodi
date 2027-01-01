// pinned captions fade out as they unpin, so they never slide across the picture
const caps=[...document.querySelectorAll('.in')];
(function f(){const H=innerHeight;for(const c of caps){const t=c.getBoundingClientRect().top,o=Math.max(0,1-Math.abs(t)/(H*.16));c.style.opacity=o;c.style.visibility=o?'visible':'hidden'}requestAnimationFrame(f)})();

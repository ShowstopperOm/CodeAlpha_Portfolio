document.getElementById('yr').textContent = new Date().getFullYear();

// Typing effect in the hero code card
var lines = [
  '<span class="c">// hello.c</span>',
  '<span class="k">#include</span> <span class="s">&lt;stdio.h&gt;</span>',
  '',
  '<span class="k">int</span> <span class="f">main</span>(<span class="k">void</span>) {',
  '    <span class="f">printf</span>(<span class="s">"Hi, I\'m Hari Om Pandey.\\n"</span>);',
  '    <span class="f">printf</span>(<span class="s">"BCA @ PSIT, Kanpur.\\n"</span>);',
  '    <span class="k">return</span> 0;',
  '}'
];
var el = document.getElementById('typed');
var html = lines.join('\n');
var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduce) { el.innerHTML = html; }
else {
  // type character by character but keep HTML tags intact
  var i = 0, out = '';
  (function tick(){
    if (i >= html.length) { el.innerHTML = out + '<span class="caret"></span>'; return; }
    if (html[i] === '<') { var j = html.indexOf('>', i); out += html.slice(i, j + 1); i = j + 1; tick(); return; }
    if (html[i] === '&') { var k = html.indexOf(';', i); out += html.slice(i, k + 1); i = k + 1; }
    else { out += html[i++]; }
    el.innerHTML = out + '<span class="caret"></span>';
    setTimeout(tick, 22);
  })();
}

// Certificates slideshow: arrows, dots, auto-play (pauses on hover/focus)
(function(){
  var track = document.getElementById('track');
  var slides = track.children, n = slides.length, cur = 0;
  var dots = document.getElementById('dots');
  for (var d = 0; d < n; d++) {
    (function(idx){
      var b = document.createElement('button');
      b.setAttribute('aria-label', 'Go to certificate ' + (idx + 1));
      b.onclick = function(){ go(idx); };
      dots.appendChild(b);
    })(d);
  }
  function mark(){ for (var i = 0; i < n; i++) dots.children[i].setAttribute('aria-current', i === cur); }
  function go(i){
    cur = (i + n) % n;
    var s = slides[cur];
    track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.clientWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    mark();
  }
  document.getElementById('prev').onclick = function(){ go(cur - 1); };
  document.getElementById('next').onclick = function(){ go(cur + 1); };
  var timer = null;
  function start(){ if (!reduce) timer = setInterval(function(){ go(cur + 1); }, 4500); }
  function stop(){ clearInterval(timer); }
  var box = document.getElementById('show');
  box.addEventListener('mouseenter', stop); box.addEventListener('mouseleave', start);
  box.addEventListener('focusin', stop); box.addEventListener('focusout', start);
  mark(); start();
})();

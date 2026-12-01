var FRIEND = "my friend";
var FROM = "Your friend ❤️";
var LINES = [
  "Congratulations! I'm so happy for you, you deserve every bit of this 🎉",
  "I'm so proud of you, and I can't wait to see everything that comes next.",
  "No matter what, I'm always in your corner. ❤️"
];

var env = document.getElementById('envInner');
var btn = document.getElementById('env');
var opened = false, total = 0;

function floatHeart(emoji, x){
  var h = document.createElement('div');
  h.className = 'heart';
  h.textContent = emoji || ['💖','💗','💕','❤️','🌸'][Math.floor(Math.random()*5)];
  h.style.left = (x != null ? x : Math.random()*100) + 'vw';
  h.style.fontSize = (18 + Math.random()*26) + 'px';
  h.style.animationDuration = (4 + Math.random()*4) + 's';
  document.body.appendChild(h);
  setTimeout(function(){ h.remove(); }, 9000);
}
var ambient = setInterval(function(){ floatHeart(); }, 700);

function confetti(){
  var colors = ['#e0457b','#f2b84b','#7a5cff','#35c4a0','#ff8fb1'];
  for(var i=0;i<70;i++){
    var c = document.createElement('div');
    c.style.cssText = 'position:fixed;top:-10px;z-index:9;pointer-events:none;width:9px;height:14px;border-radius:2px;background:'+colors[i%5]+';left:'+Math.random()*100+'vw';
    document.body.appendChild(c);
    var dx = (Math.random()-.5)*200, dur = 2000 + Math.random()*1800;
    c.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+dx+'px,'+(window.innerHeight+40)+'px) rotate('+(Math.random()*720)+'deg)',opacity:.9}],{duration:dur,easing:'ease-in'});
    (function(el){ setTimeout(function(){ el.remove(); }, dur); })(c);
  }
}

function type(el, text, done){
  var i = 0;
  (function step(){
    el.textContent = text.slice(0, i++);
    if(i <= text.length) setTimeout(step, 35); else if(done) done();
  })();
}

btn.addEventListener('click', function(){
  if(opened) return;
  opened = true;
  env.classList.add('open');
  for(var i=0;i<12;i++) setTimeout(function(){ floatHeart('💖'); }, i*90);
  setTimeout(function(){
    document.getElementById('intro').style.display = 'none';
    var card = document.getElementById('card');
    card.style.display = 'block';
    confetti();
    document.getElementById('title').textContent = 'Dear ' + FRIEND + ' 💖';
    document.getElementById('sign').textContent = '— ' + FROM;
    type(document.getElementById('msg1'), LINES[0], function(){
      type(document.getElementById('msg2'), LINES[1], function(){
        type(document.getElementById('msg3'), LINES[2], function(){ confetti(); showNext(); });
      });
    });
  }, 1500);
});

document.getElementById('reactions').addEventListener('click', function(e){
  var b = e.target.closest('button');
  if(!b) return;
  total++;
  document.getElementById('count').textContent = 'Sent ' + total + (total === 1 ? ' reaction 💕' : ' reactions 💕');
  for(var i=0;i<6;i++) floatHeart(b.dataset.e, 20 + Math.random()*60);
});
var REASONS = [
  'You make every room feel lighter the second you walk in. ☀️',
  'You show up for people, even when it’s inconvenient. 🤝',
  'Your laugh is the best sound, and it’s contagious. 😂',
  'You work harder than anyone gives you credit for. 💪',
  'You’re honest with me, and kind about it. 💕'
];
var FINAL = 'This is only the beginning. Whatever comes next, I’ll be cheering the loudest. Love you, always. 💖';

function makeCard(html){
  var c = document.createElement('div');
  c.className = 'card';
  c.style.display = 'block';
  c.innerHTML = html;
  document.querySelector('.stage').appendChild(c);
  return c;
}
function nextBtn(label, fn){
  var b = document.createElement('button');
  b.className = 'next';
  b.textContent = label;
  b.onclick = fn;
  return b;
}
function showNext(){
  var card = document.getElementById('card');
  card.appendChild(nextBtn('Keep going 💌', function(){
    card.style.display = 'none';
    showReasons();
  }));
}
function showReasons(){
  var c = makeCard('<h2>Why you’re amazing 🌟</h2><ul class="reasons"></ul>');
  var ul = c.querySelector('ul');
  REASONS.forEach(function(t, i){
    var li = document.createElement('li');
    li.textContent = t;
    ul.appendChild(li);
    setTimeout(function(){ li.classList.add('in'); floatHeart('💗'); }, 500 + i*900);
  });
  setTimeout(function(){
    c.appendChild(nextBtn('One last surprise 🎁', function(){ c.remove(); showGift(); }));
  }, 500 + REASONS.length*900);
}
function showGift(){
  var c = makeCard('<h2>A little gift for you</h2><button class="gift" aria-label="Open the gift">🎁</button><p class="count" id="gh">Tap the box</p><p class="final" id="fin"></p>');
  var g = c.querySelector('.gift');
  g.onclick = function(){
    g.classList.add('opened');
    g.textContent = '🎉';
    document.getElementById('gh').remove();
    document.getElementById('fin').textContent = FINAL;
    confetti(); setTimeout(confetti, 600); setTimeout(confetti, 1200);
    for(var i=0;i<25;i++) setTimeout(function(){ floatHeart('💖'); }, i*80);
    c.appendChild(nextBtn('Read it all again 🔁', function(){ location.reload(); }));
  };
}
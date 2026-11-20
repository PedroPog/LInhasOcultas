gdjs.Intro_32LogoCode = {};
gdjs.Intro_32LogoCode.localVariables = [];
gdjs.Intro_32LogoCode.idToCallbackMap = new Map();
gdjs.Intro_32LogoCode.GDLogoEquipeObjects1= [];
gdjs.Intro_32LogoCode.GDLogoEquipeObjects2= [];
gdjs.Intro_32LogoCode.GDPlayerObjects1= [];
gdjs.Intro_32LogoCode.GDPlayerObjects2= [];
gdjs.Intro_32LogoCode.GDObstacleObjects1= [];
gdjs.Intro_32LogoCode.GDObstacleObjects2= [];
gdjs.Intro_32LogoCode.GDSensorObjects1= [];
gdjs.Intro_32LogoCode.GDSensorObjects2= [];
gdjs.Intro_32LogoCode.GDInterativoObjects1= [];
gdjs.Intro_32LogoCode.GDInterativoObjects2= [];
gdjs.Intro_32LogoCode.GDDialogBoxObjects1= [];
gdjs.Intro_32LogoCode.GDDialogBoxObjects2= [];
gdjs.Intro_32LogoCode.GDDialogTextObjects1= [];
gdjs.Intro_32LogoCode.GDDialogTextObjects2= [];
gdjs.Intro_32LogoCode.GDTransicaoObjects1= [];
gdjs.Intro_32LogoCode.GDTransicaoObjects2= [];
gdjs.Intro_32LogoCode.GDFadeObjects1= [];
gdjs.Intro_32LogoCode.GDFadeObjects2= [];
gdjs.Intro_32LogoCode.GDSombraObjects1= [];
gdjs.Intro_32LogoCode.GDSombraObjects2= [];
gdjs.Intro_32LogoCode.GDLuzLanternaObjects1= [];
gdjs.Intro_32LogoCode.GDLuzLanternaObjects2= [];
gdjs.Intro_32LogoCode.GDVigiaObjects1= [];
gdjs.Intro_32LogoCode.GDVigiaObjects2= [];
gdjs.Intro_32LogoCode.GDPontoRotaObjects1= [];
gdjs.Intro_32LogoCode.GDPontoRotaObjects2= [];
gdjs.Intro_32LogoCode.GDLuzVigiaObjects1= [];
gdjs.Intro_32LogoCode.GDLuzVigiaObjects2= [];
gdjs.Intro_32LogoCode.GDCameraObjects1= [];
gdjs.Intro_32LogoCode.GDCameraObjects2= [];
gdjs.Intro_32LogoCode.GDLuzCameraObjects1= [];
gdjs.Intro_32LogoCode.GDLuzCameraObjects2= [];
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects1= [];
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects2= [];
gdjs.Intro_32LogoCode.GDHudDesenhoObjects1= [];
gdjs.Intro_32LogoCode.GDHudDesenhoObjects2= [];
gdjs.Intro_32LogoCode.GDHudIconeObjects1= [];
gdjs.Intro_32LogoCode.GDHudIconeObjects2= [];
gdjs.Intro_32LogoCode.GDHudTextoObjects1= [];
gdjs.Intro_32LogoCode.GDHudTextoObjects2= [];
gdjs.Intro_32LogoCode.GDHudTextoPObjects1= [];
gdjs.Intro_32LogoCode.GDHudTextoPObjects2= [];
gdjs.Intro_32LogoCode.GDMiniMapaObjects1= [];
gdjs.Intro_32LogoCode.GDMiniMapaObjects2= [];
gdjs.Intro_32LogoCode.GDMiniMarcaObjects1= [];
gdjs.Intro_32LogoCode.GDMiniMarcaObjects2= [];
gdjs.Intro_32LogoCode.GDMiniTextoObjects1= [];
gdjs.Intro_32LogoCode.GDMiniTextoObjects2= [];


gdjs.Intro_32LogoCode.userFunc0x21b02a8 = function GDJSInlineCode(runtimeScene) {
"use strict";
/*
 * Linhas Ocultas - Controle mobile (gamepad na tela)
 * Envia as teclas direto para o InputManager do GDevelop (sem mexer nos eventos do jogo).
 * Só aparece em dispositivos com toque. Para testar no PC: adicione ?mobile=1 na URL.
 * Embutido no projeto GDevelop (evento JavaScript na cena "Intro Logo") via mobile/embed-in-project.py.
 * Recebe `runtimeScene` do evento JavaScript.
 */
(function (runtimeScene) {
  'use strict';
  if (window.__mcStarted) return;
  window.__mcStarted = true;
  var gdGame = runtimeScene.getGame();
  window.__game = gdGame;

  var params = new URLSearchParams(location.search);
  var isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;

  // ---------- Pergunta inicial: Mobile ou PC ----------
  // O index.html chama window.__whenModeChosen(iniciarJogo): o jogo (e a logo) só começa após a escolha.
  // ?mobile=1 ou ?mobile=0 na URL pula a pergunta.
  var chosen = false;
  var paused = null; // estado guardado enquanto a pergunta está aberta
  // Segura tempo da cena e sons (música da intro) até o jogador escolher
  function holdGame() {
    var tm = runtimeScene.getTimeManager ? runtimeScene.getTimeManager() : null;
    var sm = gdGame.getSoundManager();
    paused = { tm: tm, scale: tm ? tm.getTimeScale() : 1, sm: sm, queue: [], orig: {} };
    if (tm) tm.setTimeScale(0);
    ['playMusic', 'playMusicOnChannel', 'playSound', 'playSoundOnChannel'].forEach(function (fn) {
      if (typeof sm[fn] !== 'function') return;
      paused.orig[fn] = sm[fn];
      sm[fn] = function () { paused.queue.push([fn, arguments]); };
    });
  }
  function releaseGame() {
    if (!paused) return;
    var p = paused; paused = null;
    Object.keys(p.orig).forEach(function (fn) { p.sm[fn] = p.orig[fn]; });
    if (p.tm) p.tm.setTimeScale(p.scale || 1);
    p.queue.forEach(function (q) { p.orig[q[0]].apply(p.sm, q[1]); });
  }
  function finish(mode) {
    chosen = true;
    if (mode === 'mobile') initControls();
    var m = document.getElementById('mc-ask'); if (m) m.remove();
    releaseGame();
  }
  function ask() {
    var last = null; try { last = localStorage.getItem('lo_mode'); } catch (_) {}
    if (!last) last = isTouch ? 'mobile' : 'pc';
    var st = document.createElement('style');
    st.textContent =
      '#mc-ask{position:fixed;inset:0;z-index:20000;background:#000;color:#fff;display:flex;flex-direction:column;' +
      'align-items:center;justify-content:center;font-family:sans-serif;text-align:center;padding:16px;gap:18px;touch-action:manipulation}' +
      '#mc-ask h1{font-size:clamp(18px,4vw,28px);margin:0;font-weight:600}' +
      '#mc-ask .row{display:flex;gap:18px;flex-wrap:wrap;justify-content:center}' +
      '#mc-ask button{width:clamp(130px,30vw,220px);padding:18px 10px;border-radius:14px;border:2px solid #444;background:#1b1b1f;' +
      'color:#fff;font-size:clamp(15px,3vw,20px);font-weight:700;cursor:pointer}' +
      '#mc-ask button small{display:block;font-weight:400;font-size:.65em;opacity:.7;margin-top:6px}' +
      '#mc-ask button.sel{border-color:#d4a017;box-shadow:0 0 14px #d4a01788}' +
      '#mc-ask button:active{filter:brightness(1.4)}';
    document.head.appendChild(st);
    var box = document.createElement('div');
    box.id = 'mc-ask';
    box.innerHTML = '<h1>Como você quer jogar?</h1><div class="row">' +
      '<button data-m="pc" class="' + (last === 'pc' ? 'sel' : '') + '">🖥️ PC<small>Teclado e mouse</small></button>' +
      '<button data-m="mobile" class="' + (last === 'mobile' ? 'sel' : '') + '">📱 Mobile<small>Controle na tela</small></button></div>';
    document.body.appendChild(box);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var mode = b.getAttribute('data-m');
      try { localStorage.setItem('lo_mode', mode); } catch (_) {}
      finish(mode);
      if (mode === 'mobile' && window.__mcEnterFs) window.__mcEnterFs(); // ainda dentro do gesto do toque
    });
  }
  if (params.get('mobile') === '1') finish('mobile');
  else if (params.get('mobile') === '0') finish('pc');
  else { holdGame(); ask(); }

  function initControls() {

  // ---------- Teclas (keyCode, location) ----------
  var K = {
    Up: [38, 0], Down: [40, 0], Left: [37, 0], Right: [39, 0],
    Space: [32, 0], Return: [13, 0], Esc: [27, 0], Tab: [9, 0], Shift: [16, 1],
    M: [77, 0], H: [72, 0], E: [69, 0], Q: [81, 0], F: [70, 0],
    T: [84, 0], R: [82, 0], O: [79, 0], C: [67, 0], N: [78, 0]
  };

  // ---------- Perfis por cena ----------
  // a/b/x/y = botões da direita (rótulo + tecla). dpad = mostra direcional.
  // select/start = botões centrais. full = modo tela total (puzzle).
  var WORLD = {
    dpad: true, full: false,
    a: ['A', 'Space'], b: ['B', 'Shift', 'hold'], x: ['X', 'E'], y: ['Y', 'H'],
    select: ['MAPA', 'M'], start: ['MENU', 'Esc']
  };
  var NONE = { dpad: false, full: true, start: ['SAIR', 'Esc'] };
  var PROFILES = {
    'Puzzle PontoFuga':      { dpad: true,  full: true,  a: ['CONFIRMAR', 'Return'], b: ['PRECISO', 'Shift', 'hold'], start: ['SAIR', 'Esc'] },
    'Puzzle Impressionismo': { dpad: true,  full: true,  a: ['CONFIRMAR', 'Return'], b: ['FINO', 'Shift', 'hold'], start: ['SAIR', 'Esc'] },
    'Puzzle Barroco':        { dpad: true,  full: true,  a: ['CONFIRMAR', 'Return'], start: ['SAIR', 'Esc'] },
    'Puzzle ArteModerna':    { dpad: true,  full: true,  a: ['CONFIRMAR', 'Return'], b: ['FINO', 'Shift', 'hold'],
                               x: ['GIRAR +', 'E'], y: ['GIRAR -', 'Q'],
                               l: ['ESPELHO', 'F'], r: ['TAM +', 'T', 'hold'], r2: ['TAM -', 'R', 'hold'],
                               select: ['TRANSP', 'O'], start: ['SAIR', 'Esc'] },
    'Puzzle ArteSacra':      { dpad: true,  full: true,  a: ['CONFIRMAR', 'Return'], x: ['REVER', 'Tab'], y: ['DICA', 'H'], start: ['SAIR', 'Esc'] },
    'Puzzle Esculturas':     { dpad: true,  full: true,  a: ['CINZEL', 'C'], b: ['RESET', 'R'], x: ['GIRAR +', 'E'], y: ['GIRAR -', 'Q'],
                               l: ['DICA', 'H'], start: ['SAIR', 'Esc'] },
    'Puzzle Criptex':        { dpad: true,  full: true,  a: ['ABRIR', 'Return'], x: ['CADERNO', 'N'], y: ['DICA', 'H'], start: ['SAIR', 'Esc'] },
    'Puzzle BrasaoEntrada':  { dpad: true,  full: true,  a: ['CONFIRMAR', 'Space'], x: ['FOLHETO', 'C'], start: ['SAIR', 'Esc'] },
    'Puzzle Pentimento':     { dpad: true,  full: true,  a: ['SOLVENTE', 'Space', 'hold'], start: ['SAIR', 'Esc'] },
    'Puzzle Registro':       { dpad: true,  full: true,  a: ['MARCAR', 'Space'], x: ['CONFERIR', 'Return'], start: ['SAIR', 'Esc'] },
    'Combate Vigia':         { dpad: true,  full: true,  a: ['AÇÃO', 'Space', 'hold'], x: ['CONFIRMAR', 'Return'] },
    'Combate Camera':        { dpad: true,  full: true,  a: ['AÇÃO', 'Space', 'hold'], x: ['CONFIRMAR', 'Return'] },
    'Intro Logo':            { dpad: false, full: false },
    'Narrativa':             { dpad: true,  full: false, a: ['AVANÇAR', 'Return'] },
    'Menu Principal':        { dpad: true,  full: false, a: ['OK', 'Return'], start: ['VOLTAR', 'Esc'] }
  };

  // ---------- CSS ----------
  var css = document.createElement('style');
  css.textContent = [
    '#mc{position:fixed;inset:0;z-index:9999;pointer-events:none;font-family:sans-serif;',
    '  -webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;',
    '  padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}',
    '#mc *{touch-action:none;-webkit-tap-highlight-color:transparent;box-sizing:border-box}',
    '#mc.hidden{display:none}',
    '#mc .el{position:absolute;pointer-events:auto;opacity:var(--op,.55);transition:opacity .2s}',
    '#mc.full{--op:.32}',
    '#mc .el.on{opacity:.95}',
    '#mc .el.off{display:none}',
    // D-pad
    '#mc-dpad{left:calc(14px + env(safe-area-inset-left));bottom:calc(16px + env(safe-area-inset-bottom));',
    '  width:var(--dp,150px);height:var(--dp,150px)}',
    '#mc-dpad i{position:absolute;background:#2b2b2f;border:2px solid #111;transition:background .06s}',
    '#mc-dpad i.h{left:0;right:0;top:33.3%;height:33.4%;border-radius:10px}',
    '#mc-dpad i.v{top:0;bottom:0;left:33.3%;width:33.4%;border-radius:10px}',
    '#mc-dpad i.c{left:33.3%;top:33.3%;width:33.4%;height:33.4%;border:0;z-index:2}',
    '#mc-dpad b{position:absolute;color:#aaa;font-size:16px;z-index:3;pointer-events:none}',
    '#mc-dpad.up i.v,#mc-dpad.down i.v,#mc-dpad.left i.h,#mc-dpad.right i.h{background:#555}',
    // Botões de ação (rombo ABXY)
    '#mc-face{right:calc(14px + env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom));',
    '  width:var(--fb,170px);height:var(--fb,170px)}',
    '.mc-btn{position:absolute;display:flex;align-items:center;justify-content:center;border-radius:50%;',
    '  color:#fff;font-weight:700;font-size:13px;border:2px solid rgba(0,0,0,.6);',
    '  width:var(--bs,62px);height:var(--bs,62px);text-align:center;line-height:1;padding:2px}',
    '.mc-btn.press{transform:scale(.92);filter:brightness(1.4)}',
    '#mc-a{right:0;top:50%;margin-top:calc(var(--bs,62px)/-2);background:#c0392b}',
    '#mc-b{bottom:0;left:50%;margin-left:calc(var(--bs,62px)/-2);background:#d4a017}',
    '#mc-x{top:0;left:50%;margin-left:calc(var(--bs,62px)/-2);background:#2e5fd0}',
    '#mc-y{left:0;top:50%;margin-top:calc(var(--bs,62px)/-2);background:#2e9d4f}',
    // Gatilhos extras (ArteModerna: F, T, R)
    '#mc-l,#mc-r,#mc-r2{width:56px;height:36px;border-radius:12px;background:#444;top:calc(8px + env(safe-area-inset-top))}',
    '#mc-l{left:calc(14px + env(safe-area-inset-left))}',
    '#mc-r{right:calc(14px + env(safe-area-inset-right))}',
    '#mc-r2{right:calc(80px + env(safe-area-inset-right))}',
    // Select / Start
    '.mc-pill{position:absolute;height:28px;min-width:62px;padding:0 10px;border-radius:14px;background:#333;',
    '  color:#ddd;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;',
    '  border:2px solid #111;bottom:calc(12px + env(safe-area-inset-bottom))}',
    '#mc-select{left:50%;margin-left:-72px}',
    '#mc-start{left:50%;margin-left:8px}',
    '#mc.full #mc-start{margin-left:-72px}',
    '#mc.full #mc-select{margin-left:-148px}',
    // Tela cheia / ajuda
    // Botão de orientação (puzzles)
    '#mc-fs{bottom:calc(12px + env(safe-area-inset-bottom));left:50%;margin-left:8px;height:28px;padding:0 10px;border-radius:14px;',
    '  background:#333;color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;border:2px solid #111;white-space:nowrap}',
    '#mc-fs.off{display:none}',
    '#mc-toast{position:fixed;left:50%;top:40%;transform:translateX(-50%);z-index:10001;background:#000c;color:#fff;',
    '  padding:12px 18px;border-radius:12px;font:600 15px sans-serif;text-align:center;max-width:80vw;pointer-events:none;display:none}',
    // VERTICAL (retrato): jogo no topo, controles no painel de baixo
    '#mc.portrait{--op:.95;--dp:min(44vw,190px);--fb:min(46vw,200px);--bs:calc(var(--fb)*.36)}',
    '#mc.portrait.full{--op:.95}',
    '#mc.portrait .mc-btn{font-size:clamp(11px,3.2vw,15px)}',
    '#mc.portrait #mc-dpad{left:5vw;bottom:calc(5vh + env(safe-area-inset-bottom))}',
    '#mc.portrait #mc-face{right:5vw;bottom:calc(5vh + env(safe-area-inset-bottom))}',
    '#mc.portrait #mc-select,#mc.portrait #mc-start{bottom:auto;top:calc(var(--gh) + var(--st) + 14px)}',
    '#mc.portrait #mc-select,#mc.portrait.full #mc-select{margin-left:-116px}',
    '#mc.portrait #mc-start,#mc.portrait.full #mc-start{margin-left:-38px}',
    '#mc.portrait #mc-fs{top:calc(var(--gh) + var(--st) + 14px);margin-left:34px;height:28px;border-radius:14px;font-size:11px}',
    '#mc.portrait #mc-l,#mc.portrait #mc-r,#mc.portrait #mc-r2{top:calc(var(--gh) + var(--st) + 60px);width:64px;height:40px}',
    // Telas pequenas
    '@media (max-height:380px){#mc{--dp:120px;--fb:136px;--bs:50px}.mc-btn{font-size:11px}}'
  ].join('\n');
  document.head.appendChild(css);

  // ---------- DOM ----------
  var root = document.createElement('div');
  root.id = 'mc';
  root.innerHTML =
    '<div class="el" id="mc-dpad"><i class="h"></i><i class="v"></i><i class="c"></i>' +
    '<b style="left:46%;top:6%">▲</b><b style="left:46%;bottom:6%">▼</b>' +
    '<b style="left:7%;top:42%">◀</b><b style="right:7%;top:42%">▶</b></div>' +
    '<div class="el" id="mc-face">' +
      '<div class="mc-btn" id="mc-a"></div><div class="mc-btn" id="mc-b"></div>' +
      '<div class="mc-btn" id="mc-x"></div><div class="mc-btn" id="mc-y"></div></div>' +
    '<div class="el mc-btn" id="mc-l"></div><div class="el mc-btn" id="mc-r"></div><div class="el mc-btn" id="mc-r2"></div>' +
    '<div class="el mc-pill" id="mc-select"></div><div class="el mc-pill" id="mc-start"></div>' +
    '<div class="el" id="mc-fs">⤢ HORIZONTAL</div>';
  document.body.appendChild(root);
  var toast = document.createElement('div');
  toast.id = 'mc-toast';
  document.body.appendChild(toast);
  var toastT = null;
  function showToast(msg) {
    toast.textContent = msg; toast.style.display = 'block';
    clearTimeout(toastT); toastT = setTimeout(function () { toast.style.display = 'none'; }, 2600);
  }

  function $(id) { return document.getElementById(id); }

  // ---------- Envio de teclas ----------
  var held = {}; // nome -> contagem de fontes
  function game() { return gdGame; }
  function press(name) {
    held[name] = (held[name] || 0) + 1;
    if (held[name] === 1 && game()) game().getInputManager().onKeyPressed(K[name][0], K[name][1]);
  }
  function release(name) {
    if (!held[name]) return;
    held[name]--;
    if (held[name] === 0 && game()) game().getInputManager().onKeyReleased(K[name][0], K[name][1]);
  }
  function releaseAll() {
    Object.keys(held).forEach(function (n) { while (held[n]) release(n); });
  }
  function vibrate(ms) { if (navigator.vibrate) navigator.vibrate(ms || 8); }

  // ---------- Botões ----------
  var buttons = {}; // id -> {key, mode}
  function bindButton(id) {
    var el = $(id);
    var active = {}; // pointerId -> true
    var toggled = false;
    function down(e) {
      e.preventDefault(); e.stopPropagation();
      var b = buttons[id]; if (!b) return;
      try { el.setPointerCapture(e.pointerId); } catch (_) {}
      active[e.pointerId] = true;
      el.classList.add('press');
      vibrate();
      maybeFullscreen();
      if (b.mode === 'hold') {
        // Segurar: mantém enquanto pressionado
        press(b.key);
      } else {
        press(b.key);
        // Toque único: solta no próximo frame para JustPressed registrar
        setTimeout(function () { release(b.key); }, 60);
      }
    }
    function up(e) {
      e.preventDefault();
      if (!active[e.pointerId]) return;
      delete active[e.pointerId];
      if (Object.keys(active).length === 0) el.classList.remove('press');
      var b = buttons[id];
      if (b && b.mode === 'hold') release(b.key);
    }
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  ['mc-a', 'mc-b', 'mc-x', 'mc-y', 'mc-l', 'mc-r', 'mc-r2', 'mc-select', 'mc-start'].forEach(bindButton);

  // ---------- D-pad (8 direções, desliza o dedo) ----------
  (function () {
    var dp = $('mc-dpad');
    var cur = {}; // direções ativas
    var pid = null;
    function set(dirs) {
      ['Up', 'Down', 'Left', 'Right'].forEach(function (d) {
        var want = !!dirs[d];
        if (want && !cur[d]) { press(d); cur[d] = true; vibrate(5); }
        if (!want && cur[d]) { release(d); cur[d] = false; }
      });
      dp.classList.toggle('up', !!dirs.Up);
      dp.classList.toggle('down', !!dirs.Down);
      dp.classList.toggle('left', !!dirs.Left);
      dp.classList.toggle('right', !!dirs.Right);
    }
    function calc(e) {
      var r = dp.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      var dirs = {};
      var dead = 0.22, diag = 0.5; // zona morta e limiar de diagonal
      var len = Math.sqrt(dx * dx + dy * dy);
      if (len < dead) return dirs;
      var ax = Math.abs(dx) / len, ay = Math.abs(dy) / len;
      if (ax > diag) dirs[dx > 0 ? 'Right' : 'Left'] = true;
      if (ay > diag) dirs[dy > 0 ? 'Down' : 'Up'] = true;
      return dirs;
    }
    dp.addEventListener('pointerdown', function (e) {
      if (pid !== null) return;
      e.preventDefault(); e.stopPropagation();
      pid = e.pointerId;
      try { dp.setPointerCapture(pid); } catch (_) {}
      maybeFullscreen();
      set(calc(e));
    });
    dp.addEventListener('pointermove', function (e) {
      if (e.pointerId !== pid) return;
      e.preventDefault(); set(calc(e));
    });
    function end(e) {
      if (e.pointerId !== pid) return;
      pid = null; set({});
    }
    dp.addEventListener('pointerup', end);
    dp.addEventListener('pointercancel', end);
    dp.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    window.__mcDpadReset = function () { pid = null; set({}); };
  })();

  // ---------- Orientação e tela cheia ----------
  function isFs() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function isPortrait() { return window.innerHeight > window.innerWidth * 1.05; }
  function lockOrientation(type) {
    try {
      if (screen.orientation && screen.orientation.lock)
        return screen.orientation.lock(type).then(function () { return true; }, function () { return false; });
    } catch (_) {}
    return Promise.resolve(false);
  }
  function unlockOrientation() {
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (_) {}
  }
  function exitFs() {
    var f = document.exitFullscreen || document.webkitExitFullscreen;
    if (f && isFs()) { try { var p = f.call(document); if (p && p.catch) p.catch(function () {}); } catch (_) {} }
  }
  // Puzzle na horizontal: tela cheia + trava paisagem (se o aparelho permitir)
  function goLandscape() {
    var el = document.documentElement;
    var f = el.requestFullscreen || el.webkitRequestFullscreen;
    var done = function () {
      lockOrientation('landscape').then(function (ok) {
        if (!ok && isPortrait()) showToast('Gire o celular para a horizontal 📱↻');
      });
    };
    if (f) {
      try { var p = f.call(el); if (p && p.then) p.then(done, function () { done(); }); else done(); }
      catch (_) { done(); }
    } else done();
  }
  function goPortrait() {
    unlockOrientation();
    exitFs();
    lockOrientation('portrait').then(function () { unlockOrientation(); });
  }
  window.__mcEnterFs = function () { unlockOrientation(); };
  function maybeFullscreen() {}
  $('mc-fs').addEventListener('pointerdown', function (e) {
    e.preventDefault(); e.stopPropagation();
    if (isPortrait()) goLandscape(); else goPortrait();
  });

  // ---------- Layout vertical / horizontal ----------
  var probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;visibility:hidden;padding-top:env(safe-area-inset-top)';
  document.body.appendChild(probe);
  function layout() { try { layout2(); } catch (e) { console.error('MC layout: ' + (e && e.stack || e)); } }
  function layout2() {
    var portrait = isPortrait();
    var st = parseFloat(getComputedStyle(probe).paddingTop) || 0;
    var w = window.innerWidth, h = window.innerHeight;
    var gw = gdGame.getGameResolutionWidth(), gh = gdGame.getGameResolutionHeight();
    root.classList.toggle('portrait', portrait);
    var fsBtn = $('mc-fs');
    fsBtn.textContent = portrait ? '⤢ HORIZONTAL' : '⤡ VERTICAL';
    if (portrait) {
      var canvasH = Math.round(w * gh / gw);
      root.style.setProperty('--gh', canvasH + 'px');
      root.style.setProperty('--st', st + 'px');
      // jogo encostado no topo; resto da tela vira painel de controles
      var bottom = Math.max(0, h - st - canvasH);
      gdGame.getRenderer().setMargins(st, 0, bottom, 0);
    } else {
      gdGame.getRenderer().setMargins(0, 0, 0, 0);
    }
  }
  window.__mcLayout = function () { try { layout2(); return 'ok ' + root.className + ' ' + isPortrait(); } catch (e) { return 'ERR ' + e.stack; } };
  window.addEventListener('resize', layout);
  window.addEventListener('orientationchange', function () { setTimeout(layout, 150); });

  // ---------- Aplicação do perfil da cena ----------
  var profile = null, lastScene = null;
  var SLOTS = {
    'mc-a': 'a', 'mc-b': 'b', 'mc-x': 'x', 'mc-y': 'y',
    'mc-l': 'l', 'mc-r': 'r', 'mc-r2': 'r2', 'mc-select': 'select', 'mc-start': 'start'
  };

  function apply(name) {
    releaseAll();
    if (window.__mcDpadReset) window.__mcDpadReset();
    profile = PROFILES[name] || (name && /^(Puzzle|Combate)/.test(name) ? NONE : WORLD);
    $('mc-dpad').classList.toggle('off', !profile.dpad);
    $('mc-face').classList.toggle('off', !(profile.a || profile.b || profile.x || profile.y));
    root.classList.toggle('full', !!profile.full);
    $('mc-fs').classList.toggle('off', !profile.full);
    Object.keys(SLOTS).forEach(function (id) {
      var def = profile[SLOTS[id]];
      var el = $(id);
      if (!def) { el.classList.add('off'); delete buttons[id]; return; }
      el.classList.remove('off');
      el.textContent = def[0];
      buttons[id] = { key: def[1], mode: def[2] || 'tap' };
    });
    // O container #mc-face só esconde se nenhum botão; botões individuais ficam .off
    ['mc-a', 'mc-b', 'mc-x', 'mc-y'].forEach(function (id) {
      $(id).style.display = buttons[id] ? '' : 'none';
    });
    // Voltando ao mundo/menu: sai da horizontal forçada
    if (!profile.full && isFs()) goPortrait();
    layout();
  }

  // Menu Principal: sem controles além do toque
  function poll() {
    var g = game();
    var scene = g && g.getSceneStack && g.getSceneStack().getCurrentScene();
    var name = scene ? scene.getName() : null;
    if (name !== lastScene) {
      lastScene = name;
      apply(name);
      root.classList.toggle('hidden', name === null);
    }
  }
  setInterval(poll, 150);
  apply(null);
  layout();

  // Evita zoom/scroll/menus no celular
  ['gesturestart', 'dblclick'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false });
  });
  window.addEventListener('blur', releaseAll);
  document.addEventListener('visibilitychange', function () { if (document.hidden) releaseAll(); });
  }
})(runtimeScene);

};
gdjs.Intro_32LogoCode.eventsList0 = function(runtimeScene) {

{


gdjs.Intro_32LogoCode.userFunc0x21b02a8(runtimeScene);

}


};gdjs.Intro_32LogoCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.Intro_32LogoCode.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("LogoEquipe"), gdjs.Intro_32LogoCode.GDLogoEquipeObjects1);
{gdjs.evtTools.sound.playMusic(runtimeScene, "Trilhas/Trilha-equipe.wav", false, 100, 1);
}
{for(var i = 0, len = gdjs.Intro_32LogoCode.GDLogoEquipeObjects1.length ;i < len;++i) {
    gdjs.Intro_32LogoCode.GDLogoEquipeObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("LogoEquipe"), gdjs.Intro_32LogoCode.GDLogoEquipeObjects1);
{for(var i = 0, len = gdjs.Intro_32LogoCode.GDLogoEquipeObjects1.length ;i < len;++i) {
    gdjs.Intro_32LogoCode.GDLogoEquipeObjects1[i].getBehavior("Opacity").setOpacity(255 * gdjs.evtTools.common.clamp(Math.min(gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) / 1.2, (6.6 - gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene)) / 1.0), 0, 1));
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) >= 7.3);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu Principal", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (gdjs.evtTools.runtimeScene.getTimeFromStartInSeconds(runtimeScene) > 0.5);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.anyKeyPressed(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Menu Principal", false);
}
}

}


};

gdjs.Intro_32LogoCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Intro_32LogoCode.GDLogoEquipeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLogoEquipeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDPlayerObjects1.length = 0;
gdjs.Intro_32LogoCode.GDPlayerObjects2.length = 0;
gdjs.Intro_32LogoCode.GDObstacleObjects1.length = 0;
gdjs.Intro_32LogoCode.GDObstacleObjects2.length = 0;
gdjs.Intro_32LogoCode.GDSensorObjects1.length = 0;
gdjs.Intro_32LogoCode.GDSensorObjects2.length = 0;
gdjs.Intro_32LogoCode.GDInterativoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDInterativoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDDialogBoxObjects1.length = 0;
gdjs.Intro_32LogoCode.GDDialogBoxObjects2.length = 0;
gdjs.Intro_32LogoCode.GDDialogTextObjects1.length = 0;
gdjs.Intro_32LogoCode.GDDialogTextObjects2.length = 0;
gdjs.Intro_32LogoCode.GDTransicaoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDTransicaoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDFadeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDFadeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDSombraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDSombraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzLanternaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzLanternaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDVigiaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDVigiaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDPontoRotaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDPontoRotaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzVigiaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzVigiaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDCameraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDCameraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzCameraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzCameraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudDesenhoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudDesenhoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudIconeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudIconeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoPObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoPObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniMapaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniMapaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniMarcaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniMarcaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniTextoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniTextoObjects2.length = 0;

gdjs.Intro_32LogoCode.eventsList1(runtimeScene);
gdjs.Intro_32LogoCode.GDLogoEquipeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLogoEquipeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDPlayerObjects1.length = 0;
gdjs.Intro_32LogoCode.GDPlayerObjects2.length = 0;
gdjs.Intro_32LogoCode.GDObstacleObjects1.length = 0;
gdjs.Intro_32LogoCode.GDObstacleObjects2.length = 0;
gdjs.Intro_32LogoCode.GDSensorObjects1.length = 0;
gdjs.Intro_32LogoCode.GDSensorObjects2.length = 0;
gdjs.Intro_32LogoCode.GDInterativoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDInterativoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDDialogBoxObjects1.length = 0;
gdjs.Intro_32LogoCode.GDDialogBoxObjects2.length = 0;
gdjs.Intro_32LogoCode.GDDialogTextObjects1.length = 0;
gdjs.Intro_32LogoCode.GDDialogTextObjects2.length = 0;
gdjs.Intro_32LogoCode.GDTransicaoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDTransicaoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDFadeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDFadeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDSombraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDSombraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzLanternaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzLanternaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDVigiaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDVigiaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDPontoRotaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDPontoRotaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzVigiaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzVigiaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDCameraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDCameraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDLuzCameraObjects1.length = 0;
gdjs.Intro_32LogoCode.GDLuzCameraObjects2.length = 0;
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDRetratoDialogoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudDesenhoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudDesenhoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudIconeObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudIconeObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoObjects2.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoPObjects1.length = 0;
gdjs.Intro_32LogoCode.GDHudTextoPObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniMapaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniMapaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniMarcaObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniMarcaObjects2.length = 0;
gdjs.Intro_32LogoCode.GDMiniTextoObjects1.length = 0;
gdjs.Intro_32LogoCode.GDMiniTextoObjects2.length = 0;


return;

}

gdjs['Intro_32LogoCode'] = gdjs.Intro_32LogoCode;

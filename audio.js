/* 语音独立于游戏进度。切题时让尚未加载完的音频和回退请求同时失效。 */
window.Voice = (function () {
  const key = 'sanguo-auto-voice';
  let enabled = true;
  let current;
  try { enabled = localStorage.getItem(key) !== 'off'; } catch {}

  function stop() {
    window.speechSynthesis?.cancel();
    if (current) {
      current.pause();
      current.removeAttribute('src');
      current.load();
      current = null;
    }
  }

  function speak(text, lang = 'zh-CN', automatic = false) {
    stop();
    if (automatic && !enabled) return;
    function fallback() {
      if (!window.speechSynthesis) return;
      try {
        const line = new SpeechSynthesisUtterance(text);
        line.lang = lang;
        line.rate = 0.9;
        window.speechSynthesis.speak(line);
      } catch {}
    }
    const file = window.VOICE_FILES?.[text];
    if (!file || !window.Audio) return fallback();
    const audio = current = new Audio();
    function failed() {
      if (audio !== current) return;
      current = null;
      fallback();
    }
    audio.onerror = failed;
    audio.onended = () => { if (current === audio) current = null; };
    audio.src = file;
    audio.play()?.catch(failed);
  }

  function bind(button) {
    function update() {
      button.setAttribute('aria-pressed', String(enabled));
      button.textContent = enabled ? '🔊 自动语音' : '🔇 自动语音';
    }
    button.onclick = () => {
      enabled = !enabled;
      stop();
      try { localStorage.setItem(key, enabled ? 'on' : 'off'); } catch {}
      update();
    };
    update();
  }
  window.addEventListener('pagehide', stop);
  return { speak, stop, bind };
})();

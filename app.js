(function(){
  // Elements
  const input = document.getElementById('input');
  const output = document.getElementById('output');
  const inputStats = document.getElementById('input-stats');
  const exampleBtn = document.getElementById('exampleBtn');
  const cleanBtn = document.getElementById('cleanBtn');
  const copyBtn = document.getElementById('copyBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const optTrim = document.getElementById('optTrim');
  const optExtraSpaces = document.getElementById('optExtraSpaces');
  const optRemoveEmpty = document.getElementById('optRemoveEmpty');
  const optRemoveBreaks = document.getElementById('optRemoveBreaks');
  const caseButtons = document.getElementById('caseButtons');

  // Example messy text
  const exampleText = `  This   is   an example.\n\n  It has   multiple   spaces, odd CAPITALIZATION,\nline breaks, and    trailing spaces.  \n\nNew paragraph here.\n\n\tTabs are here\n`;

  // Utilities
  function statsFor(text){
    const chars = text.length;
    const words = text.trim().length === 0 ? 0 : text.trim().split(/\s+/).length;
    const lines = text.split(/\r?\n/).length;
    return {chars,words,lines};
  }

  function titleCase(str){
    return str.toLowerCase().split(/(\s+)/).map(w=>{
      if (/\s+/.test(w)) return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    }).join('');
  }

  function sentenceCase(str){
    // split by sentence enders
    return str.toLowerCase().replace(/(^\s*\w|[\.!?]\s*\w)/g, function(c){ return c.toUpperCase(); });
  }

  function applyCaseTransform(text, mode){
    if(!mode || mode==='none') return text;
    if(mode==='upper') return text.toUpperCase();
    if(mode==='lower') return text.toLowerCase();
    if(mode==='title') return titleCase(text);
    if(mode==='sentence') return sentenceCase(text);
    return text;
  }

  function cleanText(raw){
    let lines = raw.split(/\r?\n/);
    if(optTrim.checked){
      lines = lines.map(l=>l.replace(/^\s+|\s+$/g,''));
    }
    if(optRemoveEmpty.checked){
      lines = lines.filter(l=>l.length>0);
    }
    if(optExtraSpaces.checked){
      lines = lines.map(l=>l.replace(/ {2,}/g,' '));
      // also replace tabs with single space
      lines = lines.map(l=>l.replace(/\t+/g,' '));
    }
    let out = lines.join(optRemoveBreaks.checked ? ' ' : '\n');
    // normalize repeated spaces across joins
    if(optExtraSpaces.checked){ out = out.replace(/ {2,}/g,' '); }

    const mode = (caseButtons.querySelector('.seg-btn.active') || {}).dataset?.value || 'none';
    out = applyCaseTransform(out, mode);
    return out;
  }

  // Events
  function updateStats(){
    const s = statsFor(input.value);
    inputStats.textContent = `${s.chars} chars • ${s.words} words • ${s.lines} lines`;
  }

  input.addEventListener('input', ()=>{
    updateStats();
  });

  exampleBtn.addEventListener('click', ()=>{
    input.value = exampleText;
    updateStats();
  });

  cleanBtn.addEventListener('click', ()=>{
    output.value = cleanText(input.value);
  });

  copyBtn.addEventListener('click', async ()=>{
    try{
      await navigator.clipboard.writeText(output.value);
      copyBtn.textContent = 'Copied!';
      setTimeout(()=> copyBtn.textContent = 'Copy',1500);
    }catch(e){
      console.error(e);
    }
  });

  downloadBtn.addEventListener('click', ()=>{
    const blob = new Blob([output.value || ''],{type:'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cleaned.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // segmented case buttons
  caseButtons.addEventListener('click', (e)=>{
    const btn = e.target.closest('.seg-btn');
    if(!btn) return;
    Array.from(caseButtons.querySelectorAll('.seg-btn')).forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
  });

  // init
  updateStats();
})();

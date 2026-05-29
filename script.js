document.addEventListener('DOMContentLoaded', ()=>{
  // Tabs
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.panel');

  tabs.forEach(tab=>{
    tab.addEventListener('click', ()=>{
      tabs.forEach(t=>t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.target;
      panels.forEach(p=>{
        if(p.id === target){
          p.classList.add('active'); p.removeAttribute('hidden');
        } else { p.classList.remove('active'); p.setAttribute('hidden',''); }
      });
      revealVisibleLyrics();
    });
  });

  // Reveal lyrics line-by-line when panel active
  function revealVisibleLyrics(){
    const active = document.querySelector('.panel.active');
    if(!active) return;
    const lines = active.querySelectorAll('.lyrics p');
    lines.forEach((p,i)=>{
      setTimeout(()=>p.classList.add('visible'), i*120);
    });
  }

  // On first load reveal original
  revealVisibleLyrics();

  // Parallax cover follow mouse
  const coverImg = document.querySelector('.cover img');
  const container = document.querySelector('.container');
  container.addEventListener('mousemove', e=>{
    const rect = container.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    coverImg.style.transform = `translate(${x*10}px, ${y*10}px) rotate(${x*3}deg)`;
  });
  container.addEventListener('mouseleave', ()=>{ coverImg.style.transform = ''; });

  // When switching tabs, reset visibility of lines (so they animate again)
  const allLines = document.querySelectorAll('.lyrics p');
  tabs.forEach(t=>t.addEventListener('click', ()=>{
    allLines.forEach(p=>p.classList.remove('visible'));
    setTimeout(revealVisibleLyrics, 120);
  }));

  // Optional: animate lines when scrolled into view
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const lines = entry.target.querySelectorAll('p');
        lines.forEach((p,i)=>setTimeout(()=>p.classList.add('visible'), i*80));
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.15});
  document.querySelectorAll('.lyrics').forEach(l=>observer.observe(l));
});
// === Final do seu script.js ===

  // falling heart animation
  const heartFall = document.querySelector('.heart-fall');

  // Verifica se o container existe para não dar erro
  if (heartFall) {
    function createHeart(){
      const heart = document.createElement('span');
      heart.className = 'heart';
      
      // Define tamanho aleatório entre 10px e 30px
      const size = 10 + Math.random() * 20;
      heart.style.width = `${size}px`;
      heart.style.height = `${size}px`;
      
      // Posição horizontal aleatória (0% a 100% da largura)
      heart.style.left = `${Math.random() * 100}%`;
      
      // Duração da queda aleatória entre 4s e 7s
      heart.style.animationDuration = `${4 + Math.random() * 3}s`;
      
      // Adiciona o brilho definido anteriormente (mantenho a cor do seu JS original aqui)
      heart.style.filter = `drop-shadow(0 0 18px rgba(255, 85, 165, 0.5))`;
      
      heartFall.appendChild(heart);
      
      // Remove o elemento após 8 segundos para não pesar o navegador
      setTimeout(()=>heart.remove(), 8000);
    }

    // Cria um coração a cada 550ms
    setInterval(createHeart, 550);
    
    // Cria alguns corações imediatamente ao carregar
    for(let i = 0; i < 5; i++) {
        setTimeout(createHeart, i * 300);
    }
  }
       
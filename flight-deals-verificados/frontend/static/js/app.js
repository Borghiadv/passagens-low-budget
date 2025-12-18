async function carregarOfertas(){
  const r = await fetch('/api/ofertas');
  const d = await r.json();
  const c = document.getElementById('ofertas');
  c.innerHTML = '';
  d.ofertas.forEach(o=>{
    const el = document.createElement('div');
    el.className='card';
    el.innerHTML = `
      <h3>${o.companhia} — ${o.origem} → ${o.destino}</h3>
      <div class="price">
        <span class="original">R$ ${o.preco_original.toLocaleString('pt-BR')}</span>
        <span class="current">R$ ${o.preco_atual.toLocaleString('pt-BR')}</span>
        <span class="badge">-${o.desconto_percentual}%</span>
      </div>
      <p><strong>Ida:</strong> ${o.ida}${o.volta?` · <strong>Volta:</strong> ${o.volta}`:''}</p>
      <div class="link"><a href="${o.link_oficial}" target="_blank" rel="noopener">Ver oferta oficial</a></div>
      <small>Fonte: ${o.fonte} · Verificado em: ${o.verificado_em}</small>
    `;
    c.appendChild(el);
  })
}
carregarOfertas();
setInterval(carregarOfertas, 60000);

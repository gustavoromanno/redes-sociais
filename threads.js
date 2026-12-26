// visão geral do Threads pessoal (números do Supermetrics)
function visaoThreads() {
  const m = metr.perfis?.['th-gustavo'];
  if (!m) return cabeca('Visão geral', 'Threads.', '') + '<p class="vazio">Ainda sem números.</p>';
  const cheio = n => (n || 0).toLocaleString('pt-BR'), t = m.totais30 || {};
  const serie = (m.serie || []).slice(-periodo), max = Math.max(...serie.map(x => x.visualizacoes || 0), 1);
  const passo = Math.ceil(serie.length / 7), soma = serie.reduce((s, x) => s + (x.visualizacoes || 0), 0);
  const tabs = `<div class="tabs">${[7, 14, 30].map(d => `<button data-periodo="${d}" class="${periodo === d ? 'on' : ''}">${d} dias</button>`).join('')}</div>`;
  return cabeca('Visão geral', `${saudacao()}, Gustavo.`, 'Seu Threads pessoal, @gustavo.romanno. Números do Supermetrics.') + `
    <div class="kpis cards">${[['Seguidores', m.seguidores], [`Visualizações em ${periodo} dias`, soma], ['Curtidas em 30 dias', t.curtidas], ['Respostas em 30 dias', t.respostas]].map(([k, v]) => `<div class="card"><span>${k}</span><b>${cheio(v)}</b></div>`).join('')}</div>
    <div class="card"><div class="cardhead"><h3>Visualizações por dia</h3>${tabs}</div>
      <div class="barras">${serie.map((x, i) => `<div title="${dataCurta(x.dia)}: ${cheio(x.visualizacoes)}"><i style="height:${(x.visualizacoes || 0) / max * 100}%"></i><span>${(serie.length - 1 - i) % passo ? '&nbsp;' : dataCurta(x.dia)}</span></div>`).join('')}</div></div>
    <div class="card"><h3>Posts que mais renderam em 30 dias</h3>
      ${[...(m.posts || [])].sort((a, b) => b.visualizacoes - a.visualizacoes).map((p, i) => `<div class="li"><b>${i + 1}</b><span class="cresce"><a class="link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.texto)}</a><br><span class="muted">${dataCurta(p.data.slice(0, 10))} às ${p.data.slice(11)} · ${cheio(p.curtidas)} curtidas · ${cheio(p.respostas)} respostas · ${cheio(p.compartilhamentos)} compartilhamentos</span></span><b>${cheio(p.visualizacoes)}</b></div>`).join('')}
      <p class="muted">O número à direita é de visualizações. As curtidas de cada post podem demorar a chegar.</p></div>
    <div class="card"><h3>De onde são seus seguidores</h3>${(m.paises || []).map(p => `<div class="li"><span class="cresce">${esc(p.nome)}</span><b>${cheio(p.seguidores)}</b></div>`).join('')}</div>`;
}

// visão geral do Threads pessoal (números do Supermetrics)
function visaoThreads() {
  const m = metr.perfis?.['th-gustavo'];
  if (!m) return cabeca('Análise', 'Threads.', '') + '<p class="vazio">Ainda sem números.</p>';
  const cheio = n => (n || 0).toLocaleString('pt-BR'), s = resumoThreads(periodo);
  const serie = (m.serie || []).slice(-periodo), max = Math.max(...serie.map(x => x.visualizacoes || 0), 1), passo = Math.ceil(serie.length / 14);
  const tabs = `<div class="tabs">${[7, 14, 30, 90].map(d => `<button data-periodo="${d}" class="${periodo === d ? 'on' : ''}">${d} dias</button>`).join('')}</div>`;
  const novos = s.novos == null ? '—' : (s.novos < 0 ? '−' : '+') + Math.abs(s.novos);
  return cabeca('Análise', 'Threads.', `Os números chegam sozinhos: o Claude lê as redes às 8h47, 13h47 e 19h47.${metr.atualizado ? ' Última leitura: ' + new Date(metr.atualizado).toLocaleString('pt-BR') + '.' : ''}`, tabs) + `
    <div class="card"><h3>${esc(PERFIS['th-gustavo'].nome)}</h3>${m.aviso ? `<p class="alerta erro">${esc(m.aviso)}</p>` : ''}<div class="kpis cards">
      ${[['Visualizações', num(s.visualizacoes)], ['Seguidores hoje', num(s.seguidores)], ['Novos seguidores', novos], ['Deixaram de seguir', '—'], ['Interações', s.interacoes == null ? '—' : num(s.interacoes)], ['Engajamento', s.engajamento], ['Alcance', '—']].map(([k, v]) => `<div class="card"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
      <p class="muted">Engajamento = interações ÷ visualizações.${s.t ? ` Interações: ${cheio(s.t.curtidas)} curtidas, ${cheio(s.t.respostas)} respostas, ${cheio(s.t.reposts)} reposts e ${cheio(s.t.citacoes)} citações.` : ''}${s.novos == null ? '' : ` Novos seguidores: saldo desde ${dataCurta(s.desde)}.`} “—” quer dizer que a rede não informa esse número.</p>
      <h3>Visualizações por dia</h3><div class="barras"${serie.length > 30 ? ' style="gap: 1px"' : ''}>${serie.map((x, i) => `<div title="${dataCurta(x.dia)}: ${cheio(x.visualizacoes)}"${serie.length > 30 ? ' style="min-width: 0"' : ''}><i style="height:${(x.visualizacoes || 0) / max * 100}%"></i><span>${(serie.length - 1 - i) % passo ? '&nbsp;' : dataCurta(x.dia)}</span></div>`).join('')}</div></div>
    <div class="card"><h3>Posts que mais renderam em 30 dias</h3>
      ${[...(m.posts || [])].sort((a, b) => b.visualizacoes - a.visualizacoes).map((p, i) => `<div class="li"><b>${i + 1}</b><span class="cresce"><a class="link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.texto)}</a><br><span class="muted">${dataCurta(p.data.slice(0, 10))} às ${p.data.slice(11)} · ${cheio(p.curtidas)} curtidas · ${cheio(p.respostas)} respostas · ${cheio(p.compartilhamentos)} compartilhamentos</span></span><b>${cheio(p.visualizacoes)}</b></div>`).join('')}
      <p class="muted">O número à direita é de visualizações. As curtidas de cada post podem demorar a chegar.</p></div>
    <div class="card"><h3>De onde são seus seguidores</h3>${(m.paises || []).map(p => `<div class="li"><span class="cresce">${esc(p.nome)}</span><b>${cheio(p.seguidores)}</b></div>`).join('')}</div>`;
}

# Central de Conteúdo — Romanno, Buckley e Afiliados

- `index.html` — abre direto o painel da Boquenilce. O menu mostra Boquenilce, Corretor e Threads.
- Guardados fora do menu (dados preservados): `marcas.html` (Romanno + Buckley) e `afiliados.html` (Romanno Wear)
- `corretor.html` — corretor de imóveis (TikTok, Instagram, Facebook e YouTube Shorts). Pautas em `data/corretor.json`, números nos perfis `*-corretor` de `data/metricas.json`
- `canal.html` — canal Boquenilce (TikTok, Instagram, Facebook, YouTube Shorts e Threads), marca 9100995 no Metricool. O que era da Autópsia do Dinheiro está guardado em `data/canal-autopsia.json`
- `threads.html` — Threads pessoal @gustavo.romanno. Números em `data/metricas.json` → `perfis["th-gustavo"]` (Supermetrics, `THRDS`, conta 29663170900002724)
- Perfil sem leitura: grave `aviso` (e `semDados: true` se nunca teve número) no perfil em `metricas.json`; apague os dois quando voltar a ler.
- `config.js` — marcas, cores, perfis, integração e marca no Metricool
- `data/marcas.json`, `data/afiliados.json`, `data/canal.json` — pautas, tarefas, reuniões, respostas (o canal também guarda o `radar`)
- `data/metricas.json` — números das redes (gravados pelo Claude a partir do Metricool)

## Rotina
1. **Sexta · Planejar semana** — aceite as sugestões do Claude ou puxe pautas do banco, escolha dia, hora e redes.
2. **Sábado · Revisar e agendar** — vídeo uma vez, legenda/CTA/capa por rede, "Aprovar lote". Depois peça ao Claude: *"agenda a semana aprovada"*.
3. **Semana · Fiscal de post** — o Claude confere às 10h37, 18h37 e 22h37 e avisa no celular se algo falhar.

## Etapas e status
Etapa da pauta: pauta → produção → revisão → aprovado → agendado → publicado.
Status por rede: rascunho → aprovado → agendado → publicado / falhou / aguardando; sem integração: manual.

## Sincronização
Token fine-grained só deste repositório, *Contents: Read and write*, colado em **Sincronização**.

## Agente de conteúdo (canal)
Toda sexta à noite o Claude pesquisa golpes, falências e bolhas em alta, grava o radar em `data/canal.json` e deixa 3 pautas sugeridas (roteiro, legenda, hashtags e horário) para a semana seguinte. Você aceita em **Sexta · Planejar semana**, produz e posta.

## Painel do corretor (instruções para outra conversa do Claude)
- Repositório: `gustavoromanno/redes-sociais`. Página: https://gustavoromanno.github.io/redes-sociais/corretor.html
- Pautas, tarefas e roteiros: `data/corretor.json` (mesmo formato de `data/canal.json`, grupo `"corretor"`, destinos `tt-corretor`, `ig-corretor`, `fb-corretor`, `yt-corretor`).
- Perfis: em `config.js`, troque o `nome` de cada perfil `*-corretor` pelo @ real e marque `conectado: true` quando ligar.
- Números: grave em `data/metricas.json` → `perfis["tt-corretor"]` etc. no formato `{seguidores, serie: [{dia, novos, deixaram, alcance, visualizacoes, interacoes}]}`, um item por dia. Não mexa nos perfis das outras marcas.
- Fonte dos números: Supermetrics (TikTok Organic `TIKBA` e Instagram Insights `IGI`), com a conta do corretor adicionada no mesmo time do Supermetrics.
- Valide com `python3 -m json.tool` e `node --check app.js config.js` antes do push na main.

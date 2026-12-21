# Central de Conteúdo — Romanno, Buckley e Afiliados

- `index.html` — Romanno Tecnologia + Buckley (filtro por marca, cores de cada marca)
- `afiliados.html` — Romanno Wear (vídeos por produto)
- `canal.html` — canal Boquenilce (TikTok, Instagram, Facebook, YouTube Shorts e Threads), marca 9100995 no Metricool. O que era da Autópsia do Dinheiro está guardado em `data/canal-autopsia.json`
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

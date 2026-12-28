// Marcas: cores e marca correspondente no Metricool (blogId). Plano gratuito do Metricool = 1 marca.
const MARCAS = {
  romanno: { nome: 'Romanno Tecnologia', cor: '#1C3B2E', cor2: '#25503F', claro: '#E7EDE9', metricool: '' },
  buckley: { nome: 'Buckley', cor: '#173A2C', cor2: '#2E7A57', claro: '#E2EFE6', metricool: '' },
  wear: { nome: 'Romanno Wear', cor: '#111111', cor2: '#2A2A2A', claro: '#ECEFED', metricool: '8070522' },
  autopsia: { nome: 'Autópsia do Dinheiro', cor: '#14213D', cor2: '#243B6B', claro: '#FFF1DC', metricool: '' },
  boquenilce: { nome: 'Boquenilce', cor: '#C2410C', cor2: '#EA580C', claro: '#FFF1E6', metricool: '9100995' },
  gustavo: { nome: 'Gustavo Romanno', cor: '#1F1F1F', cor2: '#3A3A3A', claro: '#EFEFEC', metricool: '' },
  concursos: { nome: 'Romano Concursos', cor: '#1E3A2F', cor2: '#2F7A4F', claro: '#EEF4E6', metricool: '' },
  corretor: { nome: 'Corretor', cor: '#1E3A5F', cor2: '#2F5D8A', claro: '#E6EEF6', metricool: '' },
};

// integ: 'metricool' (publica sozinho quando conectado), 'manual' (você posta; vídeo e legenda ficam prontos), 'pendente' (perfil a identificar).
// compartilhaEm: perfis que o Instagram já alimenta (compartilhamento nativo) — o painel bloqueia cópia duplicada.
const PERFIS = {
  'ig-romanno': { marca: 'romanno', rede: 'Instagram', nome: 'Instagram Romanno (@romannotec)', integ: 'metricool', conectado: false, compartilhaEm: [] },
  'tt-romanno': { marca: 'romanno', rede: 'TikTok', nome: 'TikTok Romanno (@romanno.com.br)', integ: 'metricool', conectado: false },
  'fb-romanno': { marca: 'romanno', rede: 'Facebook', nome: 'Facebook Romanno (a identificar)', integ: 'pendente' },
  'th-romanno': { marca: 'romanno', rede: 'Threads', nome: 'Threads Romanno (a identificar)', integ: 'pendente' },
  'ig-buckley': { marca: 'buckley', rede: 'Instagram', nome: 'Instagram Buckley (@buckley_app)', integ: 'manual', compartilhaEm: [] },
  'fb-buckley': { marca: 'buckley', rede: 'Facebook', nome: 'Facebook Buckley (a identificar)', integ: 'pendente' },
  'th-buckley': { marca: 'buckley', rede: 'Threads', nome: 'Threads Buckley (a identificar)', integ: 'pendente' },
  'tt-wear': { marca: 'wear', rede: 'TikTok', nome: 'TikTok Romanno Wear (@romannowear)', integ: 'metricool', conectado: true },
  'ig-wear': { marca: 'wear', rede: 'Instagram', nome: 'Instagram Lorenzo Bennett (@lorenzoobennett)', integ: 'metricool', conectado: true, compartilhaEm: [] },
  'th-wear': { marca: 'wear', rede: 'Threads', nome: 'Threads Lorenzo Bennett (@lorenzoobennett)', integ: 'metricool', conectado: true },
  'fb-wear': { marca: 'wear', rede: 'Facebook', nome: 'Facebook Lorenzo Bennett Achados Masculinos', integ: 'metricool', conectado: true },
  'tt-autopsia': { marca: 'autopsia', rede: 'TikTok', nome: 'TikTok Autópsia do Dinheiro (@autopsiadodinheiro)', integ: 'metricool', conectado: true },
  'yt-autopsia': { marca: 'autopsia', rede: 'YouTube', nome: 'YouTube Shorts Autópsia do Dinheiro', integ: 'manual', conectado: true },
  'ig-autopsia': { marca: 'autopsia', rede: 'Instagram', nome: 'Instagram Autópsia do Dinheiro (@autopsiadodinheiro)', integ: 'manual', conectado: true, compartilhaEm: [] },
  'fb-autopsia': { marca: 'autopsia', rede: 'Facebook', nome: 'Facebook Autópsia do Dinheiro', integ: 'manual', conectado: true },
  'tt-boquenilce': { marca: 'boquenilce', rede: 'TikTok', nome: 'TikTok Boquenilce (@boquenilce.ofcia)', integ: 'metricool', conectado: true },
  'ig-boquenilce': { marca: 'boquenilce', rede: 'Instagram', nome: 'Instagram Boquenilce (@boquenilce_ofcia)', integ: 'manual', conectado: true, compartilhaEm: [] },
  'fb-boquenilce': { marca: 'boquenilce', rede: 'Facebook', nome: 'Facebook página Boquenilce', integ: 'manual', conectado: true },
  'yt-boquenilce': { marca: 'boquenilce', rede: 'YouTube', nome: 'YouTube Shorts Boquenilce (@boquenilceofcia)', integ: 'manual', conectado: true },
  'th-boquenilce': { marca: 'boquenilce', rede: 'Threads', nome: 'Threads Boquenilce (@boquenilce_ofcia)', integ: 'manual', conectado: true },
  'th-gustavo': { marca: 'gustavo', rede: 'Threads', nome: 'Threads Gustavo (@gustavo.romanno)', integ: 'manual', conectado: true },
  // Romano Concursos (romanoconcursos.com.br): marque conectado: true quando a conta entrar no Supermetrics.
  'ig-concursos': { marca: 'concursos', rede: 'Instagram', nome: 'Instagram Romano Concursos (@romanoconcursos)', integ: 'manual', conectado: false, compartilhaEm: [] },
  'tt-concursos': { marca: 'concursos', rede: 'TikTok', nome: 'TikTok Romano Concursos (@romanoconcursos)', integ: 'manual', conectado: false },
  'th-concursos': { marca: 'concursos', rede: 'Threads', nome: 'Threads Romano Concursos (@romanoconcursos)', integ: 'manual', conectado: false },
  // Corretor de imóveis (guardado, fora do menu): troque o nome pelo @ de cada perfil e marque conectado: true quando ligar no Supermetrics/Metricool.
  'tt-corretor': { marca: 'corretor', rede: 'TikTok', nome: 'TikTok do corretor (a conectar)', integ: 'manual', conectado: false },
  'ig-corretor': { marca: 'corretor', rede: 'Instagram', nome: 'Instagram do corretor (a conectar)', integ: 'manual', conectado: false, compartilhaEm: [] },
  'fb-corretor': { marca: 'corretor', rede: 'Facebook', nome: 'Facebook do corretor (a conectar)', integ: 'manual', conectado: false },
  'yt-corretor': { marca: 'corretor', rede: 'YouTube', nome: 'YouTube Shorts do corretor (a conectar)', integ: 'manual', conectado: false },
};

const PAINEIS = {
  marcas: {
    titulo: 'Romanno & Buckley',
    arquivo: 'data/marcas.json',
    grupos: {
      romanno: ['ig-romanno', 'tt-romanno', 'fb-romanno', 'th-romanno'],
      buckley: ['ig-buckley', 'tt-romanno', 'fb-buckley', 'th-buckley'], // vídeo do Buckley pode sair no TikTok da Romanno
    },
  },
  afiliados: {
    titulo: 'Afiliados',
    arquivo: 'data/afiliados.json',
    semanaCompleta: true,
    grupos: { wear: ['tt-wear', 'ig-wear', 'th-wear', 'fb-wear'] },
  },
  canal: {
    titulo: 'Boquenilce',
    arquivo: 'data/canal.json',
    semanaCompleta: true,
    metas: { inicio: '2026-12-21', fim: '2027-01-19', itens: [
      { rede: 'Instagram', tipo: 'seguidores', alvo: 10000 }, { rede: 'TikTok', tipo: 'seguidores', alvo: 10000 },
      { rede: 'Instagram', tipo: 'visualizacoes', alvo: 100000 }, { rede: 'TikTok', tipo: 'visualizacoes', alvo: 100000 },
      { rede: 'Facebook', tipo: 'seguidores', alvo: 5000 }] },
    grupos: { boquenilce: ['tt-boquenilce', 'ig-boquenilce', 'fb-boquenilce', 'yt-boquenilce', 'th-boquenilce'] },
  },
  threads: {
    titulo: 'Threads',
    arquivo: 'data/threads.json',
    semanaCompleta: true,
    grupos: { gustavo: ['th-gustavo'] },
  },
  concursos: {
    titulo: 'Romano Concursos',
    arquivo: 'data/concursos.json',
    semanaCompleta: true,
    grupos: { concursos: ['ig-concursos', 'tt-concursos', 'th-concursos'] },
  },
  corretor: {
    titulo: 'Corretor',
    arquivo: 'data/corretor.json',
    semanaCompleta: true,
    metas: { inicio: '2026-12-21', fim: '2027-01-19', itens: [
      { rede: 'Instagram', tipo: 'seguidores', alvo: 10000 }, { rede: 'TikTok', tipo: 'seguidores', alvo: 10000 },
      { rede: 'Instagram', tipo: 'visualizacoes', alvo: 100000 }, { rede: 'TikTok', tipo: 'visualizacoes', alvo: 100000 }] },
    grupos: { corretor: ['tt-corretor', 'ig-corretor', 'fb-corretor', 'yt-corretor'] },
  },
};

const FORMATOS = ['Reels', 'Carrossel', 'Post', 'Story', 'Vídeo TikTok', 'Vídeo longo YouTube'];

const REDE_URL = {
  Instagram: 'https://business.facebook.com/latest/settings',
  Facebook: 'https://business.facebook.com/latest/settings',
  Threads: 'https://www.threads.net/',
  TikTok: 'https://www.tiktok.com/tiktokstudio',
  YouTube: 'https://studio.youtube.com/',
};

/* O que só existe no app instalado: abrir sem internet, botão de instalar e receber livros de outros apps. */
{
  const entrega = arquivos => arquivos.length && dispatchEvent(new CustomEvent('abrir-livros', { detail: arquivos }));

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});

  // Livros que chegaram pelo menu Compartilhar do Android
  const recebidos = async () => {
    try {
      const c = await caches.open('readnoir-recebidos'), livros = [];
      for (const k of await c.keys()) {
        const r = await c.match(k);
        livros.push(new File([await r.blob()], decodeURIComponent(r.headers.get('x-nome') || 'livro.epub')));
        await c.delete(k);
      }
      entrega(livros);
    } catch {}
  };
  recebidos();

  // No PC, "Abrir com > ReadNoir"
  window.launchQueue?.setConsumer(async p => entrega(await Promise.all((p.files || []).map(f => f.getFile()))));

  // Botão de instalar: só aparece quando o navegador deixa instalar
  let convite = null;
  const botao = Object.assign(document.createElement('button'), { id: 'instalar', textContent: 'Instalar', hidden: true });
  document.querySelector('#pe').append(botao);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); convite = e; botao.hidden = false; });
  addEventListener('appinstalled', () => { botao.hidden = true; });
  botao.addEventListener('click', async () => { if (!convite) return; convite.prompt(); await convite.userChoice; convite = null; botao.hidden = true; });
}

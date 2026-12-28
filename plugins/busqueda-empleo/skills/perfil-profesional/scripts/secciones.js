// Se corre en la página del perfil, con todos los niveles desplegados y sin ventanas abiertas. Solo lee.
// Devuelve una línea por cada botón o enlace que edita algo. Si el botón es un ícono sin texto, usa el título de su bloque:
// así aparece también una sección que solo tiene un lápiz. El resultado se guarda tal cual en la captura.
(() => {
  const linea = (s) => (s || '').split('\n').map((x) => x.trim()).find(Boolean) || '';
  const visibles = [...document.querySelectorAll('button, [role=button], a[href*="edit"], input[type=file]')]
    .filter((e) => (e.getClientRects().length || e.type === 'file') && !e.closest('header, nav, footer'));
  const salida = visibles.map((e) => {
    let texto = linea(e.innerText);
    for (let c = e.parentElement; !texto && c && c !== document.body; c = c.parentElement) texto = linea(c.innerText);
    return texto || e.getAttribute('aria-label') || '';
  });
  return [...new Set(salida.filter((t) => t.length > 1))].join('\n');
})();

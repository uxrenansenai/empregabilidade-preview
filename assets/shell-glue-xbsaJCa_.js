var e=`// Cola mínima entre as telas copiadas do site SCTEC e a casca do protótipo.\r
// Na casca o hash do endereço é a rota da tela (#/rota), então:\r
// - âncoras internas (#id) rolam até o elemento em vez de trocar o hash;\r
// - links vazios (href="#") ficam parados.\r
(function () {\r
  if (window.SCTEC_SITE_GLUE) return\r
  window.SCTEC_SITE_GLUE = true\r
  document.addEventListener('click', function (e) {\r
    var a = e.target.closest && e.target.closest('a[href^="#"]')\r
    if (!a) return\r
    var href = a.getAttribute('href')\r
    if (href === '#') { e.preventDefault(); return }\r
    var id = href.slice(1)\r
    if (!id || id.charAt(0) === '/') return\r
    var alvo = document.getElementById(id)\r
    if (!alvo) return\r
    e.preventDefault()\r
    alvo.style.scrollMarginTop = '96px'\r
    alvo.scrollIntoView({ behavior: 'smooth', block: 'start' })\r
  })\r
})()\r
`;export{e as default};
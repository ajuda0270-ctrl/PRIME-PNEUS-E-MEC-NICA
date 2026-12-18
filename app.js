const form=document.getElementById('tire-form');form.addEventListener('submit',event=>{event.preventDefault();const width=document.getElementById('width').value;const profile=document.getElementById('profile').value;const rim=document.getElementById('rim').value;if(!width||!profile||!rim)return;const size=width+'/'+profile+' R'+rim;const message='Olá, PRIME PNEUS! Gostaria de consultar pneus na medida '+size+'. Pode me informar marcas, valores e disponibilidade?';window.open('https://wa.me/5511919558447?text='+encodeURIComponent(message),'_blank','noopener');});

// Registra no Google Tag Manager todos os cliques que levam ao WhatsApp.
document.addEventListener('click', function (event) {
  const link = event.target.closest('a[href*="wa.me/"], a[href*="api.whatsapp.com/"]');
  if (!link) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'whatsapp_click',
    whatsapp_url: link.href,
    whatsapp_text: (link.innerText || link.getAttribute('aria-label') || '').trim(),
    page_location: window.location.href
  });
});

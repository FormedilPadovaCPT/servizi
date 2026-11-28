/* ============================================================
   Veste grafica del portale servizi: «Sito 3 · Sportello»

   Proposta libera del 13/09/2026, scelta dall'utente il 14/09/2026 come
   unica veste del portale: index.html la carica sempre (data-veste="sito3").
   Lo sportello online dell'Area Sicurezza e Salute.
   - Home che parte da «Cosa ti serve?»: ricerca che capisce anche le
     parole di chi scrive («patente a crediti», «corso», «pericolo») e
     quattro situazioni; i servizi sono righe con icona, nome, frase ed
     etichetta. In evidenza la segnalazione di un cantiere pericoloso, poi
     la striscia delle notizie (dal 06/11/2026); in fondo i contatti, col
     telefono che si tocca.
   - Pagine dei servizi con un'intestazione semplice e «Tutti i servizi».
   - Sul telefono una barra in basso: Servizi, Notizie, Segnala, Contatti.

   ⚠️ E' L'UNICA VESTE DEL PORTALE dal 14/09/2026: la home a tessere
   (.service-card in #services-grid-wrap) e la vecchia intestazione sono
   NASCOSTE e non si vedono piu'. Restano nell'HTML come SORGENTE DEI DATI:
   titolo, descrizione ed etichetta di ogni servizio si leggono da li', e
   ogni riga apre la stessa pagina di prima (showPage). Chi vuole cambiare
   l'aspetto di un servizio lavora QUI, non sulla scheda: toccare la scheda
   cambia solo le parole.
   ============================================================ */
(function () {
  'use strict'

  var SITUAZIONI = [
    { id: 'cantiere', nome: 'Ho un cantiere', frase: 'Visite, notifiche, segnalazioni e valutazioni', pagine: ['visita', 'conferenza', 'notifica', 'segnalazione', 'questionario'] },
    { id: 'impresa', nome: 'Per la mia impresa', frase: 'Rappresentanti per la sicurezza, consulenza e attestazioni', pagine: ['rlst', 'rls', 'consulenza', 'attestazione', 'asseverazione'] },
    { id: 'formazione', nome: 'Formazione e strumenti', frase: 'Corsi per i lavoratori e applicativi online', pagine: ['iscrizioni', 'progetti', 'cor', 'cds', 'myapp'] },
    { id: 'informato', nome: 'Resta informato', frase: 'Notizie dell\'Area e canale Telegram', pagine: ['notizie', 'telegram'] }
  ]
  /* parole con cui la gente cerca, oltre al titolo e alla descrizione della scheda */
  var PAROLE = {
    visita: 'sopralluogo tecnico ispezione controllo cantiere',
    conferenza: 'formazione informazione dipendenti operai in cantiere riunione',
    notifica: 'notifica preliminare apertura cantiere inizio lavori ripresa art 99',
    segnalazione: 'pericolo pericoloso rischio anonimo anonima denuncia foto',
    questionario: 'valutazione gradimento giudizio questionario opinione',
    rlst: 'rappresentante territoriale lavoratori sicurezza affidamento',
    rls: 'rappresentante lavoratori sicurezza elezione nominativo verbale comunicazione',
    consulenza: 'consulenza consiglio aiuto dubbio sicurezza ambiente certificazioni',
    attestazione: 'patente a crediti crediti dm 132 monitoraggio',
    asseverazione: 'mog modello organizzativo 231 uni 11751 attestato',
    iscrizioni: 'iscrizione iscriversi corso corsi lezione lezioni incontro convegno seminario progetto calendario posti',
    progetti: 'progetti finanziati spisal sicuri si diventa soft skills alternanza scuola lavoro stage tutor materiali',
    cor: 'corso corsi formazione lavoratori art 37 docenti aula',
    cds: 'gestione sicurezza piattaforma documenti online',
    myapp: 'app formazione telefono percorso formativo',
    notizie: 'news aggiornamenti novita normative eventi comunicazioni',
    telegram: 'canale telegram notifiche messaggi'
  }
  var ICONE = {
    /* gru a torre (14/09/2026, chiesta dall'utente) */
    visita: '<path d="M3.5 21h8"/><path d="M6 21V6.5M9 21V6.5"/><path d="M6 10.5 9 14l-3 3.5L9 21"/><path d="M2.5 6.5h19"/><path d="M6 6.5 7.5 3 9 6.5M7.5 3l14 3.5M7.5 3 2.5 6.5"/><path d="M17 6.5V11"/><path d="M15.3 11h3.4v3h-3.4z"/>',
    conferenza: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.3"/><path d="M15.6 14.1A4.5 4.5 0 0 1 21 18.5"/>',
    notifica: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4"/><path d="M9.5 12h6M9.5 15.5h6"/>',
    segnalazione: '<path d="M12 3.5 2.8 19.5h18.4z"/><path d="M12 10v4.5"/><path d="M12 17.2v.3"/>',
    questionario: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
    /* operaio col caschetto (14/09/2026, chiesto dall'utente) */
    rlst: '<path d="M7.5 9V8a4.5 4.5 0 0 1 9 0v1"/><path d="M5.8 9h12.4"/><path d="M12 3.5v2.3"/><path d="M8.8 10.5a3.2 3.2 0 0 0 6.4 0"/><path d="M4.8 21a7.2 7.2 0 0 1 14.4 0"/>',
    rls: '<circle cx="12" cy="7.5" r="3.5"/><path d="M5 20.5a7 7 0 0 1 14 0"/><path d="M12 14.5v3.5"/>',
    consulenza: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    attestazione: '<circle cx="12" cy="9" r="5"/><path d="m9 13.5-1.5 7L12 18l4.5 2.5-1.5-7"/>',
    asseverazione: '<circle cx="12" cy="12" r="8.5"/><path d="m8.2 12.2 2.6 2.6 5-5"/>',
    progetti: '<path d="M5 21V4.5h10l-1.2 3 1.2 3H5"/><path d="M5 4.5V3"/>',
    iscrizioni: '<path d="M12 4.5 2.5 9 12 13.5 21.5 9z"/><path d="M6 11v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5"/>',
    cor: '<path d="M3.5 5.5c3-1.3 5.8-1.3 8.5 0v14c-2.7-1.3-5.5-1.3-8.5 0z"/><path d="M12 5.5c2.7-1.3 5.5-1.3 8.5 0v14c-3-1.3-5.8-1.3-8.5 0"/>',
    cds: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/>',
    myapp: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>',
    installa: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M12 7v7M9.2 11.3 12 14l2.8-2.7"/>',
    notizie: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    telegram: '<path d="M21 4 3 11l6.5 2.2L12 20l3.2-4.6L20 19z"/><path d="m9.5 13.2 6-4.7"/>',
    cerca: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    /* il calendario con la stellina dell'avviso delle feste (28/11/2026) */
    feste: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m12 12.8.9 1.9 2 .3-1.45 1.4.35 2L12 17.5l-1.8.9.35-2-1.45-1.4 2-.3z"/>',
    telefono: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16.5 16.5 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
    email: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
    sede: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    elenco: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    team: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.3"/><path d="M15.6 14.1A4.5 4.5 0 0 1 21 18.5"/>',
    freccia: '<path d="m9 5 7 7-7 7"/>',
    chiudi: '<path d="M6 6l12 12M18 6 6 18"/>'
  }
  var TEL = '049 761168', TEL_INT = '(int. 4)', TEL_HREF = 'tel:049761168'
  var SEDE = 'Via Basilicata 10, 35127 Padova'
  // informativa privacy: la stessa del piede di www.formedilpadova.it (14/09/2026, indicata dall'utente)
  // QR del portale (26/09/2026): lo stesso SVG del gestionale dei tecnici (modal-qr-servizi),
  // generato una volta per sempre da https://formedilpadovacpt.github.io/servizi/ —
  // niente rete, niente libreria. Se l'indirizzo del portale cambia, va rigenerato in tutti e due.
  var QR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 37 37" shape-rendering="crispEdges"><rect x="-2" y="-2" width="37" height="37" fill="#fff"/><path d="M0 0h7v1h-7zM8 0h2v1h-2zM12 0h1v1h-1zM14 0h5v1h-5zM21 0h1v1h-1zM23 0h1v1h-1zM26 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM17 1h1v1h-1zM19 1h4v1h-4zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM13 2h1v1h-1zM15 2h1v1h-1zM19 2h2v1h-2zM22 2h3v1h-3zM26 2h1v1h-1zM28 2h3v1h-3zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h5v1h-5zM14 3h2v1h-2zM17 3h2v1h-2zM20 3h2v1h-2zM23 3h1v1h-1zM26 3h1v1h-1zM28 3h3v1h-3zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h3v1h-3zM14 4h1v1h-1zM18 4h3v1h-3zM24 4h1v1h-1zM26 4h1v1h-1zM28 4h3v1h-3zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM13 5h2v1h-2zM16 5h1v1h-1zM18 5h2v1h-2zM22 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h7v1h-7zM8 7h2v1h-2zM11 7h2v1h-2zM15 7h4v1h-4zM21 7h2v1h-2zM24 7h1v1h-1zM0 8h1v1h-1zM4 8h1v1h-1zM6 8h4v1h-4zM12 8h1v1h-1zM16 8h2v1h-2zM19 8h1v1h-1zM21 8h9v1h-9zM32 8h1v1h-1zM1 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM9 9h1v1h-1zM11 9h1v1h-1zM13 9h1v1h-1zM15 9h2v1h-2zM18 9h1v1h-1zM23 9h1v1h-1zM25 9h1v1h-1zM29 9h3v1h-3zM0 10h1v1h-1zM2 10h2v1h-2zM6 10h3v1h-3zM11 10h2v1h-2zM15 10h1v1h-1zM17 10h1v1h-1zM20 10h5v1h-5zM29 10h1v1h-1zM31 10h1v1h-1zM1 11h1v1h-1zM3 11h1v1h-1zM7 11h1v1h-1zM9 11h4v1h-4zM14 11h8v1h-8zM23 11h2v1h-2zM26 11h1v1h-1zM32 11h1v1h-1zM0 12h2v1h-2zM4 12h3v1h-3zM9 12h1v1h-1zM13 12h3v1h-3zM18 12h1v1h-1zM20 12h1v1h-1zM23 12h2v1h-2zM26 12h4v1h-4zM0 13h1v1h-1zM2 13h2v1h-2zM5 13h1v1h-1zM7 13h1v1h-1zM9 13h3v1h-3zM13 13h1v1h-1zM16 13h1v1h-1zM19 13h1v1h-1zM21 13h4v1h-4zM27 13h1v1h-1zM0 14h3v1h-3zM4 14h1v1h-1zM6 14h2v1h-2zM10 14h1v1h-1zM16 14h1v1h-1zM19 14h1v1h-1zM21 14h6v1h-6zM28 14h1v1h-1zM31 14h1v1h-1zM0 15h2v1h-2zM3 15h1v1h-1zM8 15h2v1h-2zM11 15h1v1h-1zM14 15h1v1h-1zM17 15h5v1h-5zM23 15h1v1h-1zM25 15h2v1h-2zM28 15h1v1h-1zM2 16h1v1h-1zM4 16h1v1h-1zM6 16h2v1h-2zM10 16h3v1h-3zM14 16h2v1h-2zM17 16h1v1h-1zM20 16h5v1h-5zM26 16h1v1h-1zM28 16h1v1h-1zM31 16h1v1h-1zM2 17h4v1h-4zM7 17h1v1h-1zM9 17h2v1h-2zM12 17h1v1h-1zM14 17h4v1h-4zM21 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM29 17h3v1h-3zM0 18h3v1h-3zM6 18h1v1h-1zM9 18h1v1h-1zM11 18h2v1h-2zM15 18h1v1h-1zM18 18h1v1h-1zM23 18h1v1h-1zM25 18h1v1h-1zM27 18h1v1h-1zM29 18h1v1h-1zM0 19h1v1h-1zM4 19h1v1h-1zM8 19h2v1h-2zM11 19h1v1h-1zM13 19h1v1h-1zM20 19h1v1h-1zM22 19h1v1h-1zM26 19h2v1h-2zM32 19h1v1h-1zM1 20h2v1h-2zM4 20h7v1h-7zM13 20h1v1h-1zM16 20h1v1h-1zM19 20h1v1h-1zM22 20h1v1h-1zM24 20h1v1h-1zM26 20h1v1h-1zM28 20h2v1h-2zM31 20h2v1h-2zM0 21h1v1h-1zM2 21h4v1h-4zM7 21h1v1h-1zM9 21h3v1h-3zM13 21h2v1h-2zM18 21h4v1h-4zM23 21h1v1h-1zM25 21h1v1h-1zM27 21h1v1h-1zM29 21h1v1h-1zM31 21h1v1h-1zM2 22h2v1h-2zM5 22h4v1h-4zM11 22h2v1h-2zM15 22h1v1h-1zM17 22h1v1h-1zM20 22h2v1h-2zM23 22h1v1h-1zM25 22h1v1h-1zM30 22h2v1h-2zM2 23h1v1h-1zM5 23h1v1h-1zM8 23h1v1h-1zM13 23h5v1h-5zM21 23h2v1h-2zM26 23h4v1h-4zM0 24h2v1h-2zM4 24h6v1h-6zM11 24h2v1h-2zM14 24h1v1h-1zM17 24h1v1h-1zM19 24h10v1h-10zM8 25h1v1h-1zM11 25h3v1h-3zM15 25h2v1h-2zM22 25h3v1h-3zM28 25h1v1h-1zM30 25h2v1h-2zM0 26h7v1h-7zM8 26h1v1h-1zM14 26h4v1h-4zM20 26h3v1h-3zM24 26h1v1h-1zM26 26h1v1h-1zM28 26h2v1h-2zM31 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM9 27h4v1h-4zM17 27h2v1h-2zM21 27h1v1h-1zM24 27h1v1h-1zM28 27h1v1h-1zM31 27h1v1h-1zM0 28h1v1h-1zM2 28h3v1h-3zM6 28h1v1h-1zM8 28h1v1h-1zM10 28h1v1h-1zM13 28h1v1h-1zM15 28h1v1h-1zM18 28h3v1h-3zM24 28h6v1h-6zM32 28h1v1h-1zM0 29h1v1h-1zM2 29h3v1h-3zM6 29h1v1h-1zM10 29h1v1h-1zM12 29h1v1h-1zM14 29h1v1h-1zM16 29h1v1h-1zM19 29h1v1h-1zM22 29h2v1h-2zM26 29h4v1h-4zM31 29h1v1h-1zM0 30h1v1h-1zM2 30h3v1h-3zM6 30h1v1h-1zM9 30h4v1h-4zM14 30h1v1h-1zM16 30h4v1h-4zM21 30h2v1h-2zM24 30h1v1h-1zM26 30h3v1h-3zM30 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM9 31h2v1h-2zM12 31h3v1h-3zM17 31h1v1h-1zM19 31h4v1h-4zM24 31h1v1h-1zM26 31h1v1h-1zM0 32h7v1h-7zM8 32h1v1h-1zM11 32h2v1h-2zM15 32h1v1h-1zM17 32h2v1h-2zM20 32h5v1h-5zM26 32h1v1h-1zM29 32h1v1h-1zM32 32h1v1h-1z" fill="#2c2c2a"/></svg>'
  var URL_PORTALE = 'https://formedilpadovacpt.github.io/servizi/'
  var PRIVACY = 'https://www.scuolaedilepadova.net/wp-content/uploads/2020/11/PRIVACY-2020-SCUOLA-EDILE-PADOVA.pdf'
  /* la sede apre il navigatore col percorso in auto fino a Via Basilicata (14/09/2026, chiesto dall'utente).
     - iPhone e iPad: Mappe di Apple.
     - Android (15/09/2026): il link web a Google Maps in una nuova finestra non basta a far partire il
       navigatore dall'app installata, quindi si chiama l'app Google Maps con un intent di Chrome in modalita'
       navigazione; se l'app non c'e', Chrome apre lo stesso percorso sul sito (browser_fallback_url). Nei
       browser interni alle app (WebView «wv») e in Firefox l'intent non e' affidabile: resta il link web.
     - PC: Google Maps sul sito, in un'altra scheda. */
  function navigatore() {
    var ua = navigator.userAgent || '', dest = encodeURIComponent(SEDE)
    var percorso = 'www.google.com/maps/dir/?api=1&destination=' + dest + '&travelmode=driving&dir_action=navigate'
    if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1))
      return { href: 'https://maps.apple.com/?daddr=' + dest + '&dirflg=d', altraScheda: true }
    if (/Android/.test(ua) && /Chrome\//.test(ua) && !/; wv\)|Firefox\//.test(ua))
      return { href: 'intent://' + percorso + '#Intent;scheme=https;package=com.google.android.apps.maps;S.browser_fallback_url=' + encodeURIComponent('https://' + percorso) + ';end', altraScheda: false }
    return { href: 'https://' + percorso, altraScheda: true }
  }

  function el(tag, cls, testo) { var e = document.createElement(tag); if (cls) e.className = cls; if (testo != null) e.textContent = testo; return e }
  function bottone(cls, testo) { var b = el('button', cls, testo); b.type = 'button'; return b }
  function icona(nome) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 's3-i')
    s.innerHTML = ICONE[nome] || ICONE.freccia
    return s
  }
  function apriQr() {
    var velo = el('div', 's3-qr-velo')
    velo.setAttribute('role', 'dialog'); velo.setAttribute('aria-modal', 'true'); velo.setAttribute('aria-label', 'Codice QR del portale')
    var box = el('div', 's3-qr-box')
    var x = bottone('s3-qr-x'); x.setAttribute('aria-label', 'Chiudi'); x.appendChild(icona('chiudi'))
    box.appendChild(x)
    box.appendChild(el('h2', null, 'Passa l\'app a qualcuno'))
    box.appendChild(el('p', null, 'Fai inquadrare il codice con la fotocamera del telefono: si apre il portale dei servizi, che si può poi installare come app.'))
    var q = el('div', 's3-qr-grande'); q.innerHTML = QR_SVG
    box.appendChild(q)
    box.appendChild(el('div', 's3-qr-url', 'formedilpadovacpt.github.io/servizi/'))
    var invia = bottone('s3-qr-invia', 'Invia il link')
    invia.onclick = function () {
      var dati = { title: 'Servizi CPT - Formedil Padova', text: 'Portale dei servizi dell\'Area Sicurezza e Salute di Formedil Padova: visite, consulenze, RLST, conferenze di cantiere, segnalazioni.', url: URL_PORTALE }
      if (navigator.share) { navigator.share(dati).catch(function () {}); return }
      if (navigator.clipboard) navigator.clipboard.writeText(URL_PORTALE).then(function () { invia.textContent = 'Link copiato'; setTimeout(function () { invia.textContent = 'Invia il link' }, 1800) }).catch(function () {})
    }
    box.appendChild(invia)
    velo.appendChild(box)
    function chiudi() { document.removeEventListener('keydown', tasto); velo.remove() }
    function tasto(e) { if (e.key === 'Escape') chiudi() }
    velo.onclick = function (e) { if (e.target === velo) chiudi() }
    x.onclick = chiudi
    document.addEventListener('keydown', tasto)
    document.body.appendChild(velo)
    x.focus()
  }
  function vai(id) { if (typeof window.showPage === 'function') window.showPage(id) }
  function paginaDi(nodo) { var m = String(nodo.getAttribute('onclick') || '').match(/showPage\('([^']+)'\)/); return m ? m[1] : null }
  function situazioneDi(id) { for (var i = 0; i < SITUAZIONI.length; i++) if (SITUAZIONI[i].pagine.indexOf(id) >= 0) return SITUAZIONI[i]; return null }
  function normalizza(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim() }
  function classeEtichetta(tag) {
    if (!tag) return ''
    var t = tag.textContent
    // verde solo se la scheda dice davvero «gratuito»: la classe free sta anche su «Notizie in tempo reale»
    if (/gratuit/i.test(t)) return 'ceiv'
    if (/riservat/i.test(t)) return 'ris'
    if (/obbligator/i.test(t)) return 'obbl'
    if (/\bPD\b/.test(t)) return 'pd'
    return ''
  }
  function titoloPagina(id, scheda) {
    try { if (typeof PAGE_TITLES !== 'undefined' && PAGE_TITLES[id] && PAGE_TITLES[id][0]) return PAGE_TITLES[id][0] } catch (e) { /* sotto */ }
    var t = scheda && scheda.querySelector('.sc-title')
    return t ? t.textContent.trim() : ''
  }
  function schede() {
    var out = {}
    document.querySelectorAll('#page-home .service-card').forEach(function (c) { var id = paginaDi(c); if (id && !out[id]) out[id] = c })
    return out
  }

  /* ── caratteri: Barlow c'e' gia', si aggiunge la versione stretta per i titoli ── */
  function caratteri() {
    if (document.querySelector('link[data-s3-font]')) return
    var l = el('link'); l.rel = 'stylesheet'; l.setAttribute('data-s3-font', '')
    l.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&display=swap'
    document.head.appendChild(l)
  }

  /* ── testata ── */
  var vociMenu = []
  function testata() {
    var main = document.querySelector('.main')
    if (!main || main.querySelector('.s3-testa')) return
    var t = el('header', 's3-testa'), d = el('div')
    var logo = el('img'); logo.src = 'img/sito/logo-formedil-padova.png'; logo.alt = 'Formedil Padova — torna ai servizi'
    logo.onclick = function () { vai('home') }
    d.appendChild(logo)
    var menu = el('nav', 's3-menu'); menu.setAttribute('aria-label', 'Menu del portale')
    ;[['Servizi', 'home', function () { vai('home') }],
      ['Notizie', 'notizie', function () { vai('notizie') }],
      ['Il team', 'team', function () { vai('team') }],
      ['Contatti', null, function () { contatti() }]
    ].forEach(function (v) {
      var b = bottone(null, v[0]); b.dataset.pag = v[1] || ''; b.onclick = v[2]
      if (v[1] === 'notizie') { var c = el('span', 's3-conta'); c.hidden = true; b.appendChild(c) }
      vociMenu.push(b); menu.appendChild(b)
    })
    d.appendChild(menu)
    var tel = el('a', 's3-tel'); tel.href = TEL_HREF; tel.setAttribute('aria-label', 'Chiama l\'Area Sicurezza e Salute, ' + TEL + ' interno 4')
    tel.appendChild(icona('telefono')); tel.appendChild(document.createTextNode(TEL))
    d.appendChild(tel)
    t.appendChild(d)
    main.insertBefore(t, main.firstChild)
  }
  function contatti() {
    var go = function () { var c = document.getElementById('s3-contatti'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
    var home = document.getElementById('page-home')
    if (home && !home.classList.contains('active')) { vai('home'); setTimeout(go, 80) } else go()
  }

  /* ── avviso delle feste (28/11/2026, proposta A scelta dall'utente) ──
     Un riquadro sotto la ricerca con la chiusura dell'ufficio. Si accende e si spegne
     da solo con le date (giorno sull'ora di Roma). Solo nella home: nel modo «blocco»
     la home non c'è, quindi nei moduli dentro il sito dello studio grafico non compare.
     Proposte in 5_MEDIA/PUBBLICAZIONI/2026_11_Natale-portale-servizi/.
     ⚠️ L'ufficio lavora dal lunedì al giovedì: chiuso fino al 7 gennaio compreso vuol
     dire che si riapre LUNEDÌ 11. La frase per le urgenze non c'è: la decide l'ufficio.
     FESTE: inizio */
  var FESTE = {
    dal: '2026-11-27',
    al: '2027-01-07',
    titolo: 'Chiusi per le feste dal 24 dicembre al 7 gennaio',
    testo: "I moduli si possono mandare anche in quei giorni: li leggiamo da lunedì 11 gennaio. Buone Feste da tutta l'Area!",
  }
  function giornoRoma(d) {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d || new Date())
  }
  function inFeste(d) { var g = giornoRoma(d); return g >= FESTE.dal && g <= FESTE.al }
  /* FESTE: fine */
  function avvisoFeste() {
    var a = el('div', 's3-feste'); a.setAttribute('role', 'note')
    var ic = el('span', 's3-feste-ic'); ic.appendChild(icona('feste')); a.appendChild(ic)
    var t = el('span'); t.appendChild(el('strong', null, FESTE.titolo)); t.appendChild(el('small', null, FESTE.testo)); a.appendChild(t)
    return a
  }

  /* ── home ── */
  var righe = [], stato = { sit: 'tutti', testo: '' }
  function home() {
    var pag = document.getElementById('page-home')
    if (!pag || pag.querySelector('.s3-home')) return
    var sc = schede()
    var h = el('div', 's3-home')

    // apertura: domanda, ricerca, situazioni
    var ap = el('section', 's3-apertura')
    ap.appendChild(el('p', 's3-occhiello', 'Sportello online · Area Sicurezza e Salute'))
    ap.appendChild(el('h1', null, 'Cosa ti serve?'))
    var cerca = el('label', 's3-cerca')
    cerca.appendChild(icona('cerca'))
    var inp = el('input'); inp.type = 'search'; inp.autocomplete = 'off'; inp.enterKeyHint = 'search'
    // sul telefono il suggerimento lungo veniva tagliato a meta'
    inp.placeholder = window.matchMedia && window.matchMedia('(max-width: 760px)').matches ? 'Cerca: notifica, RLS, corso…' : 'Cerca: notifica, RLS, corso, patente a crediti…'
    inp.setAttribute('aria-label', 'Cerca un servizio')
    cerca.appendChild(inp)
    var kbd = el('kbd', null, '/'); kbd.title = 'Premi / per cercare'; cerca.appendChild(kbd)
    var sv = bottone('s3-svuota'); sv.hidden = true; sv.setAttribute('aria-label', 'Svuota la ricerca'); sv.appendChild(icona('chiudi'))
    cerca.appendChild(sv)
    ap.appendChild(cerca)
    var filtri = el('div', 's3-filtri'); filtri.setAttribute('role', 'group'); filtri.setAttribute('aria-label', 'Mostra i servizi per situazione')
    ;[{ id: 'tutti', nome: 'Tutti' }].concat(SITUAZIONI).forEach(function (s) {
      var b = bottone(null, s.nome); b.dataset.sit = s.id; b.setAttribute('aria-pressed', String(s.id === 'tutti'))
      b.onclick = function () { stato.sit = s.id; filtri.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)) }); applica() }
      filtri.appendChild(b)
    })
    ap.appendChild(filtri)
    h.appendChild(ap)
    if (inFeste()) h.appendChild(avvisoFeste())

    // in evidenza
    var ev = el('section', 's3-evidenza'); ev.setAttribute('aria-label', 'In evidenza')
    var seg = bottone('s3-segnala')
    var c1 = el('span', 's3-cerchio'); c1.appendChild(icona('segnalazione')); seg.appendChild(c1)
    var t1 = el('span'); t1.appendChild(el('strong', null, 'Hai visto un cantiere pericoloso?'))
    t1.appendChild(el('small', null, 'Segnalalo in due minuti, anche in forma anonima e con una foto.')); seg.appendChild(t1)
    seg.appendChild(el('span', 's3-vai', 'Segnala'))
    seg.onclick = function () { vai('segnalazione') }
    ev.appendChild(seg)
    h.appendChild(ev)
    /* (06/11/2026) le notizie: una striscia sola, la notizia in evidenza per prima (vedi strisciaNotizie) */
    h.appendChild(strisciaNotizie())

    // elenco
    var elenco = el('section', 's3-elenco'); elenco.id = 's3-servizi'; elenco.setAttribute('aria-label', 'Servizi')
    SITUAZIONI.forEach(function (s) {
      var ids = s.pagine.filter(function (id) { return sc[id] })
      if (!ids.length) return
      var g = el('div', 's3-gruppo'); g.dataset.sit = s.id
      var gt = el('div', 's3-gruppo-testa'); gt.appendChild(el('h2', null, s.nome)); gt.appendChild(el('span', null, s.frase)); g.appendChild(gt)
      var rr = el('div', 's3-righe')
      ids.forEach(function (id) { rr.appendChild(riga(id, sc[id], s)) })
      g.appendChild(rr)
      elenco.appendChild(g)
    })
    h.appendChild(elenco)
    // «Installa l'app»: nella grafica di prima stava nel menu laterale, che qui non si vede. La riga segue la
    // voce #nav-installa, che lo script dell'invito in index.html mostra solo quando il browser lo permette
    var gInf = elenco.querySelector('.s3-gruppo[data-sit="informato"] .s3-righe'), voce = document.getElementById('nav-installa')
    if (gInf && voce) {
      var ins = bottone('s3-riga s3-installa'); ins.dataset.sit = 'informato'; ins.dataset.pag = 'installa'; ins.hidden = true
      var ii = el('span', 's3-ico'); ii.appendChild(icona('installa')); ins.appendChild(ii)
      var it = el('span', 's3-testo'); it.appendChild(el('b', null, 'Installa l\'app')); it.appendChild(el('small', null, 'Il portale si apre da un\'icona, come le altre app.')); ins.appendChild(it)
      ins.appendChild(icona('freccia'))
      ins.onclick = function () { if (typeof window.apriInvitoApp === 'function') window.apriInvitoApp() }
      gInf.appendChild(ins)
      new MutationObserver(function () { applica() }).observe(voce, { attributes: true, attributeFilter: ['hidden'] })
    }
    /* Stessa idea per «Corsi e incontri aperti» (19/09/2026): la riga esiste
       gia' (viene dalla scheda), ma si vede SOLO se ci sono eventi aperti.
       A dirlo e' la voce #nav-iscrizioni, che index.html mostra o nasconde
       dopo aver letto l'elenco dal portale; il numero sta nel suo contatore.
       Cosi' la decisione sta in un posto solo e la veste la segue. */
    var vIscr = document.getElementById('nav-iscrizioni')
    if (vIscr) {
      new MutationObserver(function () { applica() })
        .observe(vIscr, { attributes: true, attributeFilter: ['hidden'], childList: true, subtree: true, characterData: true })
    }
    var vuoto = el('p', 's3-vuoto'); vuoto.hidden = true; vuoto.id = 's3-vuoto'
    h.appendChild(vuoto)

    // contatti
    var ct = el('section', 's3-contatti'); ct.id = 's3-contatti'
    ct.appendChild(el('h2', null, 'Parla con noi'))
    var cg = el('div', 's3-contatti-griglia')
    var tel = el('a', 's3-contatto'); tel.href = TEL_HREF
    tel.appendChild(icona('telefono')); tel.appendChild(el('small', null, 'Telefono')); tel.appendChild(el('b', null, TEL + ' ' + TEL_INT)); tel.appendChild(el('span', null, 'Tocca per chiamare'))
    cg.appendChild(tel)
    var em = el('div', 's3-contatto')
    em.appendChild(icona('email')); em.appendChild(el('small', null, 'Email'))
    ;['cpt@formedilpadova.it', 'cptpd@did.formedilpadova.it'].forEach(function (m, i) { var a = el('a', null, m); a.href = 'mailto:' + m; var w = el(i ? 'span' : 'b'); w.appendChild(a); em.appendChild(w) })
    // sotto le email il sito dell'ente, che si apre in un'altra scheda
    em.appendChild(el('small', 's3-sotto', 'Sito web'))
    var web = el('a', null, 'www.formedilpadova.it'); web.href = 'https://www.formedilpadova.it'; web.target = '_blank'; web.rel = 'noopener'
    var wb = el('b'); wb.appendChild(web); em.appendChild(wb)
    cg.appendChild(em)
    var nav = navigatore(), sede = el('a', 's3-contatto'); sede.href = nav.href
    if (nav.altraScheda) { sede.target = '_blank'; sede.rel = 'noopener' }
    sede.setAttribute('aria-label', 'Sede: ' + SEDE + '. Apri il percorso nel navigatore')
    // tutto il riquadro e' il pulsante, senza scritte d'istruzione (14/09/2026, chiesto dall'utente)
    sede.appendChild(icona('sede')); sede.appendChild(el('small', null, 'Sede')); sede.appendChild(el('b', null, 'Via Basilicata 10')); sede.appendChild(el('span', null, '35127 Padova'))
    cg.appendChild(sede)
    var team = bottone('s3-contatto')
    team.appendChild(icona('team')); team.appendChild(el('small', null, 'Chi siamo')); team.appendChild(el('b', null, 'Il team dell\'Area')); team.appendChild(el('span', null, 'Tecnici e referenti'))
    team.onclick = function () { vai('team') }
    cg.appendChild(team)
    ct.appendChild(cg)
    h.appendChild(ct)

    // passa l'app a qualcuno (26/09/2026, chiesto dall'utente): in fondo alla pagina, per non
    // disturbare; chi ha il portale sul telefono lo fa inquadrare a un altro, come i tecnici
    // fanno col gestionale in cantiere
    var passa = bottone('s3-passa')
    passa.setAttribute('aria-label', 'Passa l\'app a qualcuno: mostra il codice QR da inquadrare')
    var mini = el('span', 's3-passa-qr'); mini.innerHTML = QR_SVG
    var pt = el('span', 's3-passa-t')
    pt.appendChild(el('b', null, 'Passa l\'app a qualcuno'))
    pt.appendChild(el('span', null, 'Mostra il codice QR: basta inquadrarlo con la fotocamera'))
    passa.appendChild(mini); passa.appendChild(pt); passa.appendChild(icona('freccia'))
    passa.onclick = apriQr
    h.appendChild(passa)

    // piede con l'informativa sulla privacy
    var piede = el('footer', 's3-piede')
    piede.appendChild(el('span', null, 'Formedil Padova – Area Sicurezza e Salute · ' + SEDE))
    var pr = el('a', null, 'Informativa sulla privacy'); pr.href = PRIVACY; pr.target = '_blank'; pr.rel = 'noopener'
    piede.appendChild(pr)
    h.appendChild(piede)

    pag.insertBefore(h, pag.firstChild)
    applica()

    var aggiorna = function () { stato.testo = inp.value; sv.hidden = !inp.value; kbd.hidden = !!inp.value; applica() }
    inp.addEventListener('input', aggiorna)
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { inp.value = ''; aggiorna() }
      if (e.key === 'Enter') { var prima = righe.filter(function (r) { return !r.nodo.hidden })[0]; if (prima) { e.preventDefault(); vai(prima.id) } }
    })
    sv.onclick = function () { inp.value = ''; aggiorna(); inp.focus() }
    document.addEventListener('keydown', function (e) {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return
      var a = document.activeElement
      if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return
      if (!pag.classList.contains('active')) return
      e.preventDefault(); inp.focus()
    })
  }
  function riga(id, scheda, s) {
    var b = bottone('s3-riga'); b.dataset.sit = s.id; b.dataset.pag = id
    var ic = el('span', 's3-ico'); ic.appendChild(icona(id)); b.appendChild(ic)
    var tx = el('span', 's3-testo')
    var titolo = (scheda.querySelector('.sc-title') || {}).textContent || id
    var desc = (scheda.querySelector('.sc-desc') || {}).textContent || ''
    var tag = scheda.querySelector('.sc-tag')
    var bt = el('b', null, titolo.trim()); tx.appendChild(bt)
    var sm = el('small', null, desc.trim()); if (desc.trim()) tx.appendChild(sm)
    if (tag && tag.textContent.trim()) tx.appendChild(el('span', 's3-etichetta ' + classeEtichetta(tag), tag.textContent.trim()))
    b.appendChild(tx)
    b.appendChild(icona('freccia'))
    b.onclick = function () { vai(id) }
    righe.push({ id: id, sit: s.id, nodo: b, titolo: bt, testoTitolo: titolo.trim(), cerca: normalizza([titolo, desc, tag ? tag.textContent : '', PAROLE[id] || '', s.nome].join(' ')) })
    return b
  }
  function applica() {
    var q = normalizza(stato.testo), parole = q ? q.split(' ') : []
    righe.forEach(function (r) {
      var okSit = stato.sit === 'tutti' || r.sit === stato.sit
      var okTesto = parole.every(function (p) { return r.cerca.indexOf(p) >= 0 })
      r.nodo.hidden = !(okSit && okTesto)
      // evidenzia nel titolo la parola cercata, se c'e'
      r.titolo.textContent = r.testoTitolo
      if (parole.length) {
        var n = normalizza(r.testoTitolo), i = n.indexOf(parole[0])
        if (i >= 0 && n.length === r.testoTitolo.length) {
          r.titolo.textContent = ''
          r.titolo.appendChild(document.createTextNode(r.testoTitolo.slice(0, i)))
          r.titolo.appendChild(el('mark', 's3-trovato', r.testoTitolo.slice(i, i + parole[0].length)))
          r.titolo.appendChild(document.createTextNode(r.testoTitolo.slice(i + parole[0].length)))
        }
      }
    })
    var inst = document.querySelector('.s3-installa'), voce = document.getElementById('nav-installa')
    if (inst) inst.hidden = !(voce && !voce.hidden) || !(stato.sit === 'tutti' || stato.sit === 'informato') ||
      !parole.every(function (p) { return 'installa installare app applicazione telefono icona home'.indexOf(p) >= 0 })
    /* la riga dei corsi aperti: nascosta quando la voce di menu lo e',
       evidenziata con la fascia quando ci sono eventi (il numero lo porta
       il contatore della voce) */
    var rIscr = document.querySelector('.s3-riga[data-pag="iscrizioni"]')
    var vocIscr = document.getElementById('nav-iscrizioni')
    if (rIscr && vocIscr) {
      if (vocIscr.hidden) rIscr.hidden = true
      var cn = document.getElementById('nav-iscrizioni-conta')
      var n = cn && !cn.hidden ? parseInt(cn.textContent, 10) || 0 : 0
      var f = rIscr.querySelector('.s3-fascia')
      if (n > 0) {
        if (!f) { f = el('span', 's3-fascia'); rIscr.insertBefore(f, rIscr.firstChild) }
        f.textContent = 'Iscrizioni aperte \u00b7 ' + n + (n === 1 ? ' evento' : ' eventi')
        rIscr.classList.add('s3-aperte')
      } else {
        if (f) f.remove()
        rIscr.classList.remove('s3-aperte')
      }
    }
    var visibili = 0
    document.querySelectorAll('.s3-gruppo').forEach(function (g) {
      var n = g.querySelectorAll('.s3-riga:not([hidden])').length
      g.hidden = n === 0; visibili += n
    })
    var ev = document.querySelector('.s3-evidenza')
    if (ev) ev.hidden = !!(parole.length || stato.sit !== 'tutti')
    /* la striscia delle notizie segue la parte in evidenza (06/11/2026); con una classe, perché «hidden» lo usa già lei quando non ci sono notizie */
    var nz = document.querySelector('.s3-notizie')
    if (nz) nz.classList.toggle('s3-fuori', !!(parole.length || stato.sit !== 'tutti'))
    var v = document.getElementById('s3-vuoto')
    if (v) {
      v.hidden = visibili > 0
      if (!visibili) {
        v.textContent = 'Nessun servizio corrisponde a «' + stato.testo.trim() + '». Prova con un\'altra parola, oppure chiamaci: '
        var a = el('a', null, TEL + ' ' + TEL_INT); a.href = TEL_HREF; v.appendChild(a)
      }
    }
  }
  /* ── LA STRISCIA DELLE NOTIZIE (06/11/2026, proposta C scelta dall'utente) ──────────────
     Prima c'erano due carte, «Ultima notizia» e «In evidenza», che leggevano la notizia ognuna
     per conto suo: quando la notizia in evidenza era anche l'ultima, la home la mostrava due
     volte. Ora c'e' una striscia sola che si scorre col dito: per prima la notizia in evidenza
     (bordo arancione e «fino al»), poi le piu' recenti senza ripeterla, con la copertina sopra e
     il titolo sotto; in fondo «Tutte le notizie». La carta tagliata sul bordo dice da sola che ce
     ne sono altre. Non scorre da sola. Toccando una carta si apre proprio quella notizia.
     La notizia in evidenza sparisce da se' alla data di «evidenza_fino_al», come prima. */
  var NZ_MAX = 6
  var NZ_CAMPI = 'id,titolo,corpo,data_pubbl,fine_pubbl,created_at,pubblicata,evidenza_fino_al,immagine_url,immagini,video_url,link_esterno'
  /* 06/11/2026: il giorno italiano, non quello UTC di toISOString(). Programmate
     e scadute le scarta già il database; qui si ripete per la copia in memoria. */
  var oggiRoma = function () {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  }
  var dataBreve = function (iso) { var d = String(iso || '').slice(0, 10); return d ? d.split('-').reverse().join('/') : '' }
  var ytId = function (url) {
    var m = String(url || '').match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/)
    return m ? m[1] : null
  }
  /* la prima immagine della notizia: copertina, poi le altre foto, poi l'anteprima del video */
  var copertina = function (n) {
    if (n.immagine_url) return n.immagine_url
    var extra = []
    try { extra = Array.isArray(n.immagini) ? n.immagini : JSON.parse(n.immagini || '[]') } catch (e) { extra = [] }
    var u = extra.map(function (x) { return typeof x === 'string' ? x : (x && x.url) }).filter(Boolean)[0]
    if (u) return u
    var y = ytId(n.video_url) || ytId(n.link_esterno)
    return y ? 'https://i.ytimg.com/vi/' + y + '/hqdefault.jpg' : null
  }
  /* dalla home alla notizia: si apre la pagina Notizie e, appena la carta c'e', la si apre e ci si va */
  var apriNotizia = function (id) {
    vai('notizie')
    if (id == null) return
    var tentativi = 0
    var cerca = function () {
      var c = document.querySelector('.nz-card[data-id="' + String(id).replace(/"/g, '') + '"]')
      if (c) {
        if (!c.classList.contains('aperta')) { var p = c.querySelector('.nz-piu'); if (p) p.click() }
        c.scrollIntoView({ block: 'start' })
        return
      }
      if (++tentativi < 30) setTimeout(cerca, 150)
    }
    setTimeout(cerca, 100)
  }
  function strisciaNotizie() {
    var sez = el('section', 's3-notizie'); sez.setAttribute('aria-label', 'Notizie dell\'Area')
    var testa = el('div', 's3-notizie-testa')
    testa.appendChild(el('h2', null, 'Notizie dell\'Area'))
    var tutte = bottone('s3-notizie-tutte'); tutte.textContent = 'Tutte ›'; tutte.onclick = function () { apriNotizia(null) }
    testa.appendChild(tutte)
    sez.appendChild(testa)
    var striscia = el('div', 's3-striscia')
    sez.appendChild(striscia)
    sez.hidden = true

    var carta = function (n, evid) {
      var b = bottone('s3-nz' + (evid ? ' s3-nz-evid' : ''))
      var foto = el('span', 's3-nz-foto')
      var u = copertina(n)
      if (u) {
        var img = el('img'); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'
        /* (17/11/2026) la miniatura, non l'originale (fino a 3,4 MB per un riquadro da 215 px);
           lo sfondo sfocato usa la più piccola; se la miniatura manca si torna all'originale */
        var mini = window.nzMin ? window.nzMin(u) : null
        if (mini) { img.src = mini.src; img.srcset = mini.srcset; img.sizes = '230px' } else img.src = u
        foto.style.setProperty('--s3-sfondo', 'url(' + JSON.stringify(mini ? mini.src : u) + ')')
        img.onerror = function () {
          if (mini && img.dataset.orig !== '1') {
            img.dataset.orig = '1'; img.removeAttribute('srcset'); img.src = u
            foto.style.setProperty('--s3-sfondo', 'url(' + JSON.stringify(u) + ')')
            return
          }
          img.remove(); foto.style.removeProperty('--s3-sfondo'); foto.appendChild(icona('notizie'))
        }
        foto.appendChild(img)
      }
      else foto.appendChild(icona('notizie'))
      b.appendChild(foto)
      var tx = el('span', 's3-nz-testo')
      var giorno = dataBreve(n.evidenza_fino_al)
      tx.appendChild(el('em', null, evid ? (giorno ? 'In evidenza · fino al ' + giorno : 'In evidenza') : dataBreve(n.data_pubbl || n.created_at)))
      tx.appendChild(el('strong', null, n.titolo))
      b.appendChild(tx)
      b.onclick = function () { apriNotizia(n.id) }
      return b
    }
    var disegna = function (ultime, evid) {
      var oggi = oggiRoma()
      var buone = function (x) {
        return x && x.pubblicata !== false && x.titolo &&
          !(x.data_pubbl && x.data_pubbl > oggi) && !(x.fine_pubbl && x.fine_pubbl < oggi)
      }
      var e = evid && buone(evid) ? evid : null
      var altre = (ultime || []).filter(buone).filter(function (x) { return !(e && (x.id === e.id || x.titolo === e.titolo)) })
      var lista = (e ? [e] : []).concat(altre).slice(0, NZ_MAX)
      if (!lista.length) return
      striscia.textContent = ''
      lista.forEach(function (n, i) { striscia.appendChild(carta(n, !!e && i === 0)) })
      var fine = bottone('s3-nz s3-nz-tutte')
      fine.appendChild(el('strong', null, 'Tutte le notizie ›'))
      fine.onclick = function () { apriNotizia(null) }
      striscia.appendChild(fine)
      sez.hidden = false
    }

    /* subito quello che c'e' in memoria, poi il database */
    var cache = null
    try { cache = JSON.parse(localStorage.getItem('formedil_news_cache_v2') || 'null') } catch (e) { cache = null }
    if (cache && cache.items) disegna(cache.items, null)
    var client = null
    try { client = (typeof _sb !== 'undefined') ? _sb : null } catch (e) { client = null }
    if (client) {
      var oggi = oggiRoma()
      Promise.all([
        client.from('notizie').select(NZ_CAMPI).eq('pubblicata', true)
          .order('data_pubbl', { ascending: false }).order('created_at', { ascending: false }).limit(NZ_MAX + 1),
        client.from('notizie').select(NZ_CAMPI).eq('pubblicata', true).gte('evidenza_fino_al', oggi)
          .order('evidenza_fino_al', { ascending: true }).limit(1),
      ]).then(function (r) {
        var ultime = r[0] && r[0].data
        var evid = r[1] && r[1].data && r[1].data[0]
        if (ultime) disegna(ultime, evid || null)
      }).catch(function () { /* resta quello in memoria, o la striscia nascosta */ })
    }
    return sez
  }

  /* ── pagine dei servizi: intestazione semplice ── */
  var EMOJI = /(?:[\u{1F000}-\u{1FAFF}]|[☀-➿]|[⬀-⯿]|[⌀-⏿]|[←-⇿]|[■-◿]|ℹ)(?:️|‍(?:[\u{1F000}-\u{1FAFF}]|[☀-➿]))*️?/gu
  function togliEmoji(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName
        if (p === 'OPTION' || p === 'SELECT' || p === 'TEXTAREA' || p === 'SCRIPT' || p === 'STYLE') return NodeFilter.FILTER_REJECT
        EMOJI.lastIndex = 0
        return EMOJI.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
      }
    })
    var nodi = []
    while (w.nextNode()) nodi.push(w.currentNode)
    nodi.forEach(function (n) { EMOJI.lastIndex = 0; n.nodeValue = n.nodeValue.replace(EMOJI, '').replace(/^\s+(?=\S)/, function (m) { return /\n/.test(m) ? m : '' }) })
    root.querySelectorAll('.fi-icon, .rc-icon, .form-header h2 svg').forEach(function (x) { x.style.display = 'none' })
  }
  function pagine() {
    var sc = schede()
    document.querySelectorAll('.page').forEach(function (p) {
      var id = p.id.replace(/^page-/, '')
      if (id === 'home' || p.querySelector(':scope > .s3-pag-testa')) return
      try { togliEmoji(p) } catch (e) { /* le icone restano */ }
      var t = el('div', 's3-pag-testa')
      var ind = bottone('s3-indietro'); ind.appendChild(icona('freccia')); ind.appendChild(document.createTextNode('Tutti i servizi'))
      ind.onclick = function () { vai('home') }
      t.appendChild(ind)
      var s = situazioneDi(id)
      if (s) t.appendChild(el('p', 's3-occhiello', s.nome))
      // la pagina Notizie ha gia' il suo titolo con l'indicatore in tempo reale
      if (id !== 'notizie') {
        t.appendChild(el('h1', null, titoloPagina(id, sc[id])))
        var tag = sc[id] && sc[id].querySelector('.sc-tag')
        if (tag && tag.textContent.trim()) t.appendChild(el('span', 's3-etichetta ' + classeEtichetta(tag), tag.textContent.trim()))
      }
      p.insertBefore(t, p.firstChild)
    })
  }

  /* ── barra in basso (telefono) ── */
  var tabs = []
  function barra() {
    if (document.querySelector('.s3-tab')) return
    var n = el('nav', 's3-tab'); n.setAttribute('aria-label', 'Navigazione')
    ;[['servizi', 'Servizi', 'elenco', function () { vai('home') }],
      ['notizie', 'Notizie', 'notizie', function () { vai('notizie') }],
      ['segnala', 'Segnala', 'segnalazione', function () { vai('segnalazione') }],
      ['contatti', 'Contatti', 'telefono', function () { contatti() }]
    ].forEach(function (v) {
      var b = bottone(null); b.dataset.tab = v[0]
      b.appendChild(icona(v[2])); b.appendChild(document.createTextNode(v[1]))
      if (v[0] === 'notizie') { var c = el('span', 's3-conta'); c.hidden = true; b.appendChild(c) }
      b.onclick = v[3]
      tabs.push(b); n.appendChild(b)
    })
    document.body.appendChild(n)
  }
  function aggiornaNavigazione() {
    var att = document.querySelector('.page.active')
    var id = att ? att.id.replace(/^page-/, '') : 'home'
    vociMenu.forEach(function (b) { b.classList.toggle('ora', b.dataset.pag === id || (b.dataset.pag === 'home' && !!situazioneDi(id) && id !== 'notizie' && id !== 'telegram')) })
    tabs.forEach(function (b) {
      var t = b.dataset.tab
      b.classList.toggle('ora', (t === 'notizie' && id === 'notizie') || (t === 'segnala' && id === 'segnalazione') || (t === 'servizi' && id !== 'notizie' && id !== 'segnalazione'))
    })
  }
  /* contatore delle notizie da leggere: lo stesso numero della scheda in home. La scheda si
     nasconde togliendo la classe «vis» e lascia il vecchio numero nel testo: si guarda la classe */
  function contatore() {
    var src = document.getElementById('home-nbadge')
    if (!src) return
    var copia = function () {
      var n = parseInt(src.textContent, 10) || 0
      var nascosto = !src.classList.contains('vis') || !n
      document.querySelectorAll('.s3-conta').forEach(function (c) { c.textContent = String(n); c.hidden = nascosto })
    }
    copia()
    new MutationObserver(copia).observe(src, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['class'] })
  }

  function avvia() {
    if (document.documentElement.getAttribute('data-veste') !== 'sito3') return
    ;[caratteri, testata, home, pagine, barra, contatore].forEach(function (fn) {
      try { fn() } catch (e) { console.log('[veste-sito3] ' + fn.name + ':', e && e.message) }
    })
    aggiornaNavigazione()
    document.querySelectorAll('.page').forEach(function (p) {
      new MutationObserver(aggiornaNavigazione).observe(p, { attributes: true, attributeFilter: ['class'] })
    })
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', avvia)
  else avvia()
})()

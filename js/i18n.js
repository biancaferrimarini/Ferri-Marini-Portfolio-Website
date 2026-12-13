'use strict';
(function(){
  let saved='en';
  try{saved=localStorage.getItem('portfolio-language')||'en';}catch{}
  const language=saved==='it'?'it':'en';
  window.portfolioLanguage=language;
  const dictionary={
    'Skip to content':'Vai al contenuto','Open menu':'Apri il menu','Close':'Chiudi','Main navigation':'Menu principale',
    'Ferri Marini home':'Homepage Ferri Marini','Language':'Lingua','View website in English':'Visualizza il sito in inglese','Visualizza il sito in italiano':'Visualizza il sito in italiano',
    'Portfolio':'Portfolio','About':'Chi sono','Contact':'Contatti','Discover 3D':'Scopri il 3D','Close image':'Chiudi immagine','Full image viewer':'Visualizzatore immagine a schermo intero',
    'Physical craft. Digital form.':'Artigianalità fisica. Forma digitale.','PHYGITAL FASHION DESIGNER':'DESIGNER DI MODA PHYGITAL',
    'BIANCA FERRI MARINI':'BIANCA FERRI MARINI','SELECTED WORK':'LAVORI SELEZIONATI','THE PORTFOLIO':'IL PORTFOLIO',
    'DESIGN REMAKES':'REMAKE DI DESIGN','TERRA360':'TERRA360','Contact Me':'Contattami','Selected Work':'Lavori selezionati',
    'BETWEEN THE PHYSICAL & THE DIGITAL':'TRA IL FISICO E IL DIGITALE','A considered approach.':'Un approccio consapevole.','A different dimension.':'Una dimensione diversa.',
    'Discover the practice':'Scopri la pratica','Portfolio | Bianca Ferri Marini':'Portfolio | Bianca Ferri Marini','About | Bianca Ferri Marini':'Chi sono | Bianca Ferri Marini','Contact | Bianca Ferri Marini':'Contatti | Bianca Ferri Marini',
    'Rooted in craft.':'Radicata nella sartoria.','Reimagined digitally.':'Reinterpretata in digitale.','THE PRACTICE / BIANCA FERRI MARINI':'LA PRATICA / BIANCA FERRI MARINI',
    'ABOUT':'CHI SONO','Between two':'Tra due','worlds.':'mondi.','A DIALOGUE BETWEEN CRAFT & TECHNOLOGY':'UN DIALOGO TRA SARTORIA E TECNOLOGIA',
    'From construction':'Dalla costruzione','to possibility.':'alla possibilità.','Explore Portfolio':'Esplora il portfolio',
    'CONTACT / BIANCA FERRI MARINI':'CONTATTI / BIANCA FERRI MARINI','Let’s create':'Creiamo','something.':'qualcosa.','For creative collaborations,':'Per collaborazioni creative,','commissions and conversations.':'progetti e nuove conversazioni.',
    'DIGITAL CRAFT / PHYSICAL POSSIBILITY':'ARTIGIANALITÀ DIGITALE / POSSIBILITÀ FISICHE','Discover':'Scopri il','3D.':'3D.','A thoughtful bridge between garment construction and digital fashion, where each decision can be explored before a physical sample is made.':'Un ponte consapevole tra costruzione del capo e moda digitale, dove ogni scelta può essere esplorata prima di realizzare un campione fisico.',
    'Explore the workflow':'Scopri il workflow','The 3D workflow':'Il workflow 3D',
    '01 / VISUALISE':'01 / VISUALIZZARE','See the garment':'Vedi il capo','before it exists.':'prima che esista.','In 3D, silhouette, fit, proportion and construction details become visible early in the design process. A digital garment gives the team a clear preview to discuss, refine and approve before fabric is cut.':'In 3D, silhouette, vestibilità, proporzioni e dettagli costruttivi diventano visibili già nelle prime fasi del progetto. Il capo digitale offre al team un’anteprima chiara da discutere, perfezionare e approvare prima del taglio del tessuto.','By reducing avoidable physical samples and repeated material tests, this first step can save time and resources while supporting a more sustainable way to develop fashion.':'Ridurre i campioni fisici evitabili e le prove ripetute sui materiali può far risparmiare tempo e risorse, favorendo un processo di sviluppo della moda più sostenibile.','01 / A garment brought into digital form':'01 / Un capo tradotto in forma digitale',
    '02 / REFINE':'02 / PERFEZIONARE','Refine before':'Perfeziona prima','sampling.':'del campionario.','Fit and construction can be reviewed on a digital avatar alongside the two-dimensional pattern. Proportions, seams and volume are adjusted in context, making technical conversations more precise before production begins.':'Vestibilità e costruzione possono essere valutate su un avatar digitale insieme al cartamodello bidimensionale. Proporzioni, cuciture e volumi si correggono nel loro contesto, rendendo più precise le decisioni tecniche prima della produzione.','Fewer rounds of physical sampling can mean less wasted fabric and more focused development. Digital fitting supports sustainability by helping teams make informed choices earlier, while preserving the craft behind the garment.':'Meno cicli di campionatura fisica possono significare meno tessuto sprecato e uno sviluppo più mirato. La prova digitale sostiene la sostenibilità aiutando il team a scegliere con consapevolezza fin dall’inizio, senza perdere la conoscenza sartoriale che dà forma al capo.','02 / Fit, construction and pattern in one view':'02 / Vestibilità, costruzione e cartamodello insieme',
    '03 / EXPLORE MATERIALS':'03 / ESPLORARE I MATERIALI','Test the material':'Esplora le possibilità','possibilities.':'dei materiali.','Digital fabric and colour studies make it possible to compare different directions on the same silhouette. Teams can see how material choices change a garment’s character before committing to multiple physical samples.':'Le prove digitali di tessuto e colore permettono di confrontare diverse direzioni sulla stessa silhouette. Il team può vedere come cambiano il carattere del capo prima di realizzare più campioni fisici.','This can help narrow the options, reduce unnecessary swatches and support more sustainable decisions without losing the tactile judgement that comes from working with real materials.':'Questo aiuta a selezionare le opzioni, limitare le prove di tessuto superflue e prendere decisioni più sostenibili, mantenendo il valore della valutazione tattile dei materiali reali.','03 / Comparing colour and material direction':'03 / Confronto tra colore e materiali',
    '04 / MAKE':'04 / REALIZZARE','From digital pattern':'Dal cartamodello digitale','to physical garment.':'al capo fisico.','Digital garment development can connect the 3D preview with pattern pieces prepared for physical production. The result is a more legible path from design intention to making, grounded in construction knowledge.':'Lo sviluppo digitale del capo collega l’anteprima 3D alle sagome del cartamodello destinate alla produzione fisica. Il passaggio dall’idea alla realizzazione diventa più leggibile e resta radicato nella conoscenza costruttiva.','3D does not replace the hands-on process. It helps resolve questions earlier, so materials, time and craft can be used with greater care. That is one practical way a digital workflow can contribute to sustainability.':'Il 3D non sostituisce il lavoro manuale. Aiuta a chiarire i dubbi in anticipo, così materiali, tempo e competenze sartoriali possono essere usati con maggiore cura. È un modo concreto in cui il workflow digitale può contribuire alla sostenibilità.','04 / Digital development alongside physical craft':'04 / Sviluppo digitale e artigianalità fisica',
    'A THOUGHTFUL PROCESS, MADE TOGETHER':'UN PROCESSO CONSAPEVOLE, DA CREARE INSIEME','For collaborations, commissions and conversations about digital fashion, garment construction and more sustainable ways to develop a collection.':'Per collaborazioni, progetti e conversazioni sulla moda digitale, la costruzione dei capi e modi più sostenibili di sviluppare una collezione.',
    'Career':'Percorso','Software & Skills':'Software e competenze','Exhibitions':'Mostre','Collaborations':'Collaborazioni','Email':'Email','Website':'Sito web','Instagram':'Instagram','LinkedIn':'LinkedIn',
    'PHYSICAL REFERENCE':'REFERENCE FISICA','DIGITAL FORM':'FORMA DIGITALE','CONSTRUCTION NOTES':'NOTE COSTRUTTIVE','SOFTWARE':'SOFTWARE','TECHNIQUES':'TECNICHE',
    'Rotate':'Ruota','Pan':'Sposta','Zoom':'Zoom','Left-click + drag':'Trascina con il tasto sinistro','Right-click + drag':'Trascina con il tasto destro','Mouse wheel':'Rotellina del mouse',
    'Drag with one finger':'Trascina con un dito','Drag with two fingers':'Trascina con due dita','Pinch with two fingers':'Pizzica con due dita','Reset view':'Reimposta vista','Fullscreen':'Schermo intero','Expand 3D view':'Espandi la vista 3D','Close fullscreen':'Chiudi schermo intero',
    'LOAD 3D VIEWER':'CARICA VISUALIZZATORE 3D','Loading Digital Garment':'Caricamento del capo digitale','3D VIEW COMING SOON':'VISTA 3D IN ARRIVO','The 3D view will be available soon.':'La vista 3D sarà disponibile a breve.',
    'The 3D view could not be loaded. Please try again.':'Non è stato possibile caricare la vista 3D. Riprova.','The 3D viewer could not start. Please reload and try again.':'Il visualizzatore 3D non si è avviato. Ricarica la pagina e riprova.',
    '3D needs WebGL 2. Try a recent browser with hardware acceleration enabled.':'La vista 3D richiede WebGL 2. Prova un browser aggiornato con accelerazione hardware attiva.',
    'Loading image…':'Caricamento immagine…','The original image could not be loaded.':'Non è stato possibile caricare l’immagine originale.','Swipe to browse · Pinch to zoom':'Scorri per navigare · Pizzica per ingrandire','Pinch to zoom · Drag to move':'Pizzica per ingrandire · Trascina per spostare','Play automatic slideshow':'Avvia presentazione automatica','Pause automatic slideshow':'Metti in pausa la presentazione','Previous render':'Render precedente','Next render':'Render successivo','Previous image':'Immagine precedente','Next image':'Immagine successiva','Open full image:':'Apri immagine intera:','The portfolio could not be loaded. Please refresh the page.':'Impossibile caricare il portfolio. Ricarica la pagina.','New work coming soon.':'Nuovi lavori in arrivo.','The portfolio could not be loaded.':'Impossibile caricare il portfolio.','IMAGE TO COME':'IMMAGINE IN ARRIVO','IMAGE UNAVAILABLE':'IMMAGINE NON DISPONIBILE','REFERENCE IMAGE':'IMMAGINE DI RIFERIMENTO','Physical reference':'Reference fisica','Contact details coming soon.':'Contatti in arrivo.','Contact details are currently unavailable.':'I contatti non sono al momento disponibili.','Manage portfolio':'Gestisci portfolio','Try again':'Riprova',
    'Portfolio, About, Contact':'Portfolio, Chi sono, Contatti','Portfolio | Bianca Ferri Marini':'Portfolio | Bianca Ferri Marini','Discover 3D | Bianca Ferri Marini':'Scopri il 3D | Bianca Ferri Marini',
    'The site is not configured for this custom domain.':'Il sito non è configurato per questo dominio.'
  };
  const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
  const t=value=>{
    const key=clean(value);
    return language==='it'&&Object.hasOwn(dictionary,key)?dictionary[key]:value;
  };
  window.portfolioT=t;
  function translateNode(node){
    if(node.nodeType!==Node.TEXT_NODE)return;
    const original=node.nodeValue, normalized=clean(original);
    const translated=t(normalized);
    if(translated===normalized)return;
    const leading=original.match(/^\s*/)?.[0]||'',trailing=original.match(/\s*$/)?.[0]||'';
    node.nodeValue=leading+translated+trailing;
  }
  function translateElement(el){
    for(const attr of ['aria-label','aria-description','title','alt','placeholder','content']){
      const value=el.getAttribute?.(attr);
      if(!value)continue;
      const translated=t(value);
      if(translated!==value)el.setAttribute(attr,translated);
    }
  }
  function apply(root){
    if(language!=='it'||!root)return;
    if(root.nodeType===Node.TEXT_NODE){translateNode(root);return;}
    translateElement(root);
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode())translateNode(walker.currentNode);
    if(root.querySelectorAll)root.querySelectorAll('*').forEach(translateElement);
  }
  if(language==='it'){
    document.documentElement.lang='it';
    apply(document.documentElement);
    const observer=new MutationObserver(records=>records.forEach(record=>{
      if(record.type==='characterData')translateNode(record.target);
      else if(record.type==='attributes')translateElement(record.target);
      else record.addedNodes.forEach(apply);
    }));
    observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','aria-description','title','alt','placeholder','content']});
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('[data-set-language]');if(!button)return;
    const next=button.dataset.setLanguage==='it'?'it':'en';
    if(next===language)return;
    try{localStorage.setItem('portfolio-language',next);}catch{return;}
    window.location.reload();
  });
  document.querySelectorAll('[data-set-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.setLanguage===language)));
})();
/* UD2 · Taller verd: set sessions independents dins de la mateixa unitat.
   Conserva la resta dels continguts, el debat i el qüestionari final.
   Navegació sense salts llargs ni dades de l'alumnat. */
(function(){
'use strict';
const S=[
 {icon:'💻',short:'Tinkercad',title:'Comencem amb Tinkercad',
  lead:'Dissenyarem les parets del fanalet. Entrarem a Pixabay, seleccionarem la pestanya «Vectorials» i descarregarem dibuixos de Nadal molt senzills en format .svg per començar el disseny a Tinkercad.',
  theory:'Treballarem amb imatges de Nadal descarregades de Pixabay i les adaptarem al fanalet. Una imatge JPG/PNG serveix de referència; per incorporar-ne el contorn a Tinkercad necessitem un SVG adequat o dibuixar les formes sobre el pla de treball, amb mides reals.',
  goal:'Disseny nou creat, dues imatges de Pixabay descarregades i primeres mides comprovades.',
  tasks:[
   ['📏','MESURA','Observa la peça original, apunta les mides i els punts on encaixa al fanalet.'],
   ['💻','OBRE TINKERCAD','Crea un disseny nou amb el nom «UD2 · Fanalet Nadal».'],
   ['🖼️','BUSCA I DESCARREGA','Entra a Pixabay, cerca dues imatges de Nadal, descarrega-les i tria les que tinguin formes senzilles per poder-les adaptar.'],
   ['✅','COMPROVA','Fes una primera prova del contorn, compara les mides amb el fanalet i desa el projecte.']
  ],links:[['Pixabay · pestanya Vectorials','https://pixabay.com/es/vectors/'],['Obrir Tinkercad','https://www.tinkercad.com/']]},
 {icon:'✏️',short:'Modificacions',title:'Acabem de triar i modificar',
  lead:'Revisarem que els dibuixos de Pixabay siguin vectorials, de formes senzilles i en format .svg, i comprovarem els contorns i les mides del disseny.',
  theory:'Per tallar una forma amb làser necessitem contorns definits, una escala correcta i unions resistents. Els detalls massa fins poden trencar-se i les peces soltes poden caure.',
  goal:'Una proposta millorada, amb els contorns i els encaixos revisats.',
  tasks:[
   ['🖼️','REVISA','Acaba de triar les imatges de Pixabay i identifica quin contorn aprofitaràs de cadascuna.'],
   ['✏️','MODIFICA','Canvia les formes, les mides, els forats i les unions perquè encaixin a la carcassa.'],
   ['👀','COMPARA','Fes dues versions i decideix quina és més fàcil de fabricar i aprofita millor el material.'],
   ['💾','GUARDA','Desa els canvis i fes una captura de la proposta escollida.']
  ],links:[['Pixabay · pestanya Vectorials','https://pixabay.com/es/vectors/'],['Continuar a Tinkercad','https://www.tinkercad.com/']]},
 {icon:'📤',short:'Lliurament',title:'Acabem les modificacions i lliurem',
  lead:'Acabarem els últims canvis i lliurarem els arxius en format .svg perquè la professora els revisi abans de preparar el tall làser.',
  theory:'Un fitxer SVG conserva els contorns vectorials necessaris per preparar el tall. El programa de la talladora ha de verificar les línies, els forats i l’escala 1:1. No tallarem fins que la professora doni el vistiplau.',
  goal:'Disseny final desat, captura i fitxer revisable lliurats a la professora.',
  tasks:[
   ['✏️','ACABA','Fes els últims ajustos i comprova les mides de la decoració.'],
   ['📐','PREPARA EL SVG','Exporta els contorns que s’han de tallar i revisa que tinguin les mides correctes.'],
   ['📸','FES UNA CAPTURA','Guarda una imatge clara del model definitiu.'],
   ['📤','ENVIA','Lliura el disseny, l’SVG i la captura segons les instruccions de la professora.']
  ],links:[['Obrir Tinkercad','https://www.tinkercad.com/'],['Obrir Classroom','https://classroom.google.com/']]},
 {icon:'🧩',short:'micro:bit I',title:'Programació de micro:bit · Part 1',
  lead:'Utilitzarem la IA autoritzada del centre per crear un programa senzill de LEDs amb micro:bit i micro:shield. Cada línia del codi ha de tenir un comentari explicatiu en català. Consulteu la guia del projecte.',
  theory:'MakeCode permet programar la micro:bit amb blocs, esdeveniments, condicions i repeticions. Abans de crear cap bloc cal entendre què ens demana exactament la professora.',
  goal:'Projecte creat i primera versió del programa seguint les consignes explicades a classe.',
  tasks:[
   ['📓','ESCRIU','Anota al quadern els requisits exactes que ha indicat la professora.'],
   ['💻','OBRE MAKECODE','Crea un projecte anomenat «UD2 · Microbit Nadal».'],
   ['🧩','PROGRAMA','Construeix els primers blocs del programa seguint l’ordre de les instruccions.'],
   ['▶️','PROVA','Fes una prova al simulador, identifica els errors i desa el projecte.']
  ],links:[['Obrir Gemini (si està habilitat)','https://gemini.google.com/'],['Obrir MakeCode','https://makecode.microbit.org/']]},
 {icon:'✅',short:'micro:bit II',title:'Programació de micro:bit · Part 2',
  lead:'Amb l’ajuda de la IA autoritzada del centre, revisarem i millorarem el codi de la micro:bit i el comprovarem a MakeCode i al dispositiu.',
  theory:'Programar també vol dir provar, detectar errors i tornar a provar. No podem donar per correcte un programa només perquè els blocs estan col·locats.',
  goal:'Programa acabat, verificat i preparat per transferir-lo a la micro:bit.',
  tasks:[
   ['🧩','ACABA','Incorpora les funcions que faltaven segons les consignes de la professora.'],
   ['▶️','SIMULA','Comprova cada resposta i cada acció que ha de realitzar.'],
   ['🔌','PROVA','Transfereix el programa a la micro:bit i comprova que funciona amb el material del taller.'],
   ['💾','GUARDA','Conserva el projecte i el fitxer .hex per poder muntar-lo després.']
  ],links:[['Obrir Gemini (si està habilitat)','https://gemini.google.com/'],['Continuar a MakeCode','https://makecode.microbit.org/']]},
 {icon:'🎄',short:'Muntatge',title:'Muntem el fanalet de Nadal',
  lead:'Muntarem el fanalet de Nadal amb les peces preparades i la micro:bit, i en comprovarem el funcionament.',
  theory:'Reutilitzarem la carcassa original. Abans del muntatge hem de verificar que les peces encaixin i que el circuit sigui segur. El tall làser i la manipulació elèctrica es faran amb les instruccions i supervisió de la professora.',
  goal:'Fanalet de Nadal muntat, estable i amb el programa comprovat.',
  tasks:[
   ['✂️','REVISA LES PECES','Comprova les peces tallades per la professora i compara-les amb el teu disseny.'],
   ['🧰','MUNTA','Canvia la decoració de Halloween per la de Nadal sense substituir tota la carcassa.'],
   ['🔌','INCORPORA','Col·loca la micro:bit i els elements necessaris segons les instruccions del taller.'],
   ['✅','COMPROVA','Revisa els encaixos, el muntatge, la seguretat i el funcionament.']
  ],links:[]},
 {icon:'🎬',short:'Vídeo final',title:'Vídeo final a Google Classroom',
  lead:'Gravarem un vídeo breu del fanalet acabat i el lliurarem a Google Classroom.',
  theory:'Una presentació tècnica ha de mostrar el procés, el resultat i els motius de les decisions. Podem gravar el projecte i les mans, sense mostrar cares ni dades personals.',
  goal:'Vídeo breu explicatiu lliurat a la tasca indicada de Google Classroom.',
  tasks:[
   ['📝','PREPARA EL GUIÓ','Explica el repte, les peces reutilitzades i les modificacions que has fet.'],
   ['📹','GRAVA','Ensenya el disseny, les peces, la micro:bit i el fanalet acabat.'],
   ['♻️','JUSTIFICA','Explica com el projecte té en compte l’ambient, les persones i el cost.'],
   ['📤','LLIURA','Revisa el vídeo i adjunta’l a la tasca indicada per la professora a Classroom; no el publiquis.']
  ],links:[['Obrir Google Classroom','https://classroom.google.com/']]}
];
function E(tag,cls,content){const e=document.createElement(tag);if(cls)e.className=cls;if(content!==undefined)e.textContent=content;return e}
function A(parent,tag,cls,content){const el=E(tag,cls,content);parent.append(el);return el}
function makeSession(item,i){
 const pane=E('section','ud2-green-session');pane.id='ud2-green-session-'+(i+1);
 pane.setAttribute('role','region');pane.setAttribute('aria-label','Sessió '+(i+1)+': '+item.title);
 const header=E('header','ud2-green-session-header');
 A(header,'span','ud2-green-big-icon',item.icon).setAttribute('aria-hidden','true');
 const headText=E('div');
 A(headText,'span','ud2-green-eyebrow','TALLER · SESSIÓ '+(i+1)+' DE 7');
 A(headText,'h3','',item.title);
 A(headText,'p','',item.lead);header.append(headText);pane.append(header);
 const guide=A(pane,'a','ud2-green-link','📘 Guia del projecte · Fanalet de Nadal'); guide.href='projecte-fanalet-nadal.html';
 if(item.links.length){
  A(pane,'p','ud2-green-open-label','🌐 PÀGINES QUE HAS D’OBRIR');
  const links=E('div','ud2-green-links');
  item.links.forEach(([label,href])=>{
   const link=A(links,'a','ud2-green-link',label+' ↗');
   link.href=href;link.target='_blank';link.rel='noopener noreferrer';
  });
  pane.append(links);
 }else{
  A(pane,'p','ud2-green-no-web','🌿 Avui no cal obrir cap web: treballarem al taller amb el material de classe.');
 }
 return pane;
}
function showProject(deliveries, header){
 const isGroupE=new URLSearchParams(location.search).get('grup')==='e';
 const wiringInstructions="<section><h2>2.1. Coneix la micro:bit i la micro:shield</h2><figure style=\"margin:18px 0\"><img loading=\"lazy\" width=\"1536\" height=\"1024\" src=\"imatges/microshield-ports.svg\" alt=\"Guia visual original de la micro:shield amb els ports i les connexions\" style=\"display:block;width:100%;height:auto;border-radius:10px\"><figcaption>Micro:shield · guia visual dels ports. Nota: el selector 3V/5V correspon al grup de pins blaus; no connectis motors directament als pins de senyal.</figcaption></figure><p><b>micro:bit:</b> és el cervell que executa el programa. <b>micro:shield:</b> és la placa d'expansió que facilita la connexió dels components. Amb l'alimentació desconnectada, insereix la micro:bit al connector de la shield en l'orientació indicada per la professora, sense forçar-la.</p><table><tr><th>Ports</th><th>Ús</th></tr><tr><td>P0, P1, P2</td><td>LEDs: recomanats per començar.</td></tr><tr><td>P3, P4, P6, P7, P8</td><td>Altres sortides; alguns comparteixen funcions amb la pantalla LED de la micro:bit. No hi ha P5 en aquest grup.</td></tr><tr><td>S0–S7</td><td>Servomotors; no són necessaris per al fanalet.</td></tr><tr><td>M1–M4</td><td>Motors DC; no són necessaris.</td></tr></table></section><section><h2 id=\"preparar-cables\">2.2. Preparem els cables i connectem un LED</h2>\n<h3>Pela només les puntes que connectaràs</h3>\n<figure style=\"margin:16px 0\">\n  <img src=\"imatges/fanalet-cable-pelat.webp\" width=\"960\" height=\"540\" loading=\"lazy\" alt=\"Cable blau amb la punta pelada. Només es veu coure al tram curt de l’extrem.\" style=\"display:block;width:100%;max-width:620px;height:auto;margin:auto;border-radius:12px\">\n  <figcaption style=\"max-width:620px;margin:8px auto 0\"><strong>Blau: aïllament.</strong> <strong>Color coure: punta pelada.</strong> El coure ha de fer contacte dins del connector.</figcaption>\n</figure>\n<ol>\n  <li><strong>Desconnecta l’alimentació.</strong> Desconnecta l’USB, les piles i qualsevol font externa abans de manipular el muntatge.</li>\n  <li><strong>Pela els extrems que faràs servir.</strong> Amb el pelacables, retira només el tros d’aïllament que entrarà al connector. Si connectes tots dos extrems del cable, pela tots dos extrems. La resta queda coberta.</li>\n  <li><strong>Fixa i aïlla les unions.</strong> Un cop connectat, el coure ha de quedar dins del connector o cobert amb un aïllant. Comprova que no sobresurt cap filament i que les unions veïnes no es toquen.</li>\n</ol>\n<svg viewBox=\"0 0 620 330\" role=\"img\" aria-label=\"Esquema del cable i del LED. Només els extrems del cable tenen coure al descobert. Al LED nou, la pota llarga és l’ànode positiu i la curta és el càtode negatiu.\" style=\"display:block;width:100%;max-width:620px;margin:16px auto 4px;font-family:system-ui,sans-serif\">\n  <rect x=\"1\" y=\"1\" width=\"618\" height=\"328\" rx=\"18\" fill=\"#f3f8fb\" stroke=\"#bdd4e0\"/>\n  <g font-size=\"23\" fill=\"#183c4c\" font-weight=\"700\">\n    <text x=\"30\" y=\"40\">El cable</text>\n    <text x=\"30\" y=\"195\">El LED</text>\n  </g>\n  <path d=\"M32 164H588\" stroke=\"#bdd4e0\"/>\n  <g stroke-linecap=\"round\">\n    <path d=\"M120 77H500\" stroke=\"#a34f23\" stroke-width=\"10\"/>\n    <path d=\"M120 75H500\" stroke=\"#f3b575\" stroke-width=\"3\"/>\n    <path d=\"M165 77H455\" stroke=\"#205b83\" stroke-width=\"21\"/>\n    <path d=\"M165 73H455\" stroke=\"#519cce\" stroke-width=\"4\"/>\n    <path d=\"M140 86V116M310 90V116M480 86V116\" stroke=\"#637d86\" stroke-width=\"2\"/>\n  </g>\n  <g font-size=\"19\" fill=\"#183c4c\" font-weight=\"650\" text-anchor=\"middle\">\n    <text x=\"140\" y=\"139\">Extrem pelat</text>\n    <text x=\"310\" y=\"139\">Aïllament</text>\n    <text x=\"480\" y=\"139\">Extrem pelat</text>\n  </g>\n  <path d=\"M293 239v64M327 239v38\" fill=\"none\" stroke=\"#647c86\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n  <path d=\"M278 238v-10a32 32 0 0 1 64 0v10z\" fill=\"#cdeef7\" stroke=\"#27647e\" stroke-width=\"3\"/>\n  <path d=\"M285 240h50\" stroke=\"#27647e\" stroke-width=\"4\"/>\n  <path d=\"M208 284h61l18 12M333 274l17-17h62\" fill=\"none\" stroke=\"#637d86\" stroke-width=\"2\"/>\n  <g fill=\"#183c4c\" font-size=\"21\" font-weight=\"700\">\n    <text x=\"50\" y=\"273\">Pota llarga (+)</text>\n    <text x=\"50\" y=\"299\" font-size=\"18\" font-weight=\"500\">Ànode</text>\n    <text x=\"420\" y=\"251\">Pota curta (−)</text>\n    <text x=\"420\" y=\"277\" font-size=\"18\" font-weight=\"500\">Càtode</text>\n  </g>\n</svg>\n<h3>Identifica les dues potes del LED</h3>\n<p>En un LED nou, la pota llarga és l’ànode (+) i la curta és el càtode (−). Al circuit de prova d’un sol LED, el senyal P0 arriba a l’ànode a través de la resistència i el càtode torna a GND amb el cable negre.</p><p>Per a un LED convencional, connecta el pin de senyal P0 a una resistència de 330 Ω i després a l'ànode (+) del LED; connecta el càtode (−) a G. No connectis el LED directament a 3V si el vols controlar amb el programa. Si utilitzes un mòdul LED de tres pins, comprova les etiquetes S, V i G i la tensió amb la professora.</p><svg viewBox=\"0 0 680 330\" role=\"img\" aria-label=\"Micro:bit: P0 passa per la resistència i arriba a la pota llarga del LED. La pota curta torna a GND amb el cable negre. P1 i P2 queden lliures.\" style=\"display:block;width:100%;max-width:680px;margin:16px auto;font-family:system-ui,sans-serif\">\n  <rect x=\"1\" y=\"1\" width=\"678\" height=\"328\" rx=\"18\" fill=\"#f3f8fb\" stroke=\"#bdd4e0\"/>\n  <rect x=\"28\" y=\"32\" width=\"240\" height=\"126\" rx=\"18\" fill=\"#203743\" stroke=\"#10272e\" stroke-width=\"3\"/>\n  <text x=\"148\" y=\"69\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"23\" font-weight=\"700\">micro:bit</text>\n  <path d=\"M128 92h40m-40 12h40m-40 12h40\" stroke=\"#f09884\" stroke-width=\"4\" stroke-dasharray=\"4 5\"/>\n  <g fill=\"#f3d08c\" stroke=\"#b68944\" stroke-width=\"2\">\n    <circle cx=\"58\" cy=\"152\" r=\"14\"/><circle cx=\"118\" cy=\"152\" r=\"14\"/><circle cx=\"178\" cy=\"152\" r=\"14\"/><circle cx=\"238\" cy=\"152\" r=\"14\"/>\n  </g>\n  <g fill=\"#fff\" font-size=\"16\" font-weight=\"700\" text-anchor=\"middle\">\n    <text x=\"58\" y=\"129\">P0</text><text x=\"118\" y=\"129\">P1</text><text x=\"178\" y=\"129\">P2</text><text x=\"238\" y=\"129\">GND</text>\n  </g>\n  <path d=\"M58 153V239H309M398 239h90v-61\" fill=\"none\" stroke=\"#b25025\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n  <rect x=\"309\" y=\"227\" width=\"89\" height=\"24\" rx=\"6\" fill=\"#f5d29d\" stroke=\"#965d29\" stroke-width=\"3\"/>\n  <path d=\"M328 229v20m16-20v20m19-20v20m16-20v20\" stroke=\"#965d29\" stroke-width=\"3\"/>\n  <path d=\"M238 221v8q25 10 0 20v8\" fill=\"none\" stroke=\"#f3f8fb\" stroke-width=\"13\"/><path d=\"M544 151v143H238v-45q25-10 0-20v-76\" fill=\"none\" stroke=\"#232d36\" stroke-width=\"5\" stroke-linejoin=\"round\"/>\n  <path d=\"M488 125v53M544 125v26\" stroke=\"#647c86\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n  <path d=\"M479 125V98a37 37 0 0 1 74 0v27z\" fill=\"#d0edf7\" stroke=\"#27647e\" stroke-width=\"3\"/>\n  <path d=\"M468 182h14M550 154h13\" stroke=\"#637d86\" stroke-width=\"2\"/>\n  <g fill=\"#183c4c\" font-size=\"18\" font-weight=\"700\">\n    <text x=\"355\" y=\"217\" text-anchor=\"middle\">330 Ω</text>\n    <text x=\"466\" y=\"179\" text-anchor=\"end\">Llarga (+)</text>\n    <text x=\"568\" y=\"159\">Curta (−)</text>\n    <text x=\"390\" y=\"288\" text-anchor=\"middle\">Cable negre · GND</text>\n  </g>\n  <circle cx=\"488\" cy=\"178\" r=\"5\" fill=\"#bf7749\"/><circle cx=\"544\" cy=\"151\" r=\"5\" fill=\"#bf7749\"/>\n</svg><p>Comença amb un LED i comprova que funciona abans d'afegir-ne més. No canviïs cables amb l'alimentació connectada.</p></section>";
 const ledGroupDiagram="<h3 id=\"grups-leds\">Tres grups de LEDs amb la micro:bit</h3>\n<figure style=\"margin:16px 0\">\n  <a href=\"imatges/fanalet-leds-p0-p1-p2.webp\">\n    <img src=\"imatges/fanalet-leds-p0-p1-p2.webp\" width=\"2400\" height=\"1660\" loading=\"lazy\" alt=\"Amplia l’esquema dels tres grups de tres LEDs en sèrie, amb les potes positives i negatives marcades i un retorn comú al GND de la micro:bit.\" style=\"display:block;width:100%;max-width:960px;height:auto;margin:auto;border-radius:12px\">\n  </a>\n  <figcaption style=\"max-width:960px;margin:8px auto 0\">Exemple de tres grups amb P0, P1 i P2 com a senyals de control. La pota curta del darrer LED de cada grup retorna al GND comú. Cada grup s’alimenta amb corrent limitat.</figcaption>\n</figure>\n";
 const programmingInstructions=isGroupE
  ? "<section id=\"programacio\"><h2>2. Programa la micro:bit amb MakeCode</h2><p>Quan tinguis el disseny de les parets, crea el programa a <a href=\"https://makecode.microbit.org/\">MakeCode</a>. La micro:bit controlarà els LEDs i la melodia nadalenca del fanalet. Mostra també un motiu nadalenc a la pantalla LED de la placa, com ara una estrella, un arbre o un floc de neu. Prova el programa al simulador i, després, comprova’l al fanalet.</p><div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px\"><div style=\"padding:16px;border:1px solid #d2e4da;border-radius:12px;text-align:center\"><strong style=\"font-size:28px\">9</strong><div>LEDs com a mínim</div></div><div style=\"padding:16px;border:1px solid #d2e4da;border-radius:12px;text-align:center\"><strong style=\"font-size:28px\">🔴 🟢 🟡 🔵 ⚪</strong><div>3 colors diferents com a mínim</div></div><div style=\"padding:16px;border:1px solid #d2e4da;border-radius:12px;text-align:center\"><strong style=\"font-size:28px\">♫</strong><div>Melodia nadalenca</div></div><div style=\"padding:16px;border:2px solid #6f9f83;border-radius:12px;text-align:center;background:#edf8f0\"><strong style=\"display:block;font-size:1.05rem;color:#14553e\">Dibuix de Nadal a la pantalla LED</strong><div style=\"margin-top:5px\">Mostra una estrella, un arbre o un floc de neu a la pantalla de la micro:bit.</div></div></div><p>El circuit ha de tenir branques en paral·lel, amb un màxim de tres LEDs en sèrie per branca quan l'alimentació ho permeti.</p></section>"+wiringInstructions+"<section><h2>2.3. Circuit de 9 LEDs: sèrie i paral·lel</h2>\n<p>Prepara com a mínim 9 LEDs de 3 colors diferents. Amb el muntatge de tres LEDs en sèrie, fes tres branques en paral·lel i posa LEDs del mateix color dins de cada branca. Connecta la pota curta d’un LED amb la llarga del següent.</p>"+ledGroupDiagram+"<p>La professora validarà el circuit i l’alimentació abans de connectar-los. Els pins de la micro:bit donen el senyal de control. Les branques de tres LEDs en sèrie s’alimenten amb una font adequada, de corrent limitat i amb GND comú.</p>\n</section>\n<section><h2>2.4. Programació amb MakeCode</h2>\n<ol><li>Obre <a href=\"https://makecode.microbit.org/\">MakeCode</a> i crea un projecte.</li><li>Programa amb blocs la seqüència de llums dels tres grups i la melodia nadalenca.</li><li>Fes servir els blocs de pantalla de MakeCode per dibuixar un motiu nadalenc a la matriu LED de la micro:bit.</li><li>Prova al simulador l’ordre de les llums, la durada, el so i el dibuix de la pantalla.</li></ol>\n</section>\n<section><h2>2.5. Prova i lliurament</h2>\n<p>Descarrega el fitxer .hex i transfereix-lo a la micro:bit per USB. Comprova el muntatge i la melodia al taller amb la professora.</p>\n<label><input type=\"checkbox\"> 9 LEDs com a mínim i almenys 3 colors diferents.</label>\n<label><input type=\"checkbox\"> Circuit en paral·lel revisat per la professora.</label>\n<label><input type=\"checkbox\"> Melodia nadalenca i seqüència de llums comprovades.</label><label><input type=\"checkbox\"> Motiu nadalenc visible a la pantalla LED de la micro:bit.</label>\n<div class=\"rule\"><h3>Què has de presentar a Classroom · Lliurament 2</h3><ul><li>El fitxer <code>.hex</code> descarregat de MakeCode.</li><li>Un esquema de les connexions amb els pins utilitzats.</li><li>Un vídeo en què es vegi la llum del fanalet i el motiu de la pantalla LED, i se senti la melodia.</li></ul></div>\n<a href=\"https://classroom.google.com/\">Obrir Classroom</a></section>"
  : "<section id=\"programacio\"><h2>2. Programa la micro:bit amb MakeCode</h2><p>Quan tinguis el disseny de les parets, crea el programa a <a href=\"https://makecode.microbit.org/\">MakeCode</a>. La micro:bit controlarà els LEDs i la melodia nadalenca del fanalet. Prova el programa al simulador i, després, comprova’l al fanalet.</p><div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px\"><div style=\"padding:16px;border:1px solid #d2e4da;border-radius:12px;text-align:center\"><strong style=\"font-size:28px\">12</strong><div>LEDs com a mínim</div></div><div style=\"padding:16px;border:1px solid #d2e4da;border-radius:12px;text-align:center\"><strong style=\"font-size:28px\">🔴 🟢 🟡 🔵 ⚪</strong><div>3 colors diferents com a mínim</div></div><div style=\"padding:16px;border:1px solid #d2e4da;border-radius:12px;text-align:center\"><strong style=\"font-size:28px\">♫</strong><div>Melodia nadalenca</div></div><div style=\"padding:16px;border:1px solid #d2e4da;border-radius:12px;text-align:center\"><strong style=\"font-size:28px\">&lt;/></strong><div>Codi senzill</div></div><div style=\"padding:16px;border:1px solid #d2e4da;border-radius:12px;text-align:center\"><strong style=\"font-size:28px\">//</strong><div>Comentari a cada línia</div></div></div><p>El circuit ha de tenir branques en paral·lel, amb un màxim de tres LEDs en sèrie per branca quan l'alimentació ho permeti. Cada alumne ha de saber explicar el programa complet.</p></section>"+wiringInstructions+"<section><h2>2.3. Circuit de 12 LEDs: sèrie i paral·lel</h2><p>Proposta de disseny: quatre branques en paral·lel, cadascuna amb tres LEDs en sèrie i una resistència pròpia. Total: 4 × 3 = 12 LEDs. Colors de LED disponibles: vermell, verd, groc, blau i blanc. Dins de cada branca, posa LEDs del mateix color i orienta’ls tots en el mateix sentit. Connecta la pota curta d’un LED amb la pota llarga del següent.</p>\n"+ledGroupDiagram+"<p><strong>Per al fanalet de 12 LEDs:</strong> l’esquema següent mostra les quatre branques de càrrega. La professora validarà els pins i el controlador que farem servir.</p><svg viewBox=\"0 0 690 280\" role=\"img\" aria-label=\"Quatre branques en paral·lel amb tres LEDs i una resistència en cada branca\"><g fill=\"none\" stroke=\"#29483d\" stroke-width=\"3\"><path d=\"M80 30 V220 M560 30 V220\"/></g><text x=\"80\" y=\"20\" text-anchor=\"middle\">+ V externa</text><text x=\"560\" y=\"20\" text-anchor=\"middle\">Retorn −</text><g transform=\"translate(0 55)\"><path d=\"M80 0 H130 M190 0 H235 M270 0 H330 M365 0 H425 M460 0 H560\" stroke=\"#29483d\" stroke-width=\"2.5\"/><rect x=\"130\" y=\"-9\" width=\"60\" height=\"18\" fill=\"white\" stroke=\"#29483d\"/><text x=\"160\" y=\"-15\" text-anchor=\"middle\" font-size=\"12\">R1</text><path d=\"M235 -12 L260 0 L235 12 Z M260 -13 V13 M260 0 H270\" fill=\"#dc2626\" stroke=\"#29483d\" stroke-width=\"2\"/><path d=\"M330 -12 L355 0 L330 12 Z M355 -13 V13 M355 0 H365\" fill=\"#dc2626\" stroke=\"#29483d\" stroke-width=\"2\"/><path d=\"M425 -12 L450 0 L425 12 Z M450 -13 V13 M450 0 H460\" fill=\"#dc2626\" stroke=\"#29483d\" stroke-width=\"2\"/><circle cx=\"80\" r=\"4\" fill=\"#29483d\"/><circle cx=\"560\" r=\"4\" fill=\"#29483d\"/><text x=\"600\" y=\"5\" font-size=\"12\">Branca 1</text></g><g transform=\"translate(0 110)\"><path d=\"M80 0 H130 M190 0 H235 M270 0 H330 M365 0 H425 M460 0 H560\" stroke=\"#29483d\" stroke-width=\"2.5\"/><rect x=\"130\" y=\"-9\" width=\"60\" height=\"18\" fill=\"white\" stroke=\"#29483d\"/><text x=\"160\" y=\"-15\" text-anchor=\"middle\" font-size=\"12\">R2</text><path d=\"M235 -12 L260 0 L235 12 Z M260 -13 V13 M260 0 H270\" fill=\"#16a34a\" stroke=\"#29483d\" stroke-width=\"2\"/><path d=\"M330 -12 L355 0 L330 12 Z M355 -13 V13 M355 0 H365\" fill=\"#16a34a\" stroke=\"#29483d\" stroke-width=\"2\"/><path d=\"M425 -12 L450 0 L425 12 Z M450 -13 V13 M450 0 H460\" fill=\"#16a34a\" stroke=\"#29483d\" stroke-width=\"2\"/><circle cx=\"80\" r=\"4\" fill=\"#29483d\"/><circle cx=\"560\" r=\"4\" fill=\"#29483d\"/><text x=\"600\" y=\"5\" font-size=\"12\">Branca 2</text></g><g transform=\"translate(0 165)\"><path d=\"M80 0 H130 M190 0 H235 M270 0 H330 M365 0 H425 M460 0 H560\" stroke=\"#29483d\" stroke-width=\"2.5\"/><rect x=\"130\" y=\"-9\" width=\"60\" height=\"18\" fill=\"white\" stroke=\"#29483d\"/><text x=\"160\" y=\"-15\" text-anchor=\"middle\" font-size=\"12\">R3</text><path d=\"M235 -12 L260 0 L235 12 Z M260 -13 V13 M260 0 H270\" fill=\"#eab308\" stroke=\"#29483d\" stroke-width=\"2\"/><path d=\"M330 -12 L355 0 L330 12 Z M355 -13 V13 M355 0 H365\" fill=\"#eab308\" stroke=\"#29483d\" stroke-width=\"2\"/><path d=\"M425 -12 L450 0 L425 12 Z M450 -13 V13 M450 0 H460\" fill=\"#eab308\" stroke=\"#29483d\" stroke-width=\"2\"/><circle cx=\"80\" r=\"4\" fill=\"#29483d\"/><circle cx=\"560\" r=\"4\" fill=\"#29483d\"/><text x=\"600\" y=\"5\" font-size=\"12\">Branca 3</text></g><g transform=\"translate(0 220)\"><path d=\"M80 0 H130 M190 0 H235 M270 0 H330 M365 0 H425 M460 0 H560\" stroke=\"#29483d\" stroke-width=\"2.5\"/><rect x=\"130\" y=\"-9\" width=\"60\" height=\"18\" fill=\"white\" stroke=\"#29483d\"/><text x=\"160\" y=\"-15\" text-anchor=\"middle\" font-size=\"12\">R4</text><path d=\"M235 -12 L260 0 L235 12 Z M260 -13 V13 M260 0 H270\" fill=\"#dc2626\" stroke=\"#29483d\" stroke-width=\"2\"/><path d=\"M330 -12 L355 0 L330 12 Z M355 -13 V13 M355 0 H365\" fill=\"#dc2626\" stroke=\"#29483d\" stroke-width=\"2\"/><path d=\"M425 -12 L450 0 L425 12 Z M450 -13 V13 M450 0 H460\" fill=\"#dc2626\" stroke=\"#29483d\" stroke-width=\"2\"/><circle cx=\"80\" r=\"4\" fill=\"#29483d\"/><circle cx=\"560\" r=\"4\" fill=\"#29483d\"/><text x=\"600\" y=\"5\" font-size=\"12\">Branca 4</text></g></svg><div class=\"rule\"><b>Atenció:</b> aquest és un esquema de càrrega, no una connexió directa a la micro:shield. Els pins P0–P8 són de senyal de 3 V i no poden alimentar tres LEDs en sèrie. Cal una font externa de baixa tensió adequada, resistències calculades segons els LEDs i un controlador de commutació compatible amb 3 V (amb terra comuna). La professora validarà el muntatge abans de connectar-lo. Si només disposem de 3 V, caldrà redissenyar el circuit amb un LED per branca i resistència individual, amb controlador adequat al corrent total.</div><p>Per controlar les quatre branques per separat es necessiten quatre canals de control. Els pins i els components definitius es fixaran després de verificar el material del taller.</p></section><section><h2>2.4. Programació amb IA</h2><p>Obre <a href=\"https://makecode.microbit.org/\">MakeCode</a> i crea un projecte. Utilitza la IA autoritzada pel centre per generar codi JavaScript de MakeCode, no JavaScript genèric.</p><div class=\"rule\"><b>Obligatori:</b> cada línia executable ha de tenir un comentari en català que expliqui què fa. No s'accepta un programa que no puguis explicar línia per línia.</div><h3>Elabora el teu propi prompt</h3><p>Redacta'l amb les teves paraules. No hi ha cap prompt model per copiar.</p><div style=\"display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px\"><div style=\"padding:16px;border:1px solid #c8ded1;border-radius:12px;background:#f1f7f4\"><b>🎯 Objectiu</b><p>Què ha de fer el fanalet?</p></div><div style=\"padding:16px;border:1px solid #c8ded1;border-radius:12px;background:#f1f7f4\"><b>🔌 Material</b><p>Quins components i pins validats utilitzaràs?</p></div><div style=\"padding:16px;border:1px solid #c8ded1;border-radius:12px;background:#f1f7f4\"><b>💡 Llums</b><p>Quina seqüència, colors i durada vols?</p></div><div style=\"padding:16px;border:1px solid #c8ded1;border-radius:12px;background:#f1f7f4\"><b>♫ So</b><p>Quina melodia i quan ha de sonar?</p></div><div style=\"padding:16px;border:1px solid #c8ded1;border-radius:12px;background:#f1f7f4\"><b>💻 Codi</b><p>Quin entorn i llenguatge necessites?</p></div><div style=\"padding:16px;border:1px solid #c8ded1;border-radius:12px;background:#f1f7f4\"><b>✅ Revisió</b><p>Com demanaràs comentaris en català i verificaràs el resultat?</p></div></div><h3>Com treballarem amb la IA?</h3><ol><li>Decideix quina seqüència de llums i melodia vols fer.</li><li>Anota els pins de control validats per la professora i el material real.</li><li>Redacta el teu propi prompt i demana el codi a la IA. Conserva el prompt que has escrit.</li><li>Llegeix cada comentari: identifica el pin, l’acció i el temps. Si no entens una línia, demana una explicació més senzilla.</li><li>Enganxa el codi a JavaScript de MakeCode i prova’l. Comprova també la melodia; si utilitzes P0 per a àudio, no l’utilitzis simultàniament per a llums.</li><li>Modifica un temps o una seqüència i explica què canvia.</li></ol><h3>Exemple mínim: un LED intermitent</h3><pre>basic.forever(function () { // Repeteix les instruccions contínuament.\n    pins.digitalWritePin(DigitalPin.P0, 1) // Encén el LED del pin P0.\n    basic.pause(500) // Espera mig segon.\n    pins.digitalWritePin(DigitalPin.P0, 0) // Apaga el LED del pin P0.\n    basic.pause(500) // Espera mig segon.\n}) // Final del bloc de repetició.</pre><p>1 = encès; 0 = apagat (en el circuit de LED convencional mostrat). 500 ms = mig segon. Adapta l'exemple al teu disseny, no el copiïs sense entendre'l.</p><p><a href=\"https://gemini.google.com/\">Obrir Gemini (si està habilitat)</a> · <a href=\"https://makecode.microbit.org/\">Obrir MakeCode</a></p></section><section><h2>2.5. Prova i lliurament</h2><p>Enganxa el codi a la pestanya JavaScript de MakeCode, comprova que no hi ha errors i prova el comportament al simulador. Descarrega el fitxer .hex i transfereix-lo a la micro:bit per USB. Comprova els LEDs físics al taller amb la professora.</p><label><input type=\"checkbox\"> 12 LEDs com a mínim i 3 colors diferents.</label><label><input type=\"checkbox\"> Circuit en paral·lel revisat per la professora.</label><label><input type=\"checkbox\"> Melodia nadalenca comprovada.</label><label><input type=\"checkbox\"> Pins i connexions identificats.</label><label><input type=\"checkbox\"> Programa senzill amb comentaris a cada línia.</label><label><input type=\"checkbox\"> Puc explicar el codi i modificar els temps.</label><label><input type=\"checkbox\"> Fanalet muntat i LEDs comprovats.</label><div class=\"rule\"><h3>Què has de presentar a Classroom · Lliurament 2</h3><ul><li>El fitxer <code>.hex</code> descarregat de MakeCode.</li><li>El codi amb comentaris en català.</li><li>Un esquema de les connexions amb els pins utilitzats.</li><li>Un vídeo del fanalet on es vegi la llum i se senti la melodia.</li></ul></div><a href=\"https://classroom.google.com/\">Obrir Classroom</a></section>";
 const overview=E('div','fanalet-overview');
 if(header)overview.append(header);
 const cards=A(overview,'div','fanalet-project-cards');
 const activities=[
  {
   id:'fanalet-parets', title:'Fer les parets en 2D',
   image:'assets/ud2/fanalet-reutilitzable.png',
   description:'Conserva la carcassa de Halloween i dissenya les noves parets amb Tinkercad.',
   submission:'Lliura el disseny de Tinkercad, els dos SVG (original i final) i una captura.',
   instructions:"<section id=\"parets\"><h2>1. Recupera el fanalet i dissenya les parets en 2D</h2><p>Recupera el fanalet que vas fer per Halloween. Conserva’n la carcassa i mesura les parets originals i els encaixos. Dissenya les noves parets nadalenques en 2D amb Tinkercad, des de la vista superior i a mida real. Prepara els fitxers SVG i presenta’ls per revisar-los abans del tall làser.</p><h3>Instruccions pas a pas</h3><ol><li><b>Mesura la paret original.</b> Anota l'amplada, l'alçada i els encaixos de la carcassa que reutilitzarem.</li><li><b>Busca una imatge nadalenca.</b> Entra a <a href=\"https://pixabay.com/es/vectors/\">Pixabay</a>, selecciona Vectorials i tria una figura senzilla: arbre, estrella, campana o floc de neu.</li><li><b>Descarrega el fitxer SVG.</b> No utilitzis una captura JPG o PNG com a fitxer de tall.</li><li><b>Obre Tinkercad.</b> Crea el disseny, importa l'SVG i treballa sobre el pla en 2D (vista superior). Adapta les dimensions de la figura a les de la paret.</li><li><b>Prepara el contorn.</b> Comprova que les unions siguin resistents, que no quedin peces soltes i que els encaixos originals es conservin.</li><li><b>Exporta i revisa.</b> Exporta l'SVG del disseny definitiu i comprova l'escala abans del tall. No utilitzis la talladora sense autorització.</li></ol><div class=\"rule\"><h3>Què has de presentar a Classroom · Lliurament 1</h3><ul><li>El disseny de les parets en 2D a Tinkercad.</li><li>El fitxer SVG original descarregat de Pixabay.</li><li>El fitxer SVG final de les parets, preparat per al tall.</li><li>Una captura del disseny final.</li></ul></div><p><a href=\"https://www.tinkercad.com/\">Obrir Tinkercad</a> · <a href=\"https://classroom.google.com/\">Obrir Classroom</a></p></section>"
  },
  {
   id:'fanalet-makecode', title:'Programar la micro:bit',
   image:'imatges/microshield-ports.svg',
   description:isGroupE?'Programa una seqüència de llums amb almenys 9 LEDs de 3 colors diferents, una melodia i un motiu nadalenc a la pantalla de la micro:bit.':'Programa amb MakeCode una seqüència de llums amb un mínim de 12 LEDs de 3 colors diferents i una melodia nadalenca.',
   submission:isGroupE?'Lliura el fitxer .hex, l’esquema de connexions i un vídeo de la prova.':'Lliura el fitxer .hex, el codi comentat, l’esquema de connexions i un vídeo de la prova.',
   instructions:programmingInstructions
  }
 ];
 deliveries.append(overview);
 for(const activity of activities){
  const button=A(cards,'button','fanalet-project-card');
  button.type='button';
  button.setAttribute('aria-controls',activity.id);
  const image=A(button,'img','');
  image.src=activity.image;
  image.alt='';
  image.loading='lazy';
  const copy=A(button,'span','fanalet-project-card-copy');
  A(copy,'strong','',activity.title);
  A(copy,'span','',activity.description);
  A(copy,'span','fanalet-project-card-submission',activity.submission);
  A(copy,'span','fanalet-project-card-action','Veure les instruccions');

  const panel=A(deliveries,'div','fanalet-project-view');
  panel.id=activity.id;
  panel.hidden=true;
  const back=A(panel,'button','fanalet-project-back','Tornar al projecte');
  back.type='button';
  panel.insertAdjacentHTML('beforeend',activity.instructions);
  const heading=panel.querySelector('h2');
  heading.tabIndex=-1;
  button.addEventListener('click',()=>{
   panel.hidden=false;
   overview.hidden=true;
   heading.focus();
  });
  back.addEventListener('click',()=>{
   panel.hidden=true;
   overview.hidden=false;
   button.focus();
  });
 }
}
function setupWorkshop(){
 const project=document.getElementById('ud2-main-panel-7');
 const topTab=document.getElementById('ud2-main-tab-7');
 if(!project||!topTab||project.dataset.greenWorkshop==='yes')return;
 project.dataset.greenWorkshop='yes';project.classList.add('ud2-green-workshop-panel');
 topTab.classList.add('ud2-green-main-tab');
 const words=topTab.querySelector('.ud2-main-tab-words');
 const badge=words?.querySelector('small'),name=words?.querySelector('strong');
 if(badge)badge.textContent='PROJECTE DE NADAL';
 if(name)name.textContent='Taller';
 const icon=topTab.querySelector('.ud2-main-icon');
 if(icon)icon.textContent='🛠️';
 const header=project.querySelector('.ud2-main-topic-head');
 if(header){
  header.classList.add('ud2-green-head');
  const eyebrow=header.querySelector('.ud2-main-eyebrow');
  if(eyebrow)eyebrow.textContent='PROJECTE DE NADAL';
  const h=header.querySelector('h2');
  if(h)h.textContent='Projecte · Fanalet de Nadal';
  const p=header.querySelector('p');
  if(p)p.textContent='Transforma el fanalet de Halloween en un fanalet de Nadal. Aprofita’n la carcassa, prepara unes parets noves en 2D i fes funcionar les llums i la melodia amb la micro:bit. A cada fase trobaràs les instruccions i què has de presentar a Classroom.';
 }
 // Conservem la informació original del projecte dins de la sessió de muntatge.
 const originals=[...project.children].filter(node=>node!==header);
 originals.forEach(node=>node.remove()); // Eliminem la fitxa antiga, ja que les sessions només mostren una frase i enllaços.
 const wrapper=E('div','ud2-green-inner');
 const deliveries=E('div','fanalet-native');deliveries.id='fanalet-lliuraments'; const style=E('style');style.textContent='.fanalet-native section{background:white;border:1px solid #c8ded1;border-radius:16px;padding:24px;margin:18px 0;color:#18372d}.fanalet-native h2{color:#14553e}.fanalet-native svg{max-width:100%;height:auto}.fanalet-native pre{white-space:pre-wrap;background:#172c25;color:#fff;padding:18px;border-radius:12px}.fanalet-native td,.fanalet-native th{padding:9px;border-bottom:1px solid #ddd}.fanalet-native .rule{background:#fff5e6;border-left:5px solid #bc641d;padding:14px}.fanalet-native label{display:block;margin:8px 0}.fanalet-native button{padding:10px;background:#14553e;color:white;border:0;border-radius:8px}';deliveries.append(style);showProject(deliveries,header);wrapper.append(deliveries);project.append(wrapper);
 const intro=document.querySelector('.ud2-tab-intro');
 if(intro){
  const p=intro.querySelector('p');
  if(p)p.textContent='Tria un apartat de teoria o obre el Taller del fanalet de Nadal.';
 }
}
function setupFirstSession(){
 const panel=document.getElementById('ud2-main-panel-0');
 const session=panel?.querySelector('#ud2-sessio-1');
 const nav=session?.querySelector('.ud2-session-progress');
 if(!session||!nav||session.dataset.greenNavigation==='yes')return;
 const theory=session.querySelector('#ud2-sessio-1-teoria');
 const activity=session.querySelector('#ud2-sessio-1-activitat');
 const oldWorkshop=session.querySelector('#ud2-sessio-1-taller');
 const buttons=[...nav.querySelectorAll('.ud2-session-progress-step')];
 if(!theory||!activity||!oldWorkshop||buttons.length!==3)return;
 session.dataset.greenNavigation='yes';
 // Taller és un apartat independent, accessible des del botó verd de la sessió.
 const panels=[theory,activity];
 buttons.forEach((anchor,i)=>{
  const b=E('button','ud2-session-progress-step'+(i===2?' ud2-session-go-workshop':''));
  b.type='button';b.innerHTML=anchor.innerHTML;
  b.setAttribute('aria-label',i===0?'Obrir la teoria':i===1?'Obrir l’activitat':'Obrir el taller verd amb set sessions');
  if(i<2){b.setAttribute('aria-controls',panels[i].id);}
  anchor.replaceWith(b);
  buttons[i]=b;
 });
 nav.setAttribute('role','tablist');
 nav.setAttribute('aria-label','Teoria, activitat i taller');
 function select(i){
  theory.hidden=i!==0;activity.hidden=i!==1;
  buttons.slice(0,2).forEach((b,j)=>{
   b.setAttribute('role','tab');b.setAttribute('aria-selected',String(i===j));b.tabIndex=i===j?0:-1;
   b.classList.toggle('is-current',i===j);
  });
  const goal=session.querySelector('.ud2-session-goal');
  if(goal)goal.textContent=i===0?'📖 TEORIA · Aprèn els conceptes i les tres dimensions de la sostenibilitat.':'📓 ACTIVITAT · Debateu, decidiu i escriviu una justificació amb les tres dimensions.';
 }
 buttons[0].addEventListener('click',()=>select(0));
 buttons[1].addEventListener('click',()=>select(1));
 buttons[2].addEventListener('click',()=>{
  const main=document.getElementById('ud2-main-tab-7');
  if(main)main.click();
 });
 [0,1].forEach(i=>buttons[i].addEventListener('keydown',ev=>{
  let next=null;
  if(ev.key==='ArrowRight')next=(i+1)%2;
  if(ev.key==='ArrowLeft')next=(i+1)%2;
  if(ev.key==='Home')next=0;
  if(ev.key==='End')next=1;
  if(next!==null){ev.preventDefault();select(next);buttons[next].focus({preventScroll:true});}
 }));
 // L'antiga cronologia de quatre sessions ha estat substituïda per les set del taller.
 oldWorkshop.remove();
 const obsolete=document.querySelector('#ud2-main-panel-0 > .ud2-session-next');
 if(obsolete)obsolete.remove();
 const description=panel.querySelector('.ud2-main-topic-head > p');
 if(description)description.textContent='Teoria i activitat d’aquesta primera sessió. El taller pràctic té un apartat verd independent amb set sessions.';
 select(0);
}
function init(){
 if(new URLSearchParams(location.search).get('ud')!=='2')return;
 setupWorkshop();
 setupFirstSession();
 // Retirem les dues franges informatives superiors a petició de la docent.
 // Es mantenen el menú de pestanyes, la teoria i el taller verd.
 document.querySelector('.ud2-topic-redesign .ud2-tab-intro')?.remove();
 document.querySelector('.ud2-topic-redesign .ud2-easy-toolbar')?.remove();
}
const prev=window.preparaUnitatVisual;
if(typeof prev==='function')window.preparaUnitatVisual=function(){prev();init()};
})();
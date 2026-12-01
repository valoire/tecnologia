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
  lead:'Comenceu redactant un prompt per a la IA autoritzada del centre. Especifiqueu les llums del fanalet, la melodia i el dibuix o l’animació de Nadal que voleu veure a la pantalla de la micro:bit.',
  theory:'MakeCode permet programar la micro:bit amb blocs, esdeveniments, condicions i repeticions. Abans de crear cap bloc cal entendre què ens demana exactament la professora.',
  goal:'Projecte creat i primera versió del programa seguint les consignes explicades a classe.',
  tasks:[
   ['📓','REDACTA EL PROMPT','Fes servir la guia del teu grup per indicar el material, els pins validats i què ha de fer el programa. Demana codi de MakeCode amb comentaris en català.'],
   ['💻','OBRE MAKECODE','Crea un projecte anomenat «UD2 · Microbit Nadal».'],
   ['🧩','REVISA EL CODI','Llegeix el codi que t’ha proposat la IA i comprova que compleix els requisits del teu prompt.'],
   ['▶️','PROVA','Fes una prova al simulador, identifica els errors i desa el projecte.']
  ],links:[['Obrir Gemini (si està habilitat)','https://gemini.google.com/'],['Obrir MakeCode','https://makecode.microbit.org/']]},
 {icon:'✅',short:'micro:bit II',title:'Programació de micro:bit · Part 2',
  lead:'Amb l’ajuda de la IA autoritzada del centre, revisarem i millorarem el codi de la micro:bit i el comprovarem a MakeCode i al dispositiu.',
  theory:'Programar també vol dir provar, detectar errors i tornar a provar. No podem donar per correcte un programa només perquè els blocs estan col·locats.',
  goal:'Programa acabat, verificat i preparat per transferir-lo a la micro:bit.',
  tasks:[
   ['🧩','ACABA','Incorpora les funcions que faltaven segons les consignes de la professora.'],
   ['▶️','SIMULA','Comprova la seqüència de llums, la melodia i el dibuix o l’animació de Nadal a la pantalla.'],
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
 const guide=A(pane,'a','ud2-green-link','📘 Guia del projecte · Fanalet de Nadal'); guide.href='projecte-fanalet-nadal.html'+location.search;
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
function programmingInstructionsForGroup(isGroupE){
 const microshieldBoard="<section><h2>3.1. Coneix la micro:bit i la micro:shield</h2><figure style=\"margin:18px 0\"><img loading=\"lazy\" width=\"1536\" height=\"1024\" src=\"imatges/microshield-ports.svg\" alt=\"Guia visual original de la micro:shield amb els ports i les connexions\" style=\"display:block;width:100%;height:auto;border-radius:10px\"><figcaption>Micro:shield · guia visual dels ports. Nota: el selector 3V/5V correspon al grup de pins blaus; no connectis motors directament als pins de senyal.</figcaption></figure><p><b>micro:bit:</b> és el cervell que executa el programa. <b>micro:shield:</b> és la placa d'expansió que facilita la connexió dels components. Amb l'alimentació desconnectada, insereix la micro:bit al connector de la shield en l'orientació indicada per la professora, sense forçar-la.</p><table><tr><th>Ports</th><th>Ús</th></tr><tr><td>P0, P1, P2</td><td>LEDs: recomanats per començar.</td></tr><tr><td>P3, P4, P6, P7, P8</td><td>Altres sortides; alguns comparteixen funcions amb la pantalla LED de la micro:bit. No hi ha P5 en aquest grup.</td></tr><tr><td>P12, P13, P14, P15, P19, P20</td><td>Connectors blaus amb alimentació V seleccionable de 3 V o 5 V.</td></tr><tr><td>S0–S7</td><td>Servomotors; no són necessaris per al fanalet.</td></tr><tr><td>M1–M4</td><td>Motors DC; no són necessaris.</td></tr></table></section>";
 const prepareCables="<section><h2 id=\"preparar-cables\">3.2. Preparem els cables i connectem un LED</h2>\n<h3>Pela només les puntes que connectaràs</h3>\n<figure style=\"margin:16px 0\">\n  <img src=\"imatges/fanalet-cable-pelat.webp\" width=\"960\" height=\"540\" loading=\"lazy\" alt=\"Cable blau amb la punta pelada. Només es veu coure al tram curt de l’extrem.\" style=\"display:block;width:100%;max-width:620px;height:auto;margin:auto;border-radius:12px\">\n  <figcaption style=\"max-width:620px;margin:8px auto 0\"><strong>Blau: aïllament.</strong> <strong>Color coure: punta pelada.</strong> El coure ha de fer contacte dins del connector.</figcaption>\n</figure>\n<ol>\n  <li><strong>Desconnecta l’alimentació.</strong> Desconnecta l’USB, les piles i qualsevol font externa abans de manipular el muntatge.</li>\n  <li><strong>Pela els extrems que faràs servir.</strong> Amb el pelacables, retira només el tros d’aïllament que entrarà al connector. Si connectes tots dos extrems del cable, pela tots dos extrems. La resta queda coberta.</li>\n  <li><strong>Fixa i aïlla les unions.</strong> Un cop connectat, el coure ha de quedar dins del connector o cobert amb un aïllant. Comprova que no sobresurt cap filament i que les unions veïnes no es toquen.</li>\n</ol>\n<svg viewBox=\"0 0 620 330\" role=\"img\" aria-label=\"Esquema del cable i del LED. Només els extrems del cable tenen coure al descobert. Al LED nou, la pota llarga és l’ànode positiu i la curta és el càtode negatiu.\" style=\"display:block;width:100%;max-width:620px;margin:16px auto 4px;font-family:system-ui,sans-serif\">\n  <rect x=\"1\" y=\"1\" width=\"618\" height=\"328\" rx=\"18\" fill=\"#f3f8fb\" stroke=\"#bdd4e0\"/>\n  <g font-size=\"23\" fill=\"#183c4c\" font-weight=\"700\">\n    <text x=\"30\" y=\"40\">El cable</text>\n    <text x=\"30\" y=\"195\">El LED</text>\n  </g>\n  <path d=\"M32 164H588\" stroke=\"#bdd4e0\"/>\n  <g stroke-linecap=\"round\">\n    <path d=\"M120 77H500\" stroke=\"#a34f23\" stroke-width=\"10\"/>\n    <path d=\"M120 75H500\" stroke=\"#f3b575\" stroke-width=\"3\"/>\n    <path d=\"M165 77H455\" stroke=\"#205b83\" stroke-width=\"21\"/>\n    <path d=\"M165 73H455\" stroke=\"#519cce\" stroke-width=\"4\"/>\n    <path d=\"M140 86V116M310 90V116M480 86V116\" stroke=\"#637d86\" stroke-width=\"2\"/>\n  </g>\n  <g font-size=\"19\" fill=\"#183c4c\" font-weight=\"650\" text-anchor=\"middle\">\n    <text x=\"140\" y=\"139\">Extrem pelat</text>\n    <text x=\"310\" y=\"139\">Aïllament</text>\n    <text x=\"480\" y=\"139\">Extrem pelat</text>\n  </g>\n  <path d=\"M293 239v64M327 239v38\" fill=\"none\" stroke=\"#647c86\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n  <path d=\"M278 238v-10a32 32 0 0 1 64 0v10z\" fill=\"#cdeef7\" stroke=\"#27647e\" stroke-width=\"3\"/>\n  <path d=\"M285 240h50\" stroke=\"#27647e\" stroke-width=\"4\"/>\n  <path d=\"M208 284h61l18 12M333 274l17-17h62\" fill=\"none\" stroke=\"#637d86\" stroke-width=\"2\"/>\n  <g fill=\"#183c4c\" font-size=\"21\" font-weight=\"700\">\n    <text x=\"50\" y=\"273\">Pota llarga (+)</text>\n    <text x=\"50\" y=\"299\" font-size=\"18\" font-weight=\"500\">Ànode</text>\n    <text x=\"420\" y=\"251\">Pota curta (−)</text>\n    <text x=\"420\" y=\"277\" font-size=\"18\" font-weight=\"500\">Càtode</text>\n  </g>\n</svg>\n<h3>Identifica les dues potes del LED</h3>\n<p>En un LED nou, la pota llarga és l’ànode (+) i la curta és el càtode (−). Comença amb un LED i comprova la polaritat amb la professora abans d’alimentar el muntatge.</p></section>";
 const microbitBoard="<section><h2>3.1. Coneix la placa micro:bit</h2>\n<figure style=\"margin:16px 0\">\n  <img src=\"imatges/microbit-vista-frontal.svg\" width=\"620\" height=\"340\" loading=\"lazy\" alt=\"Vista frontal de la micro:bit amb els botons A i B, la pantalla LED i els connectors P0, P1, P2, 3V i GND.\" style=\"display:block;width:100%;max-width:620px;height:auto;margin:auto;border-radius:12px\">\n  <figcaption style=\"margin:8px auto 0;max-width:620px\">Els connectors grans P0, P1 i P2 són pins de senyal. GND és el retorn comú.</figcaption>\n</figure>\n<p>La micro:bit executa el programa de MakeCode i mostra el motiu de Nadal a la seva pantalla LED.</p>\n</section>";
 const microbitWiring="<section id=\"connexio-leds\"><h2>3.3. Connecta els LED a la micro:bit</h2>\n<p>Prepara <strong>un màxim de 4 LED</strong> i fes servir <strong>almenys 3 colors diferents</strong>. Comença amb un LED per pin als connectors grans P0, P1 i P2. Si vols afegir un quart LED, confirma amb la professora quin pin i connector teniu disponibles amb la pantalla i el so en funcionament.</p>\n<p>La pota llarga (+) queda al costat del pin de senyal i la curta (−), al costat de GND. Per al muntatge, utilitza LED o mòduls amb limitació de corrent integrada o el material que t’indiqui la professora.</p>\n</section>";
 const wiringDiagram="<section id=\"connexio-leds\"><h2>3.3. Esquema de connexió dels LED</h2>\n<figure style=\"margin:16px 0\">\n  <a href=\"imatges/microshield-connexio-leds.svg?v=20261130-potes\">\n    <img src=\"imatges/microshield-connexio-leds.svg?v=20261130-potes\" width=\"880\" height=\"745\" loading=\"lazy\" alt=\"Dos muntatges a la Micro:shield. A dalt, la polaritat d’un LED entre P0 i GND. A baix, del contacte V del connector P12 surten dos LED en sèrie: la pota curta del primer s’uneix a la llarga del segon i la curta del segon retorna a GND.\" style=\"display:block;width:100%;max-width:880px;height:auto;margin:auto;border-radius:12px\">\n  </a>\n  <figcaption style=\"margin-top:8px\">Prem l’esquema per ampliar-lo. <strong>Pota llarga (+)</strong> = ànode. <strong>Pota curta (−)</strong> = càtode. L’última pota curta torna a <strong>G · GND</strong>.</figcaption>\n</figure>\n<p>El dibuix mostra la polaritat i l’ordre de les connexions. Per al muntatge, utilitzeu LED o mòduls amb limitació de corrent integrada o el material que us indiqui la professora.</p>\n<h3>P0–P8 · Un LED per pin disponible</h3>\n<p>La pota llarga (+) queda al costat del senyal <strong>S</strong> i la curta (−), al costat de <strong>G · GND</strong>. Programa el pin que has connectat. Si necessites la pantalla LED o el brunzidor, revisa al taller quins pins pots fer servir alhora.</p>\n<h3>P12–P20 · Fins a dos LED en sèrie</h3>\n<p>En una branca en sèrie, la <strong>pota llarga del primer LED</strong> queda al costat de l’alimentació <strong>V</strong>. Uneix la <strong>pota curta del primer</strong> amb la <strong>pota llarga del segon</strong> i porta la <strong>pota curta del segon a G · GND</strong>. Abans d’alimentar la branca, la professora confirmarà quina parella de LED i quina tensió podeu fer servir.</p>\n<p>Als connectors blaus la selecció de 3 V o 5 V afecta l’alimentació <strong>V</strong>. Per encendre i apagar la parella amb MakeCode cal un muntatge de commutació compatible amb el senyal <strong>S</strong>. Si utilitzeu I²C, reserveu P19 i P20.</p>\n<p><a href=\"https://projectes.xtec.cat/digital/wp-content/uploads/usu2317/2024/02/Manual-d_us-micro_shield.pdf\">Manual tècnic de la Micro:shield</a></p>\n</section>";
 const maxLeds=isGroupE?4:6;
 const group=isGroupE?'ExperiMENTA':'Optativa';
 const boardName=isGroupE?'micro:bit':'micro:bit amb micro:shield';
 const pinNotes=isGroupE
  ? 'Comença amb P0, P1 i P2 si estan lliures. Acorda amb la professora el pin del quart LED, si en fas servir quatre.'
  : 'Per a cada branca, indica el pin de control validat per la professora i el nombre i el color dels LED connectats.';
 const codeRequirement=isGroupE
  ? 'Afegeix un comentari en català a cada línia executable.'
  : 'Escriu codi senzill, amb una instrucció per línia. Al final de cada línia de codi, posa // i un comentari breu en català que expliqui què fa.';
 const promptInstructions=`<section id="programacio" class="fanalet-step fanalet-prompt">
  <header class="fanalet-intro">
   <p class="fanalet-group">4t d’ESO · ${group} · Fanalet de Nadal</p>
   <h2>1. Redacta el teu prompt per a la IA</h2>
   <p>Decideix què ha de fer el fanalet i explica-ho a la IA autoritzada pel centre. Completa la plantilla amb les dades del teu muntatge abans d’obrir MakeCode.</p>
  </header>
  <div class="fanalet-specs">
   <div><h3>💡 Llums del fanalet</h3><p>Màxim ${maxLeds} LED externs i almenys 3 colors. Indica el color de cada LED, el pin, l’ordre i el temps d’encesa.</p></div>
   <div><h3>♫ Melodia de Nadal</h3><p>Tria una melodia i indica quan comença, quan acaba i si es repeteix.</p></div>
   <div><h3>✦ Pantalla LED 5 × 5</h3><p>Mostra-hi un dibuix o una animació de Nadal. Indica quin motiu vols, quan apareix i quant dura cada fotograma si l’animes.</p></div>
   <div><h3>⌘ Codi per a MakeCode</h3><p>${isGroupE
    ? 'Demana JavaScript de MakeCode amb un comentari en català a cada línia executable que n’expliqui la funció.'
    : 'Demana a la IA codi senzill en JavaScript de MakeCode, amb una instrucció per línia. Escriu <strong>un comentari en català amb <code>//</code> al final de cada línia de codi</strong>. El comentari ha d’explicar l’acció, el pin o el temps que apareix a la línia.'}</p></div>
  </div>
  <div class="fanalet-prompt-box">
   <label for="fanalet-prompt-text">Plantilla del prompt · substitueix els claudàtors</label>
   <p id="fanalet-pin-note"><strong>Pins del teu grup.</strong> ${pinNotes} Si P0 porta l’àudio, reserva’l per al so.</p>
   <details>
    <summary>Exemple d’una especificació concreta</summary>
    <p>«Quan premi A, mostra un arbre de Nadal. Alterna l’arbre amb l’arbre coronat per una estrella cada 400 ms. Repeteix-ho tres vegades i deixa l’arbre encès al final.»</p>
   </details>
   <textarea id="fanalet-prompt-text" aria-describedby="fanalet-pin-note" rows="11" spellcheck="false">Crea un programa en JavaScript de MakeCode per al meu fanalet amb ${boardName}.
• Connexions: [pin → color i nombre de LED de cada branca]. Faré servir [nombre] LED externs (màxim ${maxLeds}, amb almenys 3 colors).
• Llums: quan [acció que inicia el programa], encén [colors i ordre]. Mantén cada llum encesa [temps] i [indica si es repeteix].
• So: fes sonar [melodia de Nadal] quan [moment o acció]. [Indica si sona una vegada o es repeteix.]
• Pantalla 5 × 5: mostra [dibuix o animació de Nadal] quan [moment o acció]. [Si és animat, descriu els fotogrames i la durada de cadascun.]
• ${codeRequirement} Explica’m com comprovar les llums, el so i la pantalla al simulador. Fes servir només els pins indicats.</textarea>
   <div class="fanalet-actions">
    <button type="button" class="fanalet-primary" data-copy-prompt>Copia el prompt</button>
    <a href="https://gemini.google.com/" target="_blank" rel="noopener noreferrer">Obre Gemini si està habilitat</a>
   </div>
   <p role="status" class="fanalet-status" data-prompt-status></p>
  </div>
 </section>`;
 const displayPreview=`<section class="fanalet-step">
  <h2>2. Tria el motiu de Nadal per a la pantalla</h2>
  <p>El dibuix o l’animació ha de sortir a la pantalla de la micro:bit. Prova aquests exemples i descriu el teu al prompt.</p>
  <div class="fanalet-display-layout">
   <div class="fanalet-display">
    <div class="fanalet-matrix" role="img" aria-label="Estrella a la matriu de 5 per 5 LED"></div>
   </div>
   <div class="fanalet-display-controls">
    <label for="fanalet-motif">Motiu d’exemple</label>
    <select id="fanalet-motif"><option value="star">Estrella</option><option value="tree">Arbre</option><option value="snow">Floc de neu</option></select>
    <button type="button" class="fanalet-primary" data-play-motif>Reprodueix l’animació</button>
    <p data-motif-description></p>
   </div>
  </div>
  <div class="fanalet-tip"><strong>A MakeCode.</strong> Per a un dibuix, encén els punts amb el bloc «mostra LEDs». Per a una animació, alterna dos dibuixos amb una pausa entre ells. 400 ms són 0,4 segons.</div>
 </section>`;
 const programmingSteps=`<section class="fanalet-step">
  <h2>4. Revisa el codi i prova’l a MakeCode</h2>
  <ol>
   <li><strong>Revisa la resposta de la IA.</strong> Compara els pins amb el teu esquema. Confirma que el codi inclou la seqüència de llums, la melodia i el motiu a la pantalla.</li>
   <li><strong>Importa el codi.</strong> Obre <a href="https://makecode.microbit.org/" target="_blank" rel="noopener noreferrer">MakeCode</a>, crea un projecte, obre la pestanya JavaScript i enganxa-hi el codi.</li>
   <li>Revisa els comentaris i els temps. Si una línia no s’entén, demana a la IA que te l’expliqui i modifica el codi si cal.</li>
   <li>Prova la seqüència i la durada de les llums, la melodia i el dibuix o l’animació a la pantalla del simulador.</li>
   ${isGroupE?'':'<li>Modifica un temps o l’ordre de la seqüència i explica què canvia.</li>'}
  </ol>
  <p>Comprova al taller que els pins triats es poden fer servir amb la pantalla i el so actius. Si P0 s’utilitza per a la sortida de so, reserva’l per a aquest ús.</p>
  <div class="fanalet-specs fanalet-debug">
   <div><h3>La pantalla queda en blanc</h3><p>Busca la instrucció que mostra el dibuix. Si encara falla a la placa, comprova els pins compartits amb la pantalla.</p></div>
   <div><h3>La melodia no sona</h3><p>Comprova el so del simulador i el moment en què la melodia s’ha de reproduir. Si la sortida usa P0, revisa que el codi no el faci servir també per a llums.</p></div>
   <div><h3>Un LED extern no s’encén</h3><p>Contrasta el pin del codi amb el pin físic, i revisa la polaritat i el retorn a GND amb l’alimentació desconnectada.</p></div>
  </div>
  ${isGroupE?'':`<details>
   <summary>Exemple de codi d’un LED intermitent</summary>
   <p>En aquest exemple P0 controla un LED. Adapta el pin i els temps al teu muntatge.</p>
   <pre>basic.forever(function () { // Repeteix les instruccions contínuament.
    pins.digitalWritePin(DigitalPin.P0, 1) // Encén el LED del pin P0.
    basic.pause(500) // Espera mig segon.
    pins.digitalWritePin(DigitalPin.P0, 0) // Apaga el LED del pin P0.
    basic.pause(500) // Espera mig segon.
}) // Final del bloc de repetició.</pre>
  </details>`}
 </section>`;
 const submission=`<section class="fanalet-step fanalet-submission">
  <h2>5. Comprova el fanalet i prepara el lliurament</h2>
  <p>Descarrega el fitxer .hex i transfereix-lo a la micro:bit per USB. Comprova el muntatge, el so i la pantalla al taller amb la professora.</p>
  <fieldset class="fanalet-checklist"><legend>Abans de lliurar</legend>
  <label><input type="checkbox"> Màxim de ${maxLeds} LED externs, almenys 3 colors diferents i pins identificats.</label>
  <label><input type="checkbox"> Circuit revisat per la professora.</label>
  <label><input type="checkbox"> Seqüència de llums i melodia de Nadal comprovades.</label>
  <label><input type="checkbox"> Dibuix o animació de Nadal visible a la pantalla LED de la micro:bit.</label>
  <label><input type="checkbox"> ${isGroupE?'Puc explicar el codi i els comentaris en català.':'El codi és senzill, té un comentari <code>//</code> en català a cada línia i el puc explicar línia per línia.'}</label>
  </fieldset>
  <div class="fanalet-tip">
   <h3>Què has de presentar a Classroom · Lliurament 2</h3>
   <ul>
    <li>El fitxer <code>.hex</code> descarregat de MakeCode.</li>
    ${isGroupE?'':'<li>El codi amb comentaris en català.</li>'}
    <li>Un esquema de les connexions amb els pins utilitzats.</li>
    <li>Un vídeo en què es vegin les llums del fanalet i el motiu de Nadal a la pantalla de la micro:bit, i se senti la melodia.</li>
   </ul>
  </div>
  <a href="https://classroom.google.com/">Obrir Classroom</a>
 </section>`;
 const board=isGroupE?microbitBoard:microshieldBoard;
 const wiring=isGroupE?microbitWiring:wiringDiagram;
 const connections=`<section class="fanalet-step fanalet-connections">
  <h2>3. Prepara la placa i connecta els LED externs</h2>
  <p>Segueix les imatges del teu grup i contrasta cada connexió amb els pins del prompt.</p>
  ${board}${prepareCables}${wiring}
 </section>`;
 return promptInstructions+displayPreview+connections+programmingSteps+submission;
}
function setupProgrammingControls(panel){
 const prompt=panel.querySelector('#fanalet-prompt-text');
 if(!prompt)return;
 const promptStatus=panel.querySelector('[data-prompt-status]');
 panel.querySelector('[data-copy-prompt]').addEventListener('click',async()=>{
  try{
   await navigator.clipboard.writeText(prompt.value);
   promptStatus.textContent='Prompt copiat.';
  }catch{
   prompt.focus();
   prompt.select();
   promptStatus.textContent='El text està seleccionat. Copia’l amb Ctrl+C o ⌘C.';
  }
 });

 const motifs={
  star:{
   name:'Estrella',
   description:'Alterna un punt central i una estrella de quatre puntes.',
   frames:[['00100','01110','11111','01110','00100'],['00000','00000','00100','00000','00000']]
  },
  tree:{
   name:'Arbre de Nadal',
   description:'Afegeix i treu l’estrella de la punta de l’arbre.',
   frames:[['00100','00100','01110','11111','00100'],['00000','00100','01110','11111','00100']]
  },
  snow:{
   name:'Floc de neu',
   description:'Alterna el centre encès i el floc de neu complet.',
   frames:[['10101','01110','11011','01110','10101'],['00000','00100','01110','00100','00000']]
  }
 };
 const select=panel.querySelector('#fanalet-motif');
 const matrix=panel.querySelector('.fanalet-matrix');
 const description=panel.querySelector('[data-motif-description]');
 const play=panel.querySelector('[data-play-motif]');
 const pixels=Array.from({length:25},()=>document.createElement('span'));
 matrix.replaceChildren(...pixels);
 let timer;
 function renderFrame(index){
  const {name,frames}=motifs[select.value];
  const frame=frames[index].join('');
  pixels.forEach((pixel,position)=>pixel.classList.toggle('is-lit',frame[position]==='1'));
  matrix.setAttribute('aria-label',name+' a la matriu de 5 per 5 LED. Fotograma '+(index+1)+' de 2.');
 }
 function showMotif(){
  clearInterval(timer);
  play.disabled=false;
  description.textContent=motifs[select.value].description+' Cada fotograma dura 400 ms.';
  renderFrame(0);
 }
 select.addEventListener('change',showMotif);
 play.addEventListener('click',()=>{
  let frame=0;
  renderFrame(frame);
  play.disabled=true;
  timer=setInterval(()=>{
   frame++;
   renderFrame(frame%2);
   if(frame===6){
    clearInterval(timer);
    play.disabled=false;
   }
  },400);
 });
 showMotif();
}
function showProject(deliveries, header){
 const isGroupE=new URLSearchParams(location.search).get('grup')==='e';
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
   image:isGroupE?'imatges/microbit-vista-frontal.svg':'imatges/microshield-ports.svg',
   description:'Comença amb un prompt per a la IA i programa les llums del fanalet, una melodia i un dibuix o una animació de Nadal a la pantalla de la micro:bit.',
   submission:isGroupE?'Lliura el fitxer .hex, l’esquema de connexions i un vídeo de la prova.':'Lliura el fitxer .hex, el codi comentat, l’esquema de connexions i un vídeo de la prova.',
   instructions:programmingInstructionsForGroup(isGroupE)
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
  setupProgrammingControls(panel);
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
const guideProgramming=document.getElementById('fanalet-guia-programacio');
if(guideProgramming){
 const isGroupE=new URLSearchParams(location.search).get('grup')==='e';
 guideProgramming.innerHTML=programmingInstructionsForGroup(isGroupE);
 setupProgrammingControls(guideProgramming);
 const targetId=location.hash.slice(1);
 if(targetId)requestAnimationFrame(()=>document.getElementById(targetId)?.scrollIntoView());
}
const prev=window.preparaUnitatVisual;
if(typeof prev==='function')window.preparaUnitatVisual=function(){prev();init()};
})();

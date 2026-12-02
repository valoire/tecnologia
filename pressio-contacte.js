const abdomen = `
 <path d="M29 135v-9c20-17 43-25 81-25s61 8 81 25v9Z" fill="#e9b18f" stroke="#845846" stroke-width="2"/>
 <path d="M106 122q4 4 8 0" fill="none" stroke="#845846" stroke-width="2" stroke-linecap="round"/>
`;

const comparison = document.createElement('template');
comparison.innerHTML = `
<style>
 :host { display:block; margin:18px 0; padding:clamp(12px,3vw,20px); border:1px solid #b9d7e7; border-radius:14px; background:#f0f8fc; color:#25485f }
 h4 { margin:0 0 8px; color:#174f74; font-size:1.13rem }
 p { margin:8px 0; line-height:1.5 }
 .cases { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; margin:14px 0 }
 figure { margin:0; padding:12px; border:1px solid #c5dbe7; border-radius:12px; background:#fff; text-align:center }
 svg { display:block; width:100%; max-width:230px; height:auto; margin:0 auto 6px }
 figcaption span { display:block; font-size:.94rem }
 .force { stroke:#215d83; stroke-width:2.5; fill:none; stroke-linecap:round; stroke-linejoin:round }
 .contact { stroke-width:7; stroke-linecap:round }
 button { padding:9px 14px; border:0; border-radius:8px; background:#215d83; color:#fff; font:inherit; font-weight:700; cursor:pointer }
 button:focus-visible { outline:3px solid #a95026; outline-offset:3px }
 button:disabled { opacity:.7; cursor:wait }
 .note { font-size:.88rem }
 @media (max-width:520px) { .cases { grid-template-columns:1fr } }
</style>
<h4>Palma i punta del dit sobre la mateixa panxa</h4>
<p>En aquesta simulació, la palma i la punta del dit fan la mateixa força (<strong>20 N</strong>) sobre la mateixa panxa. Fixa’t en la zona de contacte marcada en taronja.</p>
<div class="cases">
 <figure>
  <svg viewBox="0 0 220 144" aria-hidden="true">
   ${abdomen}
   <path class="contact" d="M86 102h48" stroke="#c05034"/>
   <g class="actor">
    <path d="M37 68h34l13-14c5-5 11 1 7 6l-7 11 58 2c8 0 9 10 1 12l-13 2 17 2c6 1 5 9-1 10H92c-9 0-17-4-23-8H37Z" fill="#f3c6a9" stroke="#845846" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M110 87h20m-23 5h24" stroke="#b37b5e" stroke-width="1.5" stroke-linecap="round"/>
    <path class="force" d="M163 44v43m-6-6 6 6 6-6"/>
   </g>
  </svg>
  <figcaption><strong>Palma de la mà</strong><span>40 cm² · <strong>5 kPa</strong></span></figcaption>
 </figure>
 <figure>
  <svg viewBox="0 0 220 144" aria-hidden="true">
   ${abdomen}
   <path class="contact" d="M106 102h9" stroke="#c05034"/>
   <g class="actor">
    <path d="M43 32h34l11-6 18 2 15 13 3 19-4 9-4-13-1 36c0 11-11 11-11 0l-2-29-12-5-3 8-11-8H43Z" fill="#f3c6a9" stroke="#845846" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M106 90q4-3 8 0" fill="none" stroke="#b37b5e" stroke-width="1.5" stroke-linecap="round"/>
    <path class="force" d="M163 44v43m-6-6 6 6 6-6"/>
   </g>
  </svg>
  <figcaption><strong>Punta del dit índex</strong><span>2 cm² · <strong>100 kPa</strong></span></figcaption>
 </figure>
</div>
<button type="button">Reprodueix la comparació</button>
<p><strong>Amb la mateixa força, la punta del dit fa 20 vegades més pressió en aquest exemple.</strong> Com que la força es concentra en una zona més petita de la panxa, pot fer més mal en aquell punt.</p>
<p>Al pistó fem servir la mateixa relació. Si coneixem la diferència de pressió i l’àrea, les multipliquem per trobar la força.</p>
<p class="note">Les àrees i la força són valors d’exemple. Els kPa mesuren pressió. El dolor també depèn de la sensibilitat de la zona.</p>
`;

class PressureContactDemo extends HTMLElement {
 constructor() {
  super();
  const view = this.attachShadow({mode:'open'});
  view.append(comparison.content.cloneNode(true));
  const play = view.querySelector('button');
  play.addEventListener('click', async () => {
   const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
   play.disabled = true;
   try {
    for (const figure of view.querySelectorAll('figure')) {
     const actor = figure.querySelector('.actor');
     const contact = figure.querySelector('.contact');
     const frames = reduceMotion
      ? [{opacity:0.35},{opacity:1}]
      : [{transform:'translateY(-13px)'},{transform:'translateY(0)',offset:0.65},{transform:'translateY(0)'}];
     const duration = reduceMotion ? 300 : 850;
     const motion = actor.animate(frames,{duration,easing:'ease-out'});
     contact.animate([{opacity:0.25},{opacity:0.25,offset:0.5},{opacity:1}],{duration});
     await motion.finished;
    }
   } finally {
    play.disabled = false;
   }
  });
 }
}

customElements.define('pressure-contact-demo', PressureContactDemo);

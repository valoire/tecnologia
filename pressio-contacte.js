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
<h4>La mateixa força sobre dues superfícies</h4>
<p>La palma i la panxa pressionen un coixí amb <strong>20 N</strong> en tots dos casos. Compara l’àrea de contacte i la pressió mitjana.</p>
<div class="cases">
 <figure>
  <svg viewBox="0 0 220 124" aria-hidden="true">
   <rect x="22" y="103" width="176" height="14" rx="6" fill="#dbeaf3" stroke="#7195ae"/>
   <path class="contact" d="M86 102h48" stroke="#c05034"/>
   <g class="actor">
    <path d="M37 68h34l13-14c5-5 11 1 7 6l-7 11 58 2c8 0 9 10 1 12l-13 2 17 2c6 1 5 9-1 10H92c-9 0-17-4-23-8H37Z" fill="#f3c6a9" stroke="#845846" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M110 87h20m-23 5h24" stroke="#b37b5e" stroke-width="1.5" stroke-linecap="round"/>
    <path class="force" d="M161 44v43m-6-6 6 6 6-6"/>
   </g>
  </svg>
  <figcaption><strong>Palma de la mà</strong><span>40 cm² · <strong>5 kPa</strong></span></figcaption>
 </figure>
 <figure>
  <svg viewBox="0 0 220 124" aria-hidden="true">
   <rect x="22" y="103" width="176" height="14" rx="6" fill="#dbeaf3" stroke="#7195ae"/>
   <path class="contact" d="M50 102h120" stroke="#34809f"/>
   <g class="actor">
    <path d="M43 40c22-13 34-21 56-23 27-2 49 6 76 22l1 28c-6 11-17 20-30 26-19 9-51 9-70 1-17-7-27-16-33-30Z" fill="#f3c6a9" stroke="#845846" stroke-width="2"/>
    <path d="M43 40c22-13 34-21 56-23 27-2 49 6 76 22l1 14c-19-11-46-17-68-15-23 1-43 9-65 17Z" fill="#72abc8" stroke="#426984" stroke-width="2"/>
    <path d="M108 87q3 4 7 0" fill="none" stroke="#845846" stroke-width="2" stroke-linecap="round"/>
    <path class="force" d="M191 44v43m-6-6 6 6 6-6"/>
   </g>
  </svg>
  <figcaption><strong>Panxa</strong><span>100 cm² · <strong>2 kPa</strong></span></figcaption>
 </figure>
</div>
<button type="button">Reprodueix la comparació</button>
<p><strong>Amb la mateixa força, la pressió augmenta quan l’àrea disminueix.</strong> Al pistó coneixem la diferència de pressió i l’àrea, i les multipliquem per trobar la força.</p>
<p class="note">Les àrees i la força són valors d’exemple. La pressió mitjana no mesura el dolor.</p>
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

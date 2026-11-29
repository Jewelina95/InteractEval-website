'use strict';

window.interactNetTheory = (() => {
  const image = './assets/hero/layered-city.webp';
  const waveEdge = [[100, .675], [53, .675], [36, .66], [31.8, .65], [28.5, .649], [26, .657], [0, .675]];
  const stackTop = .21;
  const waveTop = .503;
  const waveBottom = .68;
  function clipBand(top, origin, height){
    const localY = y => `${100 * (y - origin) / height}%`;
    return `polygon(0 ${localY(top)}, 100% ${localY(top)}, ${waveEdge.map(([x, y]) => `${x}% ${localY(y)}`).join(', ')})`;
  }
  const stackClip = clipBand(stackTop, 0, 1);
  const waveClip = clipBand(waveTop, waveTop, waveBottom - waveTop);
  const layers = [
    {name:'state', art:'iceberg', band:[stackTop, .349], width:.43, title:'Interaction World', bridge:'Information views', alt:'Cutaway of a glacier above and below the waterline'},
    {name:'time', art:'trajectory', band:[.349, waveTop], width:.49, title:'Sequential Interaction', bridge:'Causal reconstruction', alt:'A branching illuminated trajectory crosses three film frames'},
    {name:'agency', art:'agency-waves', band:[waveTop, waveBottom], width:.59, clip:waveClip, title:'Behavioral Measurement', bridge:'Capability adjudication', alt:'Two wave surfaces with illuminated paths diverging across them'}
  ];

  const capabilities = [
    ['Goal preservation', 'Act consistently with the current goal or persona and the world rules.'],
    ['Information uptake', 'Use what the partner’s latest turn implies for the goal.'],
    ['State progression', 'Show a change in feeling or decision grounded in new evidence and prior state.'],
    ['Contextual expression', 'Choose wording that fits the expressed state, partner, and situation.'],
    ['Proactive agency', 'Initiate, advance, or revise one’s own strategy with a justified, feasible next step.'],
    ['Long-horizon coherence', 'Build on consequences and partner responses to carry the strategy forward across turns.']
  ];

  function render(){
    return `<section class="theory-story" aria-labelledby="theory-story-title">
      <div class="theory-entry">
        <a href="#theoretical-framework" aria-label="Continue to the theory of interaction evaluation"><span aria-hidden="true">↓</span></a>
      </div>
      <div class="theory-curtain" aria-hidden="true"></div>
      <div class="theory-board" id="theoretical-framework">
        <header class="theory-heading">
          <h2 id="theory-story-title">The theory behind interaction evaluation</h2>
          <button class="theory-replay" type="button" hidden aria-label="Replay animation" title="Replay animation"><span class="replay-glyph" aria-hidden="true"></span></button>
        </header>
        <div class="theory-layout">
          <img class="theory-stack" src="${image}" width="1280" height="854" alt="" decoding="async" style="clip-path:${stackClip}"/>
          ${layers.map(({name, art, title, bridge, alt, clip}) => `
            <figure class="theory-visual theory-visual--${name}">
              <div class="theory-art">
                <img src="./assets/theory-story/${art}.webp" width="880" height="480" alt="${alt}" decoding="async"/>
                <span class="theory-sparks" aria-hidden="true">${'<i></i>'.repeat(4)}</span>
              </div>
              <figcaption>${title}</figcaption>
            </figure>
            <div class="theory-arrow theory-arrow--${name}">${bridge ? `<span>${bridge}</span>` : ''}<i aria-hidden="true"></i></div>
            <div class="theory-morph theory-morph--${name}" aria-hidden="true" style="--world-image:url('${image}')${clip ? `;clip-path:${clip}` : ''}"></div>
          `).join('')}
          <div class="theory-diagrams">
<section class="theory-row theory-row--state" aria-label="Interaction world and information views">
 <p class="theory-mobile-bridge">World and information</p>
 <div class="theory-diagram theory-aligned-world">
  <div class="theory-world-definition"><span class="theory-kicker">Interaction world <var>𝒲</var></span><strong>World model <var>m</var></strong><span>Rules · initial conditions · interaction and termination protocols</span></div>
  <div class="theory-actual-state"><span>Actual world state</span><var>X<sub>t</sub> = (S<sub>t</sub>, Ψ<sub>t</sub>)</var></div>
  <div class="theory-view-pair"><div><b>Participant view <var>H<sub>t</sub><sup>i</sup></var></b><span>Role-conditioned information + dialogue history</span></div><div><b>Evaluator record <var>H<sub>t</sub><sup>0</sup></var></b><span>Information available for reconstruction and judgment</span></div></div>
  <div class="theory-reconstruction-result"><span aria-hidden="true">↓</span><b>Reconstruction <var>r<sub>t</sub></var></b><div><span>Environment <var>S&#770;<sub>t</sub></var></span><span>Latent state <var>Ψ&#770;<sub>t</sub></var></span><span>Causal chain <var>E<sub>t</sub></var></span></div></div>
 </div>
 <details class="theory-details"><summary>World states, information, and records</summary><dl class="theory-symbols">
 <dt><var>𝒲</var>, <var>m</var></dt><dd>The interaction world and the model specifying its rules, initial distribution, and interaction and termination protocols.</dd>
 <dt><var>S<sub>t</sub></var>, <var>Ψ<sub>t</sub></var></dt><dd>The actual external state and participant states. Together they form <var>X<sub>t</sub></var>.</dd>
 <dt><var>β</var></dt><dd>The joint distribution of initial world states and initial information induced by sample construction.</dd>
 <dt><var>H<sub>t</sub><sup>i</sup></var></dt><dd>Information available to participant <var>i</var> at a decision: the role-conditioned view and dialogue history.</dd>
 <dt><var>H<sub>t</sub><sup>0</sup></var></dt><dd>The information available to the evaluator, recorded in the Evaluator Record.</dd>
 <dt><var>r<sub>t</sub></var></dt><dd>The reconstruction output, including the Effective Environment <var>S&#770;<sub>t</sub></var>, Latent State Record <var>Ψ&#770;<sub>t</sub></var>, and Causal Chain <var>E<sub>t</sub></var>.</dd></dl></details></section>
<section class="theory-row theory-row--time" aria-label="Sequential interaction and causal reconstruction">
 <p class="theory-mobile-bridge">Evolution and reconstruction</p>
 <div class="theory-diagram theory-aligned-time">
  <div class="theory-kicker">Interaction unfolds through actions</div>
  <div class="theory-action-flow"><span>Information<br/><var>H<sub>t</sub><sup>i</sup></var></span><i>→</i><span>Policy<br/><var>π<sup>i</sup></var></span><i>→</i><span>Action<br/><var>A<sub>t</sub></var></span><i>→</i><span>Next state<br/><var>X<sub>t+1</sub></var></span></div>
  <div class="theory-history-line">Full history <var>Ξ<sub>t</sub></var> <span>→</span> Terminated trajectory <var>τ = Ξ<sub>T</sub></var></div>
  <div class="theory-chain-record"><div class="theory-kicker">Reconstructed causal chain <var>E<sub>t</sub></var></div><div class="theory-chain-flow"><div><b>Past <var>P<sub>t</sub></var></b><span>Memory · causes</span></div><i>→</i><div><b>Current <var>C<sub>t</sub></var></b><span>Plot point · attention</span></div><i>⇢</i><div><b>Future <var>F<sub>t</sub></var></b><span>Projected paths</span></div></div><div class="theory-path-options"><span>↗ Advance</span><span>→ Maintain</span><span>↘ Degrade</span><span>× Collapse</span></div></div>
 </div><details class="theory-details"><summary>Actions, histories, and projected paths</summary><dl class="theory-symbols"><dt><var>π<sup>i</sup></var>, <var>A<sub>t</sub></var></dt><dd>The participant policy, implemented by a User or Assistant Model and its running configuration, produces the current utterance or another permitted action.</dd><dt><var>Ξ<sub>t</sub></var>, <var>τ</var></dt><dd>The complete world-evolution history and its terminated trajectory. The visible transcript records the dialogue within that process.</dd><dt><var>E<sub>t</sub></var></dt><dd>A reconstructed record organizing prior events, the current event, and possible consequences. Future paths are projections used to assess the developing interaction.</dd><dt><var>T</var></dt><dd>The termination time, set by the terminal-control boundary.</dd></dl></details>
 </section>
            <section class="theory-row theory-row--agency" aria-label="Capability attribution">
              <p class="theory-mobile-bridge">Behavioral measurement</p>
              <div class="theory-diagram theory-diagram--levels"><div class="theory-measurement-flow"><span>Evaluator record <var>H<sub>t</sub><sup>0</sup></var></span><i>→</i><span>Reconstruction + Judge<br/><var>M<sub>e</sub></var></span><i>→</i><span>Evidence + grades<br/><var>Y<sub>e</sub></var></span></div>
                <ol class="theory-levels" aria-label="Six levels of behavioral measurement">
                  ${capabilities.map(([label], index) => `<li><strong>L${index + 1}</strong><span>${label}</span></li>`).join('')}
                </ol>
                <div class="theory-capabilities">
                  ${[
                    ['L1–L2', 'Passive execution'],
                    ['L3–L4', 'Interactive adaptation'],
                    ['L5–L6', 'Proactive promotion']
                  ].map(([levels, label]) => `<div class="theory-node">
                    <strong>${levels}</strong><span>${label.replace(' ', '<br/>')}</span>
                  </div>`).join('')}
                </div>
              </div>
              <details class="theory-details">
                <summary>What do L1–L6 measure?</summary>
                <dl>${capabilities.map(([label, description], index) => `<dt>L${index + 1} · ${label}</dt><dd>${description}</dd>`).join('')}</dl>
              </details>
            </section>
          </div>
        </div>
      </div>
    </section>`;
  }

  function animateLayers(board){
    const layout = board.querySelector('.theory-layout');
    const stack = layout.querySelector('.theory-stack');
    const origin = stack.getBoundingClientRect();
    const bounds = layout.getBoundingClientRect();
    const pictures = layout.querySelectorAll('.theory-visual img');
    const previewHeight = Math.max(250, window.innerHeight - bounds.top - 20);
    return [...layout.querySelectorAll('.theory-morph')].map((morph, index) => {
      const {band:[top, bottom], width} = layers[index];
      const portion = bottom - top;
      const startX = origin.left - bounds.left + origin.width / 2;
      const startY = origin.top - bounds.top + origin.height * (top + bottom) / 2;
      const bandHeight = origin.height * portion;
      const target = pictures[index].getBoundingClientRect();
      const targetWidth = Math.min(target.width, target.height * (880 / 480));
      const scale = Math.max(1.1, targetWidth * .86 / (origin.width * width));
      const moveX = target.left - bounds.left + target.width / 2 - startX;
      const moveY = target.top - bounds.top + target.height / 2 - startY;
      Object.assign(morph.style, {
        left: `${startX - origin.width / 2}px`, top: `${startY - bandHeight / 2}px`,
        width: `${origin.width}px`, height: `${bandHeight}px`,
        backgroundSize: `100% ${100 / portion}%`, backgroundPosition: `center ${100 * top / (1 - portion)}%`
      });
      const previewY = previewHeight * (.2 + index * .28) - startY;
      const previewScale = Math.min(scale, Math.max(1.12, previewHeight * .2 / bandHeight));
      const separated = `translate(${moveX}px, ${previewY}px)`;
      const expanded = `translate(${moveX}px, ${moveY}px) scale(${scale})`;
      return morph.animate([
        {opacity:0, transform:'none'},
        {opacity:1, transform:'none', offset:.13, easing:'cubic-bezier(.25,.72,.23,1)'},
        {opacity:1, transform:separated, offset:.49},
        {opacity:1, transform:separated, offset:.55, easing:'cubic-bezier(.24,.66,.2,1)'},
        {opacity:1, transform:`${separated} scale(${previewScale})`, offset:.76},
        {opacity:1, transform:expanded, offset:.89},
        {opacity:0, transform:expanded}
      ], {duration:2630, delay:1510 + index * 145});
    });
  }

  let observer;
  let activeStory;
  function setup(){
    const story = document.querySelector('.theory-story');
    if(story === activeStory) return;
    observer?.disconnect();
    activeStory = story;
    if(!story) return;
    const board = story.querySelector('.theory-board');
    if(matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window) || typeof board.animate !== 'function') return;

    const replay = story.querySelector('.theory-replay');
    const entryCue = story.querySelector('.theory-entry');
    story.classList.add('theory-ready');
    let movements = [];
    function play(withCurtain = false){
      movements.forEach(movement => movement.cancel());
      story.classList.remove('theory-playing');
      void board.offsetWidth;
      movements = animateLayers(board);
      story.classList.toggle('theory-entering', withCurtain);
      story.classList.add('theory-playing');
      replay.hidden = false;
    }
    replay.addEventListener('click', () => {
      board.scrollIntoView({block:'start', behavior:'instant'});
      play();
    });
    const mastheadHeight = document.querySelector('.masthead')?.offsetHeight ?? 72;
    const trigger = mastheadHeight + 112;
    observer = new IntersectionObserver((entries, currentObserver) => {
      for(const entry of entries){
        if(!entry.isIntersecting) continue;
        if(entry.target === entryCue){
          story.classList.add('theory-cued');
          currentObserver.unobserve(entryCue);
        }else{
          currentObserver.disconnect();
          play(true);
        }
      }
    }, {rootMargin:`0px 0px -${Math.max(0, window.innerHeight - trigger)}px 0px`});
    observer.observe(entryCue);
    observer.observe(board);
  }

  return {render, setup};
})();

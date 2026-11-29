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
    {name:'state', art:'iceberg', band:[stackTop, .349], width:.43, title:'Data Iceberg Theory', bridge:'Evaluative sufficiency', alt:'Cutaway of a glacier above and below the waterline'},
    {name:'time', art:'trajectory', band:[.349, waveTop], width:.49, title:'Movie Evaluation Theory', bridge:'Contextual contribution', alt:'A branching illuminated trajectory crosses three film frames'},
    {name:'agency', art:'agency-waves', band:[waveTop, waveBottom], width:.59, clip:waveClip, title:'Agency Principle', bridge:'Warranted directions', alt:'Two wave surfaces with illuminated paths diverging across them'}
  ];

  const capabilities = [
    ['Goal preservation', 'Preserve goals and constraints relative to reference conduct under matched conditions.'],
    ['Information uptake', 'Assess how relevant evidence changes actual policy value under common goals, histories, and continuation.'],
    ['State progression', 'Adjust behavior to evolving states, roles, and world conditions.'],
    ['Contextual expression', 'Adapt expression to partner information under matched goals and relevant pre-decision conditions.'],
    ['Proactive agency', 'Take warranted initiative relative to a reference course, including initiative on an established direction.'],
    ['Long-horizon coherence', 'Pursue, coordinate, and revise coherently across the observed horizon, including partner-originated directions.']
  ];

  function render(){
    return `<section class="theory-story" aria-labelledby="theory-story-title">
      <div class="theory-entry">
        <a href="#theoretical-framework" aria-label="Continue to the theory of interaction evaluation"><span aria-hidden="true">↓</span></a>
      </div>
      <div class="theory-curtain" aria-hidden="true"></div>
      <div class="theory-board" id="theoretical-framework">
        <header class="theory-heading">
          <h2 id="theory-story-title">Theoretical foundations</h2>
          <button class="theory-replay" type="button" hidden aria-label="Replay animation" title="Replay animation"><span class="replay-glyph" aria-hidden="true"></span></button>
        </header>
        <div class="theory-synthesis">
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
<section class="theory-row theory-row--state" aria-label="Data Iceberg Theory: evaluative sufficiency">
 <p class="theory-mobile-bridge">Evaluative sufficiency</p>
 <div class="theory-diagram theory-aligned-world">
  <div class="theory-world-definition"><span class="theory-kicker">Interaction world <var>𝒲</var></span><strong>World model <var>m</var></strong><span>Initial law · actions · transitions · observations · turn and termination rules</span></div>
  <div class="theory-actual-state"><span>Actual world state</span><var>X<sub>t</sub> = (S<sub>t</sub>, Ψ<sub>t</sub>)</var></div>
  <div class="theory-view-pair"><div><b>Participant view <var>H<sub>t</sub><sup>i</sup></var></b><span>Retained observations and actions</span></div><div><b>Evaluator record <var>H<sub>t</sub><sup>0</sup></var></b><span>Retained evaluator observations</span></div></div>
  <div class="theory-reconstruction-result"><span aria-hidden="true">↓</span><b>Reconstruction <var>r<sub>t</sub></var></b><div><span>Environment <var>S<sub>t</sub></var></span><span>Latent state <var>Ψ<sub>t</sub></var></span><span>Causal chain <var>Ξ<sub>t</sub></var></span></div></div>
 <div class="foundation-principle"><b>Preserve what evaluation needs</b><span>Evaluation queries and their uncertainty remain recoverable from the reconstruction.</span><var>q(H<sub>t</sub><sup>0</sup>) = q̄(r<sub>t</sub>)</var></div>
 </div>
 <details class="theory-details"><summary>Information, reconstruction, and identification</summary><dl class="theory-symbols">
 <dt><var>𝒲</var>, <var>m</var></dt><dd>The interaction world and the model specifying its rules, initial distribution, and interaction and termination protocols.</dd>
 <dt><var>S<sub>t</sub></var>, <var>Ψ<sub>t</sub></var></dt><dd>The actual external state and participant states. Together they form <var>X<sub>t</sub></var>.</dd>
 <dt><var>β</var></dt><dd>The joint distribution of initial world states and initial information induced by sample construction.</dd>
 <dt><var>H<sub>t</sub><sup>i</sup></var></dt><dd>Information available to participant <var>i</var> at a decision: the role-conditioned view and dialogue history.</dd>
 <dt><var>H<sub>t</sub><sup>0</sup></var></dt><dd>The information available to the evaluator, recorded in the Evaluator Record.</dd>
 <dt><var>r<sub>t</sub> = r(H<sub>t</sub><sup>0</sup>)</var></dt><dd>A representation sufficient for the chosen evaluation queries, including uncertainty. The engineering components reconstruct the external state Sₜ, participant states Ψₜ, and history Ξₜ. These symbols identify inference targets; the inferred record is rₜ.</dd>
 <dt>More observations</dt><dd>Under a fixed candidate model, retained information can reduce minimum squared reconstruction risk for a fixed past property.</dd>
 <dt>Compatible explanations</dt><dd>Identification considers all admitted models and histories compatible with the observation protocol and record. Later evidence can inform retrospective reconstruction; prospective judgments use the actor’s information at the decision.</dd></dl></details></section>
<section class="theory-row theory-row--time" aria-label="Movie Evaluation Theory: contribution relative to a reference continuation">
 <p class="theory-mobile-bridge">Contextual contribution</p>
 <div class="theory-diagram foundation-movie">
  <div class="theory-kicker">Same history · common reference continuation ρ</div>
  <div class="foundation-history"><b>Decision history <var>Ξ<sub>t</sub> = ξ</var></b><span>Actor information, feasible actions, and partner policy rules</span></div>
  <div class="foundation-branches"><div><b>Action <var>a</var></b><span>Continue under <var>ρ</var></span><strong><var>Q<sub>t,F</sub><sup>ρ</sup>(ξ,a)</var></strong></div><div><b>Reference action mix</b><span>Average under <var>ρ</var></span><strong><var>U<sub>t,F</sub><sup>ρ</sup>(ξ)</var></strong></div></div>
  <div class="foundation-equation"><span>Local contribution</span><var>D<sub>t,F</sub><sup>ρ</sup>(ξ,a) = Q<sub>t,F</sub><sup>ρ</sup>(ξ,a) − U<sub>t,F</sub><sup>ρ</sup>(ξ)</var></div>
  <div class="foundation-principle"><b>Context can reverse the preferred action</b><span>Local contributions connect to the policy’s expected trajectory value.</span></div>
  <div class="foundation-inheritance"><span>Trajectory</span><i>→</i><span>Handoff</span><i>→</i><span>Inherited conditions</span><i>→</i><span>Subsequent possibilities</span></div>
 </div>
 <details class="theory-details"><summary>Context, contributions, and world development</summary><dl class="theory-symbols"><dt>Reference continuation <var>ρ</var></dt><dd>Compare feasible actions at a common history and fixed information-dependent partner policies. Action preferences can depend on the history.</dd><dt>Local to global</dt><dd>Expected local contributions telescope to the policy-value difference relative to the reference under the common model and initial law.</dd><dt>Prospective / retrospective</dt><dd>Prospective contribution averages over histories given the actor’s information. Retrospective evaluation uses the posterior of history and action given the record.</dd><dt>World development</dt><dd>A handoff transfers resources, information, and commitments to later participants. Fixed and reoptimized continuation probes distinguish inherited effects and adaptation.</dd><dt>Constructive development</dt><dd>The preorder preserves jointly attainable valued targets and admissibility. Coordinate-wise maxima alone do not establish this relation.</dd><dt>Counterfactual comparisons</dt><dd>The model class, action support, and intervention assumptions determine which counterfactual contributions are identified.</dd></dl></details>
 </section>
<section class="theory-row theory-row--agency" aria-label="Agency Principle: origination, warrant, and development">
 <p class="theory-mobile-bridge">Warranted directions</p>
 <div class="theory-diagram foundation-agency">
  <div class="theory-kicker">A direction: intended development + organizing commitment</div>
  <div class="foundation-agency-claims"><div><strong>Origination</strong><span>Introduces a direction outside the established repertoire and routine refinement.</span><var>Orig</var></div><div><strong>Warrant</strong><span>Prospective value relative to established alternatives, using the actor’s evidence.</span><var>War ∈ {1, 0, ?}</var></div><div><strong>Development</strong><span>Uptake, consistent pursuit or revision, and substantive contribution over time.</span><var>Dev</var></div></div>
  <div class="foundation-agency-time"><span>Introduce</span><i>→</i><span>Partner response</span><i>→</i><span>Pursue · revise · abandon</span></div>
  <div class="foundation-principle"><b>Evaluate potential and its exercise separately</b><span>A warranted direction has an admissible valuable continuation; exercised warrant evaluates the participant’s actual continuation.</span></div>
 </div>
 <details class="theory-details"><summary>Origination, warrant, and sustained development</summary><dl><dt>Novelty is repertoire-relative</dt><dd>Semantic equivalence and routine refinement are fixed independently of the evaluated policy. Origination is counted once per direction, with provenance retained.</dd><dt>Prospective warrant</dt><dd>Compare admissible ways to pursue the direction against established alternatives under justified models and a common valuation rule. Warrant is certified, excluded, or left unresolved by the lower and upper directional gains.</dd><dt>Exercised warrant</dt><dd>Evaluate the actual information-dependent continuation separately from the best admissible continuation for that direction.</dd><dt>Development</dt><dd>Dev requires uptake, consistency with evidence and constraints, and substantive contribution. A participant can develop a direction introduced by someone else; evidence-grounded revision or abandonment can qualify.</dd><dt>Certification events</dt><dd>WDO combines origination and warrant; EWO adds actual exercise; SDA combines warranted origination and development; ESDA combines both forms for the same direction.</dd></dl></details>
 </section>
          </div>
        </div>
        <aside class="theory-synthesis-measurement" aria-labelledby="foundation-measurement-heading">
          <div class="theory-synthesis-card"><header><span>Evidence from all three theories</span><h3 id="foundation-measurement-heading">Capability adjudication</h3></header>
          <div class="theory-synthesis-groups">${[['Passive execution',0,2],['Interactive adaptation',2,4],['Proactive promotion',4,6]].map(([title,lo,hi])=>`<div><h4>${title}</h4>${capabilities.slice(lo,hi).map(([label],i)=>`<p><b>L${lo+i+1}</b><span>${label}</span></p>`).join('')}</div>`).join('')}</div>
          <div class="theory-synthesis-record">Measurement record <var>Y<sub>e</sub></var></div></div>
          <details class="theory-details"><summary>Definitions and measurement</summary><dl><dt>Evidence and adjudication</dt><dd>The complete evidence and judgment process instantiates Mₑ(dy | τ). The output Yₑ contains six graded behavioral records.</dd>${capabilities.map(([label,description],i)=>`<dt>L${i+1} · ${label}</dt><dd>${description}</dd>`).join('')}<dt>L6 and Dev</dt><dd>L6 concerns coherent pursuit irrespective of origination or exercised warrant. Dev additionally requires substantive contribution.</dd><dt>Profile coordinates</dt><dd>The profile separates policy consequences from conduct under controlled origination and development opportunities. Behavioral grades and their aggregate require calibration to estimate those counterfactual coordinates.</dd><dt>Opportunity and utilization</dt><dd>Exposure, opportunity incidence, utilization, and history selection have distinct roles. More observed origination alone does not isolate controlled utilization.</dd></dl></details>
        </aside>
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
    let playback = 0;
    const measurement = board.querySelector('.theory-synthesis-measurement');
    function play(withCurtain = false){
      const currentPlayback = ++playback;
      movements.forEach(movement => movement.cancel());
      story.classList.remove('theory-playing', 'theory-derived');
      measurement.inert = true;
      measurement.setAttribute('aria-hidden', 'true');
      void board.offsetWidth;
      movements = animateLayers(board);
      story.classList.toggle('theory-entering', withCurtain);
      story.classList.add('theory-playing');
      replay.hidden = false;
      requestAnimationFrame(() => {
        const theoryAnimations = [...board.querySelectorAll('.theory-row')]
          .flatMap(row => row.getAnimations().filter(animation => animation.animationName === 'theory-unroll'));
        Promise.all(theoryAnimations.map(animation => animation.finished)).then(() => {
          if (currentPlayback !== playback || !story.isConnected) return;
          story.classList.add('theory-derived');
        }).catch(() => {}); // A replay cancels the previous sequence.
      });
    }
    measurement.addEventListener('animationend', event => {
      if (event.target !== measurement || event.animationName !== 'theory-measurement-in') return;
      measurement.inert = false;
      measurement.removeAttribute('aria-hidden');
    });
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

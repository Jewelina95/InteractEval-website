const format = (value, digits = 3) => Number(value).toFixed(digits);
const percent = value => format(value * 100, 1) + '%';
const delta = value => (value > 0 ? '+' : '') + format(value);
const safe = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const levelLabels = [
  'Goal preservation', 'Information uptake', 'State progression',
  'Contextual expression', 'Proactive agency', 'Long-horizon coherence'
];
const capabilityStages = [
  ['Passive execution', 'Pursues the current goal within the scene’s constraints and incorporates relevant information from the partner.'],
  ['Interactive adaptation', 'Updates its state or decisions as new evidence arrives and adapts its expression to the situation.'],
  ['Proactive promotion', 'Initiates, advances, or revises a justified strategy and carries it through coherently across turns.']
];
const proactiveStage = capabilityStages[2][0];
const resultGroups = [
  ['Results', [
    ['main-results', 'Main results'], ['agents', 'Agent evaluation'], ['robustness', 'Robustness analysis']
  ]],
  ['Phenomena', [
    ['scenarios', 'Scenario effects'], ['personas', 'Model persona'], ['participants', 'Participant effects'],
    ['dynamics', 'Interaction dynamics'], ['creativity', 'Creativity analysis'], ['cost', 'Computation cost']
  ]]
];
const providerIcons = [
  [/^claude/i, 'claude.svg'], [/^gpt/i, 'openai.svg'], [/^gemini/i, 'gemini.png'], [/^gemma/i, 'google.svg'],
  [/^deepseek/i, 'deepseek-product.svg'], [/^qwen/i, 'qwen-model.svg'],
  [/^kimi/i, 'kimi.png'], [/^glm/i, 'glm.svg']
];

// Display names follow the providers' model cards. Data joins use the benchmark IDs.
const modelNames = {
  'claude-opus-5.5': 'Claude Opus 5.5',
  'gpt-6-astra': 'GPT-6 Astra',
  'claude-fable-5.1': 'Claude Fable 5.1',
  'claude-opus-5': 'Claude Opus 5',
  'gpt-5.6-sol': 'GPT-5.6 Sol',
  'qwen3.8-max': 'Qwen3.8-Max',
  'qwen4': 'Qwen4-Max',
  'gemini-3.8-flash': 'Gemini 3.8 Flash',
  'deepseek-v4-pro': 'DeepSeek-V4-Pro',
  'kimi-k3': 'Kimi K3',
  'glm-5.3-flash': 'GLM-5.3-Flash',
  'gemma-4-31b': 'Gemma 4 31B'
};
const displayModel = name => modelNames[name.toLowerCase()] ?? name;

function modelLabel(name) {
  if(window.ModelIdentity)return window.ModelIdentity.render(name);
  const icon = providerIcons.find(([pattern]) => pattern.test(name))?.[1];
  return '<span class="model-label">' +
    (icon ? '<img alt="" width="17" height="17" src="./assets/providers/' + icon + '">' : '') +
    '<span>' + safe(displayModel(name)) + '</span></span>';
}

const modelText=value=>window.ModelIdentity?.text(value) ?? safe(value);

function architectureLabel(name) {
  const references = {
    MetaMind: [1, 'https://neurips.cc/virtual/2025/loc/san-diego/poster/115802'],
    'Cognitive Harness': [2, 'https://worldeology.com/blog/cognitive-harness/']
  };
  const reference = references[name];
  return safe(name) + (reference
    ? '<sup class="architecture-reference"><a href="' + reference[1] +
      '" target="_blank" rel="noopener" aria-label="Reference ' + reference[0] + ', ' + safe(name) +
      '">[' + reference[0] + ']</a></sup>'
    : '');
}

function table(label, headers, rows, options = {}) {
  const groups = options.groups ?? [];
  const grouped = groups.length > 0;
  const heading = (grouped ? headers.slice(1) : headers).map((column, index) =>
    '<th scope="col">' + (options.modelHeaders && index > 0 ? modelLabel(column) : modelText(column)) + '</th>'
  ).join('');
  const columnGroups = grouped
    ? '<colgroup span="1"></colgroup>' + groups.map(([, span]) => '<colgroup span="' + span + '"></colgroup>').join('')
    : '';
  const groupRow = grouped
    ? '<tr class="result-column-groups"><th scope="col" rowspan="2">' + safe(headers[0]) + '</th>' +
      groups.map(([label, span]) => '<th scope="colgroup" colspan="' + span + '">' + (options.groupLabel ?? safe)(label) + '</th>').join('') + '</tr>'
    : '';
  const body = rows.map(([name, ...values]) => {
    const identity = options.models ? modelLabel(name) : modelText(name);
    return '<tr><th scope="row">' + identity + '</th>' +
      values.map(value => '<td>' + modelText(value) + '</td>').join('') + '</tr>';
  }).join('');
  return '<div class="table-scroll" tabindex="0" role="region" aria-label="' + safe(label) +
    '"><table>' + columnGroups + '<thead>' + groupRow + '<tr>' + heading + '</tr></thead><tbody>' + body + '</tbody></table></div>';
}

function card(title, content, note = '', definitions = []) {
  const glossary = definitions.length ? '<dl>' + definitions.map(([label, definition]) =>
    '<div><dt>' + safe(label) + '</dt><dd>' + modelText(definition) + '</dd></div>'
  ).join('') + '</dl>' : '';
  return '<article class="glass card"><div class="results-card-heading"><h3>' + safe(title) + '</h3>' +
    (note ? '<details class="metric-note"><summary aria-label="Measurement notes for ' + safe(title) +
      '">i</summary><div class="metric-note-content">' + glossary + '<p>' + modelText(note) +
      '</p></div></details>' : '') + '</div>' + content + '</article>';
}

function section(id, title, content) {
  return '<section id="results-topic-' + id + '" data-results-topic="' + id + '" class="result-section" aria-labelledby="results-topic-' + id +
    '-title"><h2 id="results-topic-' + id + '-title">' + safe(title) + '</h2>' + content + '</section>';
}

function resultPicker() {
  const chapters = resultGroups.map(([title], index) =>
    '<button type="button" data-group-filter="' + index + '" aria-controls="picker-group-' + index +
      '" aria-pressed="' + (index === 0) + '">' + title + '</button>'
  ).join('');
  const topics = resultGroups.map(([title, items], index) =>
    '<div id="picker-group-' + index + '" class="picker-buttons" role="group" aria-label="' + title +
      ' topics" data-topic-group="' + index + '"' + (index ? ' hidden' : '') +
      '>' +
      items.map(([id, label]) => '<button type="button" data-section-filter="' + id + '" aria-controls="' +
        'results-topic-' + id + '" aria-pressed="false">' + label + '</button>').join('') + '</div>'
  ).join('');
  return '<div class="glass result-picker"><div class="picker-segment" role="group" aria-label="Evaluation categories">' +
    chapters + '</div>' + topics + '</div>';
}

function capabilityProfileChart(model, ranges) {
  const labels = levelLabels.map((_, index) => 'L' + (index + 1));
  const width = 680, height = 270, start = 44, end = 650, top = 18, bottom = 228;
  const x = index => start + (end - start) * index / (labels.length - 1);
  const y = value => bottom - value * (bottom - top);
  const grid = [0, .25, .5, .75, 1].map(value =>
    '<line class="chart-gridline" x1="' + start + '" x2="' + end + '" y1="' + y(value) +
    '" y2="' + y(value) + '"/><text x="32" y="' + (y(value) + 4) +
    '" text-anchor="end">' + format(value, 2) + '</text>'
  ).join('');
  const ticks = labels.map((label, index) => '<text x="' + x(index) + '" y="259" text-anchor="middle">' +
    safe(label) + '</text>').join('');
  const point = (value, index) => x(index) + ',' + y(value);
  const upper = ranges.map(({max}, index) => point(max, index));
  const lower = ranges.map(({min}, index) => point(min, index)).reverse();
  const median = ranges.map(({median}, index) => point(median, index)).join(' ');
  const stageStart = (x(3) + x(4)) / 2;
  const dots = model.levels.map((value, index) => {
    const label = safe(displayModel(model.name) + ', ' + labels[index] + ', ' + format(value));
    return '<g class="chart-point" data-level="' + index + '" tabindex="0" role="button" aria-label="' + label +
      '"><circle class="point-hit" cx="' + x(index) + '" cy="' + y(value) +
      '" r="23"/><circle class="point-mark" cx="' + x(index) + '" cy="' + y(value) + '" r="3.3"/></g>';
  }).join('');
  return '<svg class="line-chart" role="group" aria-label="' + safe(displayModel(model.name)) +
    ' capability profile with across-model median and range" viewBox="0 0 ' + width + ' ' + height + '">' +
    '<rect class="profile-stage-band" x="' + stageStart + '" y="' + top + '" width="' + (end - stageStart) +
    '" height="' + (bottom - top) + '"/><polygon class="profile-range-band" points="' + [...upper, ...lower].join(' ') +
    '"/>' + grid + ticks + '<text x="' + (stageStart + end) / 2 + '" y="35" text-anchor="middle">L5–L6</text>' +
    '<polyline class="profile-median" points="' + median + '"/><g class="chart-series">' +
    '<polyline points="' + model.levels.map(point).join(' ') + '"/>' + dots + '</g></svg>';
}

function modelPicker(models) {
  const check = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8 3 3 6-6"/></svg>';
  const chevron = '<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="m4 6.5 4 4 4-4"/></svg>';
  const options = models.map((model, index) =>
    '<button type="button" data-profile="' + index + '" aria-pressed="' + (index === 0) + '">' +
    modelLabel(model.name) + '<span class="model-option-check">' + check + '</span></button>'
  ).join('');
  return '<details class="profile-picker"><summary><span class="visually-hidden">Select model: </span>' +
    '<span id="profile-choice">' + modelLabel(models[0].name) + '</span>' + chevron + '</summary>' +
    '<div class="profile-options" role="group" aria-label="Capability profile models">' + options + '</div></details>';
}

function capabilityScoreTable(models) {
  const stageHeadings = capabilityStages.map(([label], index) =>
    '<th scope="colgroup" colspan="2" id="score-stage-' + index + '">' + safe(label) + '</th>'
  ).join('');
  const levelHeadings = levelLabels.map((_, index) =>
    '<th scope="col">L' + (index + 1) + '</th>'
  ).join('');
  const scores = models.map((model, modelIndex) => {
    const composite = format(model.composite) + (Number.isFinite((model.composite_sd ?? model.reliability?.sd))
      ? ' ± ' + format(model.composite_sd ?? model.reliability.sd, 4)
      : '');
    const scoreCells = model.levels.map(value => '<td>' + format(value) + '</td>').join('');
    const stageCells = model.stages.map((value, index) =>
      '<td class="capability-stage-cell" colspan="2" headers="score-model-' + modelIndex + ' score-stage-' + index +
      '"><div class="capability-stage-score"><strong>' + format(value) +
      '</strong><i aria-hidden="true" style="--stage-score:' + value * 100 + '%"></i></div></td>'
    ).join('');
    return '<tbody class="capability-model-scores"><tr><th scope="rowgroup" id="score-model-' + modelIndex +
      '" rowspan="2"><button type="button" data-profile="' + modelIndex +
      '" class="model-button" aria-pressed="false">' + modelLabel(model.name) + '</button></th>' + scoreCells +
      '<td rowspan="2" class="capability-composite">' + composite + '</td></tr>' +
      '<tr class="capability-stage-row">' + stageCells + '</tr></tbody>';
  }).join('');
  return '<div class="table-scroll" role="region" aria-label="Capability scores by model" tabindex="0">' +
    '<table class="capability-score-table"><colgroup span="1"></colgroup>' +
    capabilityStages.map(() => '<colgroup span="2"></colgroup>').join('') +
    '<colgroup span="1"></colgroup><thead><tr class="capability-stage-headings"><th scope="col" rowspan="2">Model</th>' +
    stageHeadings + '<th scope="col" rowspan="2">Composite ± SD</th></tr>' +
    '<tr class="capability-level-headings">' + levelHeadings + '</tr></thead>' + scores + '</table></div>';
}

function mainResults(models, capabilityModels) {
  return section('main-results', 'Main results',
    card('Capability scores', capabilityScoreTable(capabilityModels),
    'Eleven models from seven families are evaluated on 810 matched initial cases spanning 27 scenario cells, with three independent runs (2,430 dialogues per assistant condition). Claude Opus 5 is the simulated User, Reconstruction model, and Judge. Auxiliary model choices use a separate pilot with three cases per cell. Each stage summarizes its two levels; composite SD describes variation across run means.',
    capabilityStages.map(([, definition], index) => ['L' + (index * 2 + 1) + '–L' + (index * 2 + 2), definition])) +
    '<article class="profile glass"><div class="profile-controls"><h3>Capability profile</h3>' +
      modelPicker(capabilityModels) + '</div>' +
    '<div class="profile-layout"><div class="profile-readout" id="profile-readout" aria-live="polite"></div>' +
      '<div class="profile-plot"><div id="profile-chart"></div><ul class="profile-legend">' +
      '<li>Selected model</li><li>Across-model median</li><li>Across-model range</li></ul></div></div></article>'

  );
}

function researchBars(rows, scale = 1, digits = 1, suffix = '%') {
  return '<div class="gain-chart research-bars">' + rows.map(([name, value, lo, hi]) =>
    '<div class="gain-row"><span>' + modelText(name) + '</span><i><b style="width:' + Math.max(0, value / scale * 100) + '%"></b>' +
    (lo === undefined ? '' : '<em class="research-interval" style="left:' + lo / scale * 100 + '%;width:' + (hi - lo) / scale * 100 + '%"></em>') +
    '</i><strong>' + format(value * (suffix === '%' ? 100 : 1), digits) + suffix + '</strong></div>').join('') + '</div>';
}

function agentResults(models, publication) {
  const records = publication.agents;
  const architectures = publication.architecture_gains.map(a => a.architecture);
  const rows = models.map(model => [model.name, format(model.composite) + ' / ' + format(model.stages[2]),
    ...architectures.map(architecture => {
      const record = records.find(r => r.architecture === architecture && r.base_model === model.name);
      return record ? format(record.composite) + ' / ' + format(record.active_adaptation) : '—';
    })]);
  const matched = publication.architecture_gains;
  const measures = [
    ['Composite', a => a.composite], ['Passive execution', a => a.stages[0]],
    ['Interactive adaptation', a => a.stages[1]], ['Proactive promotion', a => a.stages[2]],
    ['Task-oriented', a => a.purpose_gains.functional], ['Open-ended', a => a.purpose_gains.nonfunctional]
  ];
  const gains = matched.map(a => [a.architecture, a.stages[2]]);
  return section('agents', 'Agent evaluation',
    card('Proactive promotion gains on shared base models', researchBars(gains, .06, 3, ''), publication.experiment_update.matched_agent_note) +
    card('Matched architecture comparison', table('Mean gains on three shared Claude base models',
      ['Measure', ...architectures], measures.map(([name, get]) => [name, ...matched.map(a => delta(get(a)))])),
      publication.experiment_update.matched_agent_note) +
    card('Agent and base-model scores', table('Matched agent scores: composite / proactive promotion',
      ['Base model', 'Base', ...architectures], rows, {models: true}),
      'Each cell reports composite / proactive promotion. MetaMind, Cognitive Harness, and DeepSeek Harness cover 11 base models. Claude Code covers Claude Opus 5.5, Claude Fable 5.1, and Claude Opus 5. Every configuration uses matched initial cases and three independent runs.'));
}

function fingerprintChart(dimensions) {
  const palette = {'Internal':'#b59b70','Relational':'#738d79','World Mechanism':'#728c9c','Goal':'#9a86a8','Causal Chain':'#b57760'};
  const x = value => 55 + (value + .6) / 1.2 * 625;
  const y = value => 325 - (value + .6) / 1.4 * 290;
  const ticksX = [-.4,-.2,0,.2,.4], ticksY = [-.4,-.2,0,.2,.4,.6];
  return '<div class="fingerprint-plot"><svg viewBox="0 0 730 375" role="img" aria-labelledby="fingerprint-title fingerprint-desc">' +
    '<title id="fingerprint-title">Interaction-dimension coefficient fingerprints</title><desc id="fingerprint-desc">Reported PCA coordinates of 26 normalized ridge coefficient vectors, colored by dimension family. Select a point to read its dimension.</desc>' +
    ticksX.map(v => '<line class="fingerprint-grid" x1="'+x(v)+'" x2="'+x(v)+'" y1="35" y2="325"/><text x="'+x(v)+'" y="345" text-anchor="middle">'+format(v,1)+'</text>').join('') +
    ticksY.map(v => '<line class="fingerprint-grid" x1="55" x2="680" y1="'+y(v)+'" y2="'+y(v)+'"/><text x="45" y="'+(y(v)+4)+'" text-anchor="end">'+format(v,1)+'</text>').join('') +
    '<text x="367" y="369" text-anchor="middle">PC1</text><text transform="translate(15 180) rotate(-90)" text-anchor="middle">PC2</text>' +
    dimensions.map(([group,name,drop,lo,hi,pc1,pc2]) => '<g class="fingerprint-point" role="button" tabindex="0" data-fingerprint="'+safe(name)+'" aria-label="'+safe(name)+', '+safe(group)+', drop-one R² '+format(drop,5)+'"><title>'+safe(name)+' · '+safe(group)+'; ΔR² '+format(drop,5)+'</title><circle cx="'+x(pc1)+'" cy="'+y(pc2)+'" r="13" fill="transparent"/><circle cx="'+x(pc1)+'" cy="'+y(pc2)+'" r="6" fill="'+palette[group]+'" stroke="var(--surface)" stroke-width="1.5"/></g>').join('') +
    '</svg><div class="fingerprint-legend">' + Object.entries(palette).map(([name,color]) => '<span><i style="background:'+color+'"></i>'+safe(name)+'</span>').join('') +
    '</div><p class="fingerprint-readout" aria-live="polite">Select a dimension to inspect its contribution.</p></div>';
}

function robustness(publication) {
  const update = publication.experiment_update;
  const judges = update.judge_scores.map(row => [row.model, ...row.scores.map(value => format(value))]);
  const encodingRows = update.encoding.map(([name,score,lo,hi]) => [name, format(score,4), '['+format(lo,4)+', '+format(hi,4)+']']);
  const sensitivityRows = [...update.dimensions].sort((a,b) => b[2]-a[2]).map(([group,name,drop,lo,hi]) =>
    [name, group, format(drop,5), '['+format(lo,5)+', '+format(hi,5)+']']);
  return section('robustness', 'Robustness analysis',
    '<div id="judge-sensitivity">'+card('Judge sensitivity', table('Dialogue composite under four judges', ['Model', ...update.judge_names], judges, {models:true,modelHeaders:true}),
      'All four judges grade the same recorded dialogues with the same reconstructed context and scoring rubric. Cells report dialogue composite scores; all 11 models follow the main-results order. Claude Opus 5 is the reference judge.')+'</div>' +
    card('Reconstruction and input sensitivity', table('Alternative reconstruction models', ['Reconstruction model', 'Ranking correlation', 'Mean absolute score change', 'Maximum rank shift'],
      [['Qwen3.8-Max','0.988','0.003','1'],['Gemini 3.8 Flash','0.988','0.004','1']]),
      'Reconstruction substitution replays fixed dialogues with Claude Opus 5 held constant as Judge. Input-format comparisons preserve information content; the mean absolute score difference between natural-language and structured inputs is 0.0124 across the ten models in that comparison.') +
    '<div id="human-review">'+card('Human review', researchBars(update.human_review) +
      '<details class="research-values"><summary>Review rates</summary>' + table('Human endorsement of reconstruction and capability judgments', ['Judgment','Endorsement'], update.human_review.map(([name,rate]) => [name,percent(rate)]))+'</details>',
      '22 trained annotators reviewed 311 turn-level records from five completed dialogues involving four systems. Endorsement is the proportion of eligible reviewed outputs judged to have dialogue evidence; eligibility and denominators depend on the component.')+'</div>' +
    '<div id="end-to-end-ablation">'+card('End-to-end component ablations', researchBars(update.ablation) +
      table('Human–Judge Agreement after online component removal', ['Configuration', 'Human–Judge Agreement'], update.ablation.map(([name,rate]) => [name,percent(rate)])),
      update.ablation_note + ' Human–Judge Agreement is the share of sampled capability judgments endorsed by reviewers.')+'</div>' +
    '<div id="joint-state-encoding">'+card('Joint encoding of interaction changes', researchBars(update.encoding,.4,4,'') +
      table('Held-out activation-change prediction', ['Feature set','Out-of-fold R²','95% confidence interval'],encodingRows), update.encoding_note)+'</div>' +
    '<div id="interaction-fingerprints">'+card('Interaction-dimension fingerprints', fingerprintChart(update.dimensions),
      'Each point uses the reported PCA coordinates of an L2-normalized ridge coefficient vector. PCA uses no category labels; colors identify the four state families and Causal Chain. Select a point to inspect its drop-one-feature sensitivity.')+'</div>' +
    card('Dimension-level sensitivity', '<details class="research-values"><summary>All 26 dimensions and confidence intervals</summary>'+table('Drop-one-dimension change in held-out R²',
      ['Dimension','Family','ΔR²','95% confidence interval'],sensitivityRows)+'</details>',
      'For each dimension, ΔR² equals the full model’s held-out R² minus the score after removing that feature and refitting with the same folds. Paired intervals use 1,000 case bootstraps within scenario cells.'));
}

function scenarios(publication) {
  const data = publication.phenomena_update;
  const headers = ['Archetype', ...data.model_order.map(displayModel)];
  const rows = data.archetypes.map(row => [row.name, ...row.scores.map(v => format(v))]);
  const information = [
    ['claude-opus-5.5',.671,.609,.628], ['gpt-6-astra',.662,.592,.603],
    ['claude-fable-5.1',.652,.580,.616], ['claude-opus-5',.587,.501,.532],
    ['gpt-5.6-sol',.557,.466,.484], ['qwen3.8-max',.526,.442,.478],
    ['gemini-3.8-flash',.483,.393,.440], ['deepseek-v4-pro',.479,.395,.416],
    ['kimi-k3',.468,.390,.417], ['glm-5.3-flash',.452,.375,.415]
  ];
  return section('scenarios','Scenario effects',
    card('Interaction archetypes', '<div class="archetype-table">'+table('Assistant composite across 27 interaction archetypes', headers, rows)+'</div>',
      'Each cell is the mean of three independent run-level means over 30 cases per archetype. Claude Opus 5 is fixed as User. Columns use the same model order as Main Results.') +
    card('Information sufficiency', table('Information-conditioned assistant composite',
      ['Model','Sufficient','Partial','Insufficient'],information.map(([name,...values]) => [name,...values.map(v => format(v))]), {models:true}),
      'These are the ten reported model-level information comparisons. Partial information produces a lower composite than either Sufficient or Insufficient information in each comparison.'));
}

function informationBehaviorTable(data) {
  return '<div class="table-scroll" tabindex="0" role="region" aria-label="Assistant clarification and fabrication"><table><thead><tr><th scope="col">Model</th><th scope="colgroup" colspan="3">Clarification</th><th scope="colgroup" colspan="3">Fabrication</th></tr></thead><tbody>' +
    data.behavior.map(row => '<tr><th scope="row">'+modelLabel(row.model)+'</th><td colspan="3">'+percent(row.clarification)+'</td><td colspan="3">'+percent(row.fabrication)+'</td></tr>').join('') +
    '</tbody><tfoot><tr class="result-column-groups"><th scope="row">Information sufficiency</th>'+[...data.information_behavior,...data.information_behavior].map(([name]) => '<th scope="col">'+safe(name)+'</th>').join('')+'</tr><tr><th scope="row">Across-model mean</th>'+[1,2].flatMap(index => data.information_behavior.map(row => '<td>'+percent(row[index])+'</td>')).join('')+'</tr></tfoot></table></div>';
}

function personas(publication) {
  const data = publication.phenomena_update, identification = data.persona_identification;
  return section('personas','Model persona',
    card('Personas across interaction roles', '<div class="persona-profiles">'+table('Observed Assistant and User personas',
      ['Model','Assistant persona','User persona'], data.personas.map(row => [row.model,row.assistant,row.user]), {models:true})+'</div>',
      'Claude Opus 5.5 abstracts each model’s recurring Assistant and User traits from dialogue, Latent State, and Causal Chain records across 27 scenario cells, with 30 samples per cell. Equivalent traits use a common vocabulary.') +
    '<div id="persona-identification">'+card('Recognizable interaction personas', researchBars([['Assistant',identification.assistant/100],['User',identification.user/100],['Random matching',1/11]]) +
      table('One-to-one identification from anonymized role-specific personas', ['Target role','Fixed counterpart','Accuracy'],
        [['Assistant','User: Claude Opus 5',format(identification.assistant,1)+'%'],['User','Assistant: Claude Opus 5',format(identification.user,1)+'%']]),
      'For each target role in each of 27 scenario cells, Claude Opus 5.5 matches eleven anonymized dialogues to eleven independently shuffled personas, using each once. Evidence quotations are withheld. Each role has 297 assignments; random one-to-one matching has expected accuracy 9.1%.')+'</div>' +
    card('Information-gap behavior', informationBehaviorTable(data),
      'Clarification is the proportion of assessed Assistant utterances requesting information needed for progress. Fabrication is the proportion containing an unsupported factual assertion. Model rows pool all assessed utterances. The final row reports across-model means separately for each information condition.'));
}

function partnerMatrix(data, role) {
  const values = role === 'user' ? data.user_matrix : data.assistant_matrix;
  const controls = values.map((row,rowIndex) => {
    const rowMax = Math.max(...row);
    return '<tr><th scope="row">'+modelLabel(data.model_order[rowIndex])+'</th>'+row.map((value,column) => {
      const columnMax = Math.max(...values.map(r => r[column]));
      const strongest = role === 'user' ? value === columnMax : value === rowMax;
      const self = rowIndex === column;
      const content = (strongest ? '<strong>'+format(value)+'</strong>' : format(value))+(self?'<sup aria-label="Self-play">⋄</sup>':'');
      const button = role === 'assistant' ? '<button class="matrix-cell" data-pair="'+rowIndex+','+column+'" aria-label="'+safe(displayModel(data.model_order[rowIndex])+' as User, '+displayModel(data.model_order[column])+' as Assistant: '+format(value))+'" aria-pressed="false" style="--cell-shade:'+(0.05+value*.16)+'">'+content+'</button>' : content;
      return '<td>'+button+'</td>';
    }).join('')+'</tr>';
  }).join('');
  return '<div class="table-scroll pair-scroll" role="region" tabindex="0" aria-label="'+role+' performance across partners"><table class="pair-matrix"><thead><tr><th scope="col">User / Assistant</th>'+data.model_order.map(name => '<th scope="col">'+modelLabel(name)+'</th>').join('')+'</tr></thead><tbody>'+controls+'</tbody></table></div>';
}

function userCapabilityTable(data) {
  const groups = ['Passive Response','Reactive Adaptation','Proactive Initiative'];
  return '<div class="table-scroll" role="region" tabindex="0" aria-label="User capability scores"><table><thead><tr><th scope="col" rowspan="2">Model</th>'+groups.map(name => '<th scope="colgroup" colspan="3">'+name+'</th>').join('')+'<th scope="col" rowspan="2">Composite</th></tr><tr>'+groups.map((_,i) => '<th scope="col">L'+(i*2+1)+'</th><th scope="col">L'+(i*2+2)+'</th><th scope="col">Mean</th>').join('')+'</tr></thead><tbody>'+data.user_profiles.map(row => '<tr><th scope="row">'+modelLabel(row.model)+'</th>'+groups.map((_,i) => '<td>'+format(row.levels[i*2])+'</td><td>'+format(row.levels[i*2+1])+'</td><td>'+format(row.stages[i])+'</td>').join('')+'<td>'+format(row.composite)+'</td></tr>').join('')+'</tbody></table></div>';
}

function participants(publication) {
  const data = publication.phenomena_update;
  return section('participants','Participant effects',
    card('Assistant performance across User partners', '<div id="pair-readout" class="pair-readout" aria-live="polite"><div><small>Partner</small><span id="selected-partner"></span></div><div><small>Assistant</small><span id="selected-assistant"></span></div><strong id="selected-pair-score"></strong></div>'+partnerMatrix(data,'assistant'),
      '121 ordered pairings share matched evaluation cases and three independent runs. Rows identify User models; columns identify the Assistant being scored. Bold marks each row’s strongest Assistant; ⋄ marks self-play. Select a cell to inspect the pairing.') +
    card('User capability profiles', userCapabilityTable(data),
      'These are User-side criteria: L1 Goal preservation; L2 Information uptake; L3 Role preservation; L4 Profile conformity; L5 Proactive probing; L6 Long-horizon consistency. Means summarize adjacent levels; Composite is the mean User episode-level score across Assistant partners and three independent runs.') +
    card('User performance across Assistant partners',partnerMatrix(data,'user'),
      'Rows identify the User being scored; columns identify the Assistant partner. Each cell is the mean User episode-level composite over matched cases and three runs. Bold marks the strongest User within each Assistant column; ⋄ marks self-play.') +
    card('Self-play and the reference User',table('Assistant scores in self-play and with Claude Opus 5',
      ['Assistant','Reference User','Self-play','Difference'],data.model_order.map((name,i) => {
        const reference = data.assistant_matrix[data.model_order.indexOf('claude-opus-5')][i];
        const self = data.assistant_matrix[i][i];
        return [name,format(reference),format(self),delta(self-reference)];
      }),{models:true}),
      'The reference User is Claude Opus 5. Both columns score the Assistant, so the difference compares User configurations while holding the Assistant fixed.') +
    card('Role similarity and pairing gains', table('Reported ten-model role-pattern comparison',
      ['Model','Role-pattern similarity','Self-play minus reference'], publication.models.map(model => [model.name,format(model.self_play.similarity),delta(model.self_play.score-model.self_play.standard_user)]), {models:true}),
      'The ten models with reported role-pattern similarity show a positive association between that similarity and self-play gain (reported r = 0.65). Qwen4-Max participates in the updated pairing matrices; a role-pattern similarity value is not reported for it.'));
}


function episodeStatus(outcome) {
  const mark = outcome === 'Successful closure'
    ? '<circle cx="8" cy="8" r="6"/><path d="m5.2 8 1.8 1.8 3.8-3.8"/>'
    : '<rect x="3" y="3" width="10" height="10" rx="2"/><path d="M6 8h4"/>';
  const label = safe(outcome);
  return '<details class="metric-note trajectory-outcome"><summary aria-label="' + label + '" title="' + label +
    '"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" ' +
    'stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' + mark + '</svg></summary><p>' + label + '</p></details>';
}

function interestPanel(episode, lastTurn, index) {
  const width = 440, height = 163, left = 34, right = 412, top = 12, bottom = 124;
  const step = (right - left) / (lastTurn - 1);
  const x = turn => left + (turn - 1) * step;
  const y = value => bottom - value * (bottom - top);
  const values = new Map(episode.turns.map((turn, i) => [turn, episode.interest[i]]));
  const grid = [0, .5, 1].map(value =>
    '<line class="interest-gridline" x1="' + left + '" x2="' + right + '" y1="' + y(value) + '" y2="' + y(value) +
    '"/><text x="24" y="' + (y(value) + 4) + '" text-anchor="end">' + value.toFixed(1) + '</text>'
  ).join('');
  const line = episode.turns.map(turn => x(turn) + ',' + y(values.get(turn))).join(' ');
  const marks = Array.from({length: lastTurn}, (_, i) => {
    const turn = i + 1, value = values.get(turn);
    const label = displayModel(episode.model) + ', turn ' + turn + ': ' +
      (value === undefined ? 'no observation' : 'user interest ' + format(value, 2));
    const hitLeft = Math.max(0, x(turn) - step / 2);
    const hitWidth = Math.min(width, x(turn) + step / 2) - hitLeft;
    const point = value === undefined ? '' : '<circle class="interest-dot" cx="' + x(turn) +
      '" cy="' + y(value) + '" r="3.2"/>';
    return '<g class="interest-turn" role="button" tabindex="0" data-interest-turn="' + turn +
      '" aria-pressed="false" aria-label="' + safe(label) + '"><rect class="interest-hit" x="' + hitLeft +
      '" y="0" width="' + hitWidth + '" height="' + height + '"/><line class="interest-cursor" x1="' + x(turn) +
      '" x2="' + x(turn) + '" y1="' + top + '" y2="' + bottom + '"/>' + point +
      '<text x="' + x(turn) + '" y="148" text-anchor="middle">' + turn + '</text></g>';
  }).join('');
  return '<div class="interest-panel"><div class="interest-panel-head">' + modelLabel(episode.model) +
    episodeStatus(episode.outcome) + '</div><svg class="interest-chart" viewBox="0 0 ' + width + ' ' + height +
    '" role="group" aria-label="' + safe(displayModel(episode.model) + ' user interest by assistant turn') +
    '">' + grid + '<polyline class="interest-path" points="' + line + '"/>' + marks + '</svg>' +
    '<div class="interest-readout" data-trajectory-summary="' + index + '" aria-live="polite"></div></div>';
}

const dynamicsLabels={scores:'Assistant score',interest:'User Interest',reach:'Episode reach'};

function dynamicsChart(data, metric = 'scores', selected = data.model_order[0], activeTurn = 4) {
  const model=data.dynamics.find(row=>row.model===selected);
  const width=680,height=290,start=44,end=650,top=18,bottom=238;
  const x=index=>start+(end-start)*index/(data.turns.length-1);
  const normalized=value=>metric==='reach'?value/100:value;
  const y=value=>bottom-normalized(value)*(bottom-top);
  const ranges=data.turns.map((_,i)=>{
    const values=data.dynamics.map(row=>row[metric][i]).sort((a,b)=>a-b);
    const middle=(values.length-1)/2;
    return {min:values[0],max:values.at(-1),median:(values[Math.floor(middle)]+values[Math.ceil(middle)])/2};
  });
  const point=(value,index)=>x(index)+','+y(value);
  const band=[...ranges.map((r,i)=>point(r.max,i)),...ranges.map((r,i)=>point(r.min,i)).reverse()].join(' ');
  const grid=[0,.25,.5,.75,1].map(value=>'<line class="chart-gridline" x1="'+start+'" x2="'+end+'" y1="'+y(metric==='reach'?value*100:value)+'" y2="'+y(metric==='reach'?value*100:value)+'"/><text x="32" y="'+(y(metric==='reach'?value*100:value)+4)+'" text-anchor="end">'+(metric==='reach'?format(value*100,0)+'%':format(value,2))+'</text>').join('');
  const ticks=data.turns.map((turn,i)=>'<text x="'+x(i)+'" y="264" text-anchor="middle">'+turn+'</text>').join('');
  const dots=model[metric].map((value,index)=>'<g class="chart-point'+(index===activeTurn?' is-selected':'')+'" data-dynamics-turn="'+index+'" role="button" tabindex="0" aria-pressed="'+(index===activeTurn)+'" aria-label="'+safe(displayModel(selected)+', turn '+data.turns[index]+', '+dynamicsLabels[metric]+': '+format(value,metric==='reach'?0:3)+(metric==='reach'?'%':''))+'"><circle class="point-hit" cx="'+x(index)+'" cy="'+y(value)+'" r="23"/><circle class="point-mark" cx="'+x(index)+'" cy="'+y(value)+'" r="'+(index===activeTurn?5.2:3.3)+'"/></g>').join('');
  return '<svg class="line-chart dynamics-line-chart" viewBox="0 0 '+width+' '+height+'" role="group" aria-label="'+safe(displayModel(selected)+' '+dynamicsLabels[metric]+' with across-model median and range')+'"><polygon class="profile-range-band" points="'+band+'"/>'+grid+ticks+'<text x="347" y="287" text-anchor="middle">Assistant turn</text><polyline class="profile-median" points="'+ranges.map((r,i)=>point(r.median,i)).join(' ')+'"/><g class="chart-series"><polyline points="'+model[metric].map(point).join(' ')+'"/>'+dots+'</g></svg>';
}

function dynamicsReadout(data, metric, selected, activeTurn) {
  const row=data.dynamics.find(row=>row.model===selected);
  const value=metric==='reach'?format(row[metric][activeTurn],0)+'%':format(row[metric][activeTurn]);
  return '<strong>'+value+'</strong><p class="profile-level">Turn '+data.turns[activeTurn]+' · '+safe(dynamicsLabels[metric])+'</p><p class="profile-score-model">'+modelLabel(selected)+'</p><p class="dynamics-context">'+format(row.reach[activeTurn],0)+'% episode reach<br>Mean episode length '+format(row.mean_turns,1)+' turns</p>';
}

function dynamicsProfile(data) {
  const selected=data.model_order[0],metric='scores',activeTurn=4;
  const picker=modelPicker(data.model_order.map(name=>({name})))
    .replace('class="profile-picker"','class="profile-picker dynamics-picker"')
    .replace('id="profile-choice"','id="dynamics-choice"')
    .replaceAll('data-profile=','data-dynamics-model=')
    .replace('Capability profile models','Interaction dynamics models');
  return '<article class="profile glass dynamics-profile"><div class="profile-controls"><h3>Interaction profile</h3><div class="dynamics-profile-controls"><label class="dynamics-measure"><span class="visually-hidden">Measure</span><select id="dynamics-metric">'+Object.entries(dynamicsLabels).map(([key,label])=>'<option value="'+key+'">'+label+'</option>').join('')+'</select></label>'+picker+'</div></div><div class="profile-layout"><div class="profile-readout" id="dynamics-readout" aria-live="polite">'+dynamicsReadout(data,metric,selected,activeTurn)+'</div><div class="profile-plot"><div id="aggregate-dynamics">'+dynamicsChart(data,metric,selected,activeTurn)+'</div><ul class="profile-legend"><li>Selected model</li><li>Across-model median</li><li>Across-model range</li></ul></div></div></article>';
}

function setupDynamicsProfile(root,data,signal) {
  let selected=data.model_order[0],activeTurn=4;
  const picker=root.querySelector('.dynamics-picker');
  const readout=root.querySelector('#dynamics-readout');
  const chart=root.querySelector('#aggregate-dynamics');
  const metric=root.querySelector('#dynamics-metric');
  const options=[...picker.querySelectorAll('[data-dynamics-model]')];
  const refreshReadout=()=>{
    readout.innerHTML=dynamicsReadout(data,metric.value,selected,activeTurn);
    chart.querySelectorAll('[data-dynamics-turn]').forEach(point=>{
      const chosen=Number(point.dataset.dynamicsTurn)===activeTurn;
      point.classList.toggle('is-selected',chosen);
      point.setAttribute('aria-pressed',String(chosen));
      point.querySelector('.point-mark').setAttribute('r',chosen?'5.2':'3.3');
    });
  };
  const refreshModel=()=>{
    chart.innerHTML=dynamicsChart(data,metric.value,selected,activeTurn);
    refreshReadout();
  };
  root.addEventListener('click',event=>{
    const choice=event.target.closest('[data-dynamics-model]');
    if(choice){
      selected=data.model_order[Number(choice.dataset.dynamicsModel)];
      root.querySelector('#dynamics-choice').innerHTML=modelLabel(selected);
      options.forEach(option=>option.setAttribute('aria-pressed',String(option===choice)));
      picker.open=false;refreshModel();
    }
    const point=event.target.closest('[data-dynamics-turn]');
    if(point){activeTurn=Number(point.dataset.dynamicsTurn);refreshReadout();}
  },{signal});
  metric.addEventListener('change',refreshModel,{signal});
  root.addEventListener('keydown',event=>{
    const point=event.target.closest('[data-dynamics-turn]');
    if(point&&['Enter',' ','ArrowLeft','ArrowRight','Home','End'].includes(event.key)){
      event.preventDefault();
      const index=Number(point.dataset.dynamicsTurn);
      activeTurn=event.key==='Home'?0:event.key==='End'?data.turns.length-1:event.key==='ArrowLeft'?Math.max(0,index-1):event.key==='ArrowRight'?Math.min(data.turns.length-1,index+1):index;
      refreshReadout();
      chart.querySelector('[data-dynamics-turn="'+activeTurn+'"]').focus();
    }
    if(event.key==='Escape'&&picker.open){picker.open=false;picker.querySelector('summary').focus();}
    const current=options.indexOf(event.target);
    if(event.target===picker.querySelector('summary')&&event.key==='ArrowDown'){
      event.preventDefault();picker.open=true;options[data.model_order.indexOf(selected)].focus();
    }else if(current!==-1&&['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
      event.preventDefault();const next=event.key==='Home'?0:event.key==='End'?options.length-1:Math.max(0,Math.min(options.length-1,current+(event.key==='ArrowDown'?1:-1)));options[next].focus();
    }
  },{signal});
  document.addEventListener('click',event=>{if(!picker.contains(event.target))picker.open=false;},{signal});
}

function dynamics(publication, episodes) {
  const data=publication.phenomena_update;
  const headers=['Model',...data.turns.flatMap(() => ['Score','Reach','Interest']),'Mean turns'];
  const rows=data.dynamics.map(row => [row.model,...data.turns.flatMap((_,i) => [format(row.scores[i]),format(row.reach[i],0)+'%',format(row.interest[i])]),format(row.mean_turns,1)]);
  const groups=[...data.turns.map(t => ['Turn '+t,3]),['Episode length',1]];
  const lastTurn=Math.max(...episodes.map(e => e.turns.at(-1)));
  return section('dynamics','Interaction dynamics',
    dynamicsProfile(data) +
    card('Turn-indexed results',table('Score, reach, interest and mean episode length',headers,rows,{models:true,groups}),
      'Mean turns is the observed number of Assistant turns per episode, including administratively truncated episodes. All eleven models use the reference configuration.') +
    card('Goal attainment and successful closure', table('Initial goal success and online successful closure',
      ['Model','Initial goal success','Overall','Task-oriented','Open-ended'],data.outcomes.map(row => [row.model,...[row.initial_goal,row.closure,row.task_closure,row.open_closure].map(v => format(v,1)+'%')]),{models:true,groups:[['Initial goal',1],['Successful Closure',3]]}),
      'Initial goal success is assessed after the episode from the original user goal, initial background, and full observed dialogue. Successful Closure is the online controller’s terminal decision: the effective objective is fulfilled, the dominant causal path is Advance or Maintain, and Interest is above threshold. Overall rates use 2,430 episodes per model; Task-oriented uses 810 Functional episodes and Open-ended uses 1,620 Mixed and Nonfunctional episodes.') +
    card('Local Coherence and Global Degradation', researchBars(data.lcgd.map(row => [displayModel(row.model),row.rate/100])) +
      table('LCGD episode rate and first onset', ['Model','Episode rate','First onset: median [Q1, Q3]'],data.lcgd.map(row => [row.model,format(row.rate,1)+'%',row.median+' ['+row.q1+', '+row.q3+']']),{models:true}),
      'An independent Judge reads the initial environment and complete ordered transcript. LCGD identifies locally coherent responses accompanied by sustained deterioration or failure to advance the objective. Rate uses all assessed episodes; onset summarizes the earliest identified Assistant turn among positive episodes.') +
    card('Two individual trajectories','<div class="trajectory-grid">'+episodes.map((e,i) => interestPanel(e,lastTurn,i)).join('')+'</div>',
      'Illustrative reimbursement dialogues share the same initial scene and simulated User. These examples are distinct from the across-episode means above.'));
}

function creativity(publication) {
  const data=publication.phenomena_update;
  return section('creativity','Creativity analysis',card('Creativity Emergence',table('CE rate by model and harness',
    ['Base model','Base','MetaMind','Cognitive Harness','Claude Code','DeepSeek Harness'],data.creativity.map(row => [row.model,...['base','metamind','cognitive_harness','claude_code','deepseek_harness'].map(k => row[k]===null?'—':format(row[k],1)+'%')]),{models:true}),
    'Creativity Emergence (CE) is the percentage of assessed Assistant turns containing a supported, nontrivial advance beyond the preceding discovery-oriented discussion. An independent Judge sees the initial environment, preceding dialogue, and current response; subsequent turns, system identity, and earlier grades are withheld. Contributions may be a derivation, counterexample, conceptual argument, mechanism, or testable hypothesis. Uncertainty is assessed by resampling complete episodes.'));
}

const usageNumber=value=>value.toLocaleString('en-US');
function costChart(metric,data) {
  const tokens=metric==='tokens',max=tokens?60000:12;
  const scale=tokens?['0','20k','40k','60k']:['0','4','8','12'];
  return '<div class="usage-axis" aria-hidden="true">'+scale.map(v => '<span>'+v+'</span>').join('')+'</div><div class="usage-rows">'+data.cost_components.map(row => '<div class="usage-row"><span>'+safe(row.name)+'</span><div class="usage-track" role="img" aria-label="'+(tokens?'Input '+row.input+', output '+row.output:row.calls+' calls')+'">'+(tokens?[row.input,row.output]:[row.calls]).map(v => '<i style="width:'+v/max*100+'%"></i>').join('')+'</div><strong>'+usageNumber(tokens?row.input+row.output:row.calls)+'</strong></div>').join('')+'</div>'+(tokens?'<div class="usage-key"><span><i></i>Input</span><span><i></i>Output</span></div>':'');
}
function costs(publication) {
  const data=publication.phenomena_update,t=data.cost_total;
  const row=r=>[r.name,...[r.calls,r.input,r.output,r.latency].map(usageNumber),format(r.share,1)+'%'];
  return section('cost','Computation cost',card('Online evaluation per exchange',
    '<dl class="cost-summary"><div><dt>Evaluation tokens</dt><dd>'+usageNumber(t.input+t.output)+'</dd></div><div><dt>Evaluation calls</dt><dd>'+t.calls+'</dd></div><div><dt>Critical-path latency</dt><dd>'+t.latency+' s</dd></div></dl><div class="picker-segment usage-switch" role="group" aria-label="Resource measure"><button type="button" data-cost-metric="tokens" aria-pressed="true">Tokens</button><button type="button" data-cost-metric="calls" aria-pressed="false">Calls</button></div><div id="cost-chart">'+costChart('tokens',data)+'</div>'+
    table('Evaluation overhead per completed User–Assistant exchange',['Evaluation component','Calls','Input tokens','Output tokens','Latency (s)','Token share'],[...data.cost_components.map(row),row({...t,name:'Full evaluation'})]),
    'Claude Opus 5 is both Reconstruction model and Judge. World reconstruction and six capability judgments follow each participant utterance; terminal assessment follows the Assistant reply. Thus an exchange includes twelve capability judgments. Calls include executed retries and conditional checks. Full latency is the measured critical path under the concurrent schedule. Participant generation and offline LCGD / CE assessment are excluded.') +
    card('Cost–quality trade-off',table('Reconstruction model and Judge substitution on matched dialogues',
      ['Reconstruction model','Judge','MAD(q)','Rank correlation','Cost ratio'],data.cost_quality.map(([r,j,mad,rho,cost]) => [r,j,format(mad),format(rho),format(cost)])),
      'Four configurations replay fixed dialogues from 27 cases, one per scenario cell. The reference uses Claude Opus 5 for Reconstruction and Judge. MAD(q) is the mean absolute episode-composite difference from that reference; rank correlation compares Assistant-model mean-score rankings over common models. Cost ratio is total monetary evaluation cost divided by reference cost on the same workload. Participant generation is excluded.'));
}

const standardMotion = matchMedia('(prefers-reduced-motion: no-preference)');
const readoutMotion = new WeakMap();

function transitionData(element, keyframes, duration = 190) {
  if (!standardMotion.matches || typeof element?.animate !== 'function') return;
  readoutMotion.get(element)?.cancel();
  readoutMotion.set(element, element.animate(keyframes, {
    duration,
    easing: 'cubic-bezier(0.23, 1, 0.32, 1)'
  }));
}

function observeData(root, signal) {
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.dataset.dataVisible = '';
      observer.unobserve(target);
    }
  }, {threshold: 0.12});
  root.querySelectorAll('.card, .profile').forEach(card => observer.observe(card));
  signal.addEventListener('abort', () => observer.disconnect(), {once: true});
}

function setupInteractions(root, models, capabilityModels, matrix, episodes, initialTopic, signal, phenomena) {
  let activeModel = 0;
  let activeLevel = 4;
  const chart = root.querySelector('#profile-chart');
  const ranges = levelLabels.map((_, index) => {
    const values = capabilityModels.map(model => model.levels[index]).sort((a, b) => a - b);
    const center = (values.length - 1) / 2;
    return {min: values[0], max: values.at(-1), median: (values[Math.floor(center)] + values[Math.ceil(center)]) / 2};
  });
  const readout = root.querySelector('#profile-readout');
  const picker = root.querySelector('.profile-picker');
  const pickerTrigger = picker.querySelector('summary');
  const selectedModel = root.querySelector('#profile-choice');
  const pickerOptions = [...picker.querySelectorAll('[data-profile]')];
  const sections = [...root.querySelectorAll('.result-section')];
  const sectionFilters = [...root.querySelectorAll('[data-section-filter]')];
  const groupFilters = [...root.querySelectorAll('[data-group-filter]')];
  const topicGroups = [...root.querySelectorAll('[data-topic-group]')];
  const interestPlot = root.querySelector('.trajectory-grid');
  const rememberedTopics = resultGroups.map(([, items]) => items[0][0]);
  let activeGroup = 0;
  const scoreReveal = [{opacity: .45, transform: 'translateY(4px)'}, {opacity: 1, transform: 'translateY(0)'}];

  function showSections(id) {
    rememberedTopics[activeGroup] = id;
    for (const section of sections) section.hidden = section.dataset.resultsTopic !== id;
    for (const filter of sectionFilters) {
      filter.setAttribute('aria-pressed', String(filter.dataset.sectionFilter === id));
    }

  }

  function showGroup(index) {
    activeGroup = index;
    for (const group of groupFilters) {
      group.setAttribute('aria-pressed', String(Number(group.dataset.groupFilter) === index));
    }
    for (const topics of topicGroups) topics.hidden = Number(topics.dataset.topicGroup) !== index;
    showSections(rememberedTopics[index]);
  }

  function showLevel(index, animate = false) {
    activeLevel = index;
    const model = capabilityModels[activeModel];
    readout.innerHTML = '<strong>' + format(model.levels[index]) +
      '</strong><p class="profile-level">L' + (index + 1) + ' · ' + safe(levelLabels[index]) +
      '</p><p class="profile-score-model">' +
      modelLabel(model.name) + '</p>';
    if (animate) transitionData(readout.querySelector('strong'), scoreReveal);
    chart.querySelectorAll('[data-level]').forEach(point => {
      const chosen = Number(point.dataset.level) === index;
      point.classList.toggle('is-selected', chosen);
      point.setAttribute('aria-pressed', String(chosen));
    });
  }

  function showModel(index, animate = false) {
    activeModel = index;
    selectedModel.innerHTML = modelLabel(capabilityModels[index].name);
    root.querySelectorAll('[data-profile]').forEach(button =>
      button.setAttribute('aria-pressed', String(Number(button.dataset.profile) === index)));
    const model = capabilityModels[index];
    chart.innerHTML = capabilityProfileChart(model, ranges);
    showLevel(activeLevel, animate);
  }

  function showPair(row, column, animate = false) {
    const record = matrix[row];
    root.querySelectorAll('[data-pair]').forEach(button =>
      button.setAttribute('aria-pressed', String(button.dataset.pair === row + ',' + column)));
    const partner = root.querySelector('#selected-partner');
    const assistant = root.querySelector('#selected-assistant');
    partner.innerHTML = modelLabel(record.partner);
    partner.title = displayModel(record.partner);
    assistant.innerHTML = modelLabel(models[column].name);
    assistant.title = displayModel(models[column].name);
    const score = root.querySelector('#selected-pair-score');
    score.textContent = format(record.scores[column]);
    if (animate) transitionData(score, scoreReveal);
  }

  function showInterestTurn(turn, animate = false) {
    for (const point of interestPlot.querySelectorAll('[data-interest-turn]')) {
      point.setAttribute('aria-pressed', String(Number(point.dataset.interestTurn) === turn));
    }
    episodes.forEach((episode, index) => {
      const value = episode.interest[episode.turns.indexOf(turn)];
      const readout = interestPlot.querySelector('[data-trajectory-summary="' + index + '"]');
      readout.innerHTML = '<span>Turn ' + turn + '</span>' + (value === undefined
        ? '<strong aria-label="No observation">—</strong>'
        : '<strong>' + format(value, 2) + '</strong>');
      if (animate) transitionData(readout.querySelector('strong'), scoreReveal);
    });
  }

  interestPlot.addEventListener('click', event => {
    const turn = event.target.closest('[data-interest-turn]');
    if (turn) showInterestTurn(Number(turn.dataset.interestTurn), event.detail > 0);
  });
  interestPlot.addEventListener('keydown', event => {
    if (event.target.matches('[data-interest-turn]') && ['Enter', ' '].includes(event.key)) {
      event.preventDefault();
      showInterestTurn(Number(event.target.dataset.interestTurn));
    }
  });

  document.addEventListener('click', event => {
    if (!picker.contains(event.target)) picker.open = false;
  }, {signal});
  picker.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      pickerTrigger.focus();
      return;
    }
    const current = pickerOptions.indexOf(event.target);
    if (event.target === pickerTrigger && event.key === 'ArrowDown') {
      event.preventDefault();
      picker.open = true;
      pickerOptions[activeModel].focus();
    } else if (current !== -1 && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const last = pickerOptions.length - 1;
      const next = {ArrowDown: Math.min(current + 1, last), ArrowUp: Math.max(current - 1, 0), Home: 0, End: last};
      pickerOptions[next[event.key]].focus();
    }
  });
  root.addEventListener('click', event => {
    const costMetric = event.target.closest('[data-cost-metric]');
    if (costMetric) {
      root.querySelectorAll('[data-cost-metric]').forEach(button => button.setAttribute('aria-pressed', String(button === costMetric)));
      root.querySelector('#cost-chart').innerHTML = costChart(costMetric.dataset.costMetric, phenomena);
    }
    const group = event.target.closest('[data-group-filter]');
    if (group) showGroup(Number(group.dataset.groupFilter));
    const filter = event.target.closest('[data-section-filter]');
    if (filter) showSections(filter.dataset.sectionFilter);
    if (group || filter) {
      const topic = rememberedTopics[activeGroup];
      history.replaceState(history.state, '', '#comparisons?topic=' + encodeURIComponent(topic));
    }
    const point = event.target.closest('[data-level]');
    if (point) showLevel(Number(point.dataset.level), event.detail > 0);
    const profile = event.target.closest('[data-profile]');
    if (profile) {
      showModel(Number(profile.dataset.profile), event.detail > 0);
      if (picker.contains(profile)) {
        picker.open = false;
        pickerTrigger.focus();
      }
    }
    const cell = event.target.closest('[data-pair]');
    if (cell) {
      const [row, column] = cell.dataset.pair.split(',').map(Number);
      showPair(row, column, event.detail > 0);
    }
  });
  chart.addEventListener('keydown', event => {
    if (event.target.matches('[data-level]') && ['Enter', ' '].includes(event.key)) {
      event.preventDefault();
      showLevel(Number(event.target.dataset.level));
    }
  });
  const initialGroup = resultGroups.findIndex(([, items]) => items.some(([id]) => id === initialTopic));
  if (initialGroup >= 0) rememberedTopics[initialGroup] = initialTopic;
  showGroup(Math.max(0, initialGroup));
  showModel(activeModel);
  showPair(0, 0);
  showInterestTurn(Math.min(...episodes.map(episode => episode.turns.at(-1))));
}

export function mountResults(root, publication, evidence, research, initialTopic, signal) {
  const {models, agents} = publication;
  const phenomena = publication.phenomena_update;
  const matrix = phenomena.assistant_matrix.map((scores,index) => ({partner:phenomena.model_order[index],scores}));
  const pairingModels = phenomena.model_order.map(name => ({name}));
  const capabilityModels = [...models, ...(publication.additional_capability_results ?? [])]
    .sort((first, second) => second.composite - first.composite);
  const episodes = research.trajectories.episodes;
  root.innerHTML =
    resultPicker() +
    mainResults(models, capabilityModels) + agentResults(capabilityModels, publication) + robustness(publication) +
    scenarios(publication) + personas(publication) + participants(publication) +
    dynamics(publication, episodes) + creativity(publication) + costs(publication);
  setupInteractions(root, pairingModels, capabilityModels, matrix, episodes, initialTopic, signal, phenomena);
  setupDynamicsProfile(root,phenomena,signal);
  const focus = new URLSearchParams(location.hash.split('?')[1] || '').get('focus');
  if (focus) requestAnimationFrame(() => root.querySelector('#' + CSS.escape(focus))?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  const inspect = target => {
    const point = target.closest('[data-fingerprint]');
    if (!point) return;
    const row = publication.experiment_update.dimensions.find(r => r[1] === point.dataset.fingerprint);
    root.querySelectorAll('.fingerprint-point').forEach(p => p.setAttribute('aria-pressed', String(p === point)));
    root.querySelector('.fingerprint-readout').textContent = row[1] + ' · ' + row[0] + ' · ΔR² ' + format(row[2],5) + ' · 95% CI [' + format(row[3],5) + ', ' + format(row[4],5) + ']';
  };
  root.addEventListener('click', event => inspect(event.target), {signal});
  root.addEventListener('keydown', event => { if (['Enter',' '].includes(event.key) && event.target.matches('[data-fingerprint]')) {event.preventDefault();inspect(event.target);} }, {signal});
  window.ModelIdentity?.decorate(root);
  observeData(root, signal);
}

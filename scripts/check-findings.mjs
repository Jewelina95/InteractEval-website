import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

const data=JSON.parse(fs.readFileSync('data/findings-v5.json','utf8'));
assert.equal(data.findings.length,44);
assert.equal(data.categories.length,7);
const ids=new Set(data.findings.map(f=>f.id));
assert.equal(ids.size,44);
const categorized=data.categories.flatMap(c=>c.finding_ids);
assert.equal(categorized.length,44);
assert.equal(new Set(categorized).size,44);
for(const f of data.findings){
 assert.ok(data.categories.find(c=>c.slug===f.category_slug)?.finding_ids.includes(f.id));
 assert.ok(f.summary_en&&f.limitation_en);
 for(const id of [...f.related_ids,f.next_finding].filter(Boolean))assert.ok(ids.has(id),`${f.id}: unknown related finding ${id}`);
 for(const page of f.verified_pages)assert.ok(page>=1&&page<=data.paper.pages);
}
assert.equal(crypto.createHash('sha256').update(fs.readFileSync(data.paper.path.replace('./',''))).digest('hex'),data.paper.sha256);
const noop=()=>{};
const c=vm.createContext({console,URLSearchParams,URL,location:{hash:'',pathname:'/index.html'},CSS:{supports:()=>false},document:{addEventListener:noop,querySelector:()=>null},window:{addEventListener:noop},IntersectionObserver:class{observe(){}disconnect(){}},history:{},matchMedia:()=>({matches:true}),setTimeout:noop});
for(const file of ['explorer.js','navigation.js','metric-guide.js','results-explorer.js','findings.js','data-views.js','paper-site.js']){
 let source=fs.readFileSync(file,'utf8');
 if(file==='paper-site.js')source=source.slice(0,source.indexOf("Promise.all(['paper-results.json'"));
 vm.runInContext(source,c,{filename:file});
}
c.catalog=data;c.extra=JSON.parse(fs.readFileSync('data/findings-evidence.json','utf8'));c.published=JSON.parse(fs.readFileSync('data/paper-results.json','utf8'));c.research=JSON.parse(fs.readFileSync('data/research-evidence.json','utf8'));
vm.runInContext('findingsResearch=catalog;findingsEvidence=extra;publication=published;researchEvidence=research;configureFindingMeasures();',c);
for(const f of data.findings.filter(f=>!f.results_topic)){
 c.location.hash=`#comparisons?measure=${f.measure}&finding=${f.id}`;
 c.selected=f;
 vm.runInContext('mainComparisonMeasure=selected.measure;mainComparisonGroup=mainComparisonGroups.find(g=>g.items.some(i=>i[0]===selected.measure)).id;',c);
 const html=vm.runInContext('findingEvidenceIntro()+mainComparisonContent()+findingEvidenceFooter()',c);
 assert.ok(html.includes('finding-key-metrics'),f.id+' missing key metrics');
 assert.ok(html.includes('finding-data-explanation'),f.id+' missing below-data explanation');
 assert.ok(html.includes(`data-research-finding="${f.id}"`),f.id+' missing context');
 assert.ok(!html.includes('finding-source-links'),f.id+' source chips remain');
 assert.ok(!html.includes('How to read'),f.id+' tutorial heading remains');
 assert.ok(html.includes(f.limitation_en),f.id+' missing limitation');
 assert.ok(html.indexOf('finding-key-metrics')>html.indexOf('</header>'),f.id+' metrics must follow the evidence');
 if(f.id==='F11')assert.ok(html.includes('8.5 percentage points'));
 assert.ok(!/\bNaN\b|undefined|Infinity/.test(html),f.id+' invalid rendered value');
 assert.ok(/<table|evidence-bars|comparison-bars|architecture-comparison-grid/.test(html),f.id+' missing evidence');
}
c.location.hash='#key-findings';
const approved=['F01','F07','F09','F14','F22','F26','F30','F49','F50','F51','F52'];
assert.deepEqual(data.published_ids,approved);
assert.deepEqual(data.homepage_ids,approved);
const homepage=vm.runInContext('coreFindings(true)',c);
const standalone=vm.runInContext('coreFindings()',c);
for (const findingsPage of [homepage, standalone]) {
 assert.match(findingsPage, /<ol class="selected-findings"><li>/);
 assert.equal((findingsPage.match(/class="selected-finding-link"/g)||[]).length,approved.length);
 assert.equal((findingsPage.match(/<li>/g)||[]).length,approved.length);
 assert.doesNotMatch(findingsPage, /measure=group-size/);
 assert.doesNotMatch(findingsPage, /finding-row-tag|data-finding-category/);
}
assert.ok(!homepage.includes('All findings'));
assert.ok(!homepage.includes('home-finding-search'));
for(const id of data.homepage_ids.filter(id=>!data.findings.find(f=>f.id===id).results_topic))assert.ok(homepage.includes(id==='F30'?'#future-directions?direction=creativity':"measure="+encodeURIComponent(data.findings.find(f=>f.id===id).measure)));
assert.ok(!homepage.includes('data-finding-measure='));
assert.ok(!homepage.includes('class="finding-category-tag"'));
assert.ok(!homepage.includes('finding-category-nav'));
assert.ok(!homepage.includes('finding-data-explanation'));
assert.ok(!homepage.includes('finding-information-definitions'));
assert.ok(!fs.existsSync('key-findings-zh.html'),'the Chinese companion page must stay removed');
assert.match(homepage,/measure=stage-profile"/);
assert.match(homepage,/measure=information"/);
assert.ok(homepage.indexOf('measure=stage-profile')<homepage.indexOf('measure=information'));
for(const id of ['F03','F05','F24','F25','F33','F36','F43','F13','F19','F35','F16','F17','F32'])assert.ok(!homepage.includes('finding='+id));
assert.ok(!homepage.includes('Judging six capabilities'),'F44 must stay unpublished');
assert.ok(homepage.includes('widen as the interaction continues'),'F14 must render');
assert.equal(vm.runInContext('findingsIndex()',c),standalone);
assert.match(vm.runInContext("findingsCards('', 'F22')",c),/Models perform well.*similar styles/);
assert.match(vm.runInContext("findingsCards('', 'no matching phrase xyz')",c),/No findings match/);
for(const id of ['F43','F44','F45','F46','F47','F48'])assert.ok(ids.has(id));
assert.equal(c.extra.simulated_users.length,11);
assert.equal(c.extra.prose_scores.length,10);

const deltas=c.extra.prose_scores.map((v,i)=>v-c.published.models[i].composite);
assert.equal(deltas.filter(v=>v<0).length,9);
assert.ok(Math.abs(deltas.reduce((sum,v)=>sum+Math.abs(v),0)/10-0.0124)<1e-10);
const span=values=>Math.max(...values)-Math.min(...values);
assert.ok(Math.abs(span(c.published.models.map(m=>m.duration.adaptive))-0.223)<1e-10);
assert.ok(Math.abs(span(c.published.models.map(m=>m.duration.fixed[2]))-0.267)<1e-10);

console.log(`${approved.length} latest reviewed findings render without categories; 40 existing evidence routes remain valid; list order, review states, key metrics and original destinations verified.`);

c.location.hash='#comparisons?measure=pairings&finding=F19';
vm.runInContext("mainComparisonMeasure='pairings'",c);
const reversal=vm.runInContext('findingsMeasureContent(mainComparisonMeasure)',c);
assert.ok(reversal.includes('0.394')&&reversal.includes('0.510'));
assert.ok(!reversal.includes('39.4%')&&!reversal.includes('51.0%'));

// Every evidence panel has one manuscript destination, including archived links.
const groups=vm.runInContext('mainComparisonGroups',c);
assert.deepEqual(Array.from(groups,g=>g.section),['4.1','4.2','4.3','4.4','5.1','5.2','5.3','5.4','5.5','5.6']);
const measures=Array.from(groups,g=>Array.from(g.items,i=>i[0])).flat();
assert.equal(new Set(measures).size,measures.length,'Each measure belongs to exactly one section');
const destination=id=>groups.find(g=>g.items.some(i=>i[0]===id));
for(const id of ['repeats','pass-sd','judges','judge-families'])assert.equal(destination(id).section,'4.4');
assert.equal(destination('group-size').section,'5.3');
assert.equal(destination('scenario-coverage').section,'4.1');
assert.equal(destination('question-vs-agency').section,'5.3');
assert.equal(destination('human-audit').section,'4.4');
assert.equal(destination('evaluation-cost').section,'5.6');
assert.equal(destination('reconstruction-ablation').section,'4.4');
assert.equal(destination('scene-revision').section,'4.4');
assert.equal(destination('behavior-profile').section,'5.2');
assert.equal(destination('case-trajectories').section,'5.4');
assert.equal(destination('creative-breakthroughs').section,'5.5');
assert.equal(destination('role-probes').subsections.find(sub=>sub.items.includes('role-probes')).section,'4.4.3');
c.atlasMobileScores=()=>'';
for(const group of groups){
 for(const [id] of group.items){
  c.location.hash='#comparisons?measure='+id;
  c.measureToTest=id;
  vm.runInContext('mainComparisonMeasure=measureToTest',c);
  const panel=vm.runInContext('mainComparisonContent()',c);
  assert.ok(panel.length>0,id+' empty panel');
  assert.ok(!/\bNaN\b|undefined|Infinity/.test(panel),id+' invalid panel');
 }
}
console.log(`${measures.length} measures render in the requested paper hierarchy; main-result sensitivity and nested robustness destinations verified.`);

for (const id of ['F49','F50','F51','F52']) {
 const finding=data.findings.find(f=>f.id===id);
 assert.ok(homepage.includes('topic='+finding.results_topic+'&focus='+finding.results_card));
}
assert.equal(c.published.agents.length,36);
assert.equal(c.published.agents.filter(r=>r.architecture==='Claude Code').length,3);
assert.equal(c.published.architecture_gains.length,4);
assert.deepEqual(Array.from(c.published.experiment_update.ablation,r=>r[1]),[.921,.826,.862,.758]);
assert.equal(c.published.experiment_update.dimensions.length,26);
assert.equal(c.published.experiment_update.encoding[3][1],.3632);
assert.ok(!JSON.stringify(c.published).includes('Cognizer'));
console.log('New manuscript data: matched harnesses, online ablations, representation fingerprints and focused findings verified.');

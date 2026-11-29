import fs from 'node:fs';
import assert from 'node:assert/strict';

const publication=JSON.parse(fs.readFileSync('data/paper-results.json','utf8'));
const data=publication.phenomena_update;
assert.equal(data.model_order.length,11);
assert.equal(new Set(data.model_order).size,11);
assert.equal(data.model_order[3],'qwen4');
assert.equal(data.archetypes.length,27);
for(const row of data.archetypes){
 assert.equal(row.scores.length,11);
 assert.ok(row.scores.every(value=>Number.isFinite(value)&&value>=0&&value<=1));
}
assert.equal(data.archetypes[0].scores[3],.686);
assert.equal(data.archetypes[26].scores[3],.476);
assert.equal(data.personas.length,11);
assert.equal(data.persona_identification.assistant,52.2);
assert.equal(data.persona_identification.user,44.8);
assert.equal(data.persona_identification.assignments_per_role,297);
for(const matrix of [data.assistant_matrix,data.user_matrix]){
 assert.equal(matrix.length,11);
 for(const row of matrix){assert.equal(row.length,11);assert.ok(row.every(value=>Number.isFinite(value)&&value>=0&&value<=1));}
}
assert.equal(data.assistant_matrix[3][3],.555);
assert.equal(data.assistant_matrix[4][3],.581);
assert.equal(data.user_matrix[3][3],.715);
assert.equal(data.user_profiles[3].composite,.718);
assert.equal(data.behavior[3].fabrication,.154);
for(const row of data.dynamics){
 assert.equal(row.scores.length,5);assert.equal(row.interest.length,5);assert.equal(row.reach.length,5);
 assert.equal(row.reach[0],100);assert.ok(row.mean_turns>0);
}
assert.equal(data.dynamics[3].interest[4],.350);
assert.equal(data.dynamics[3].reach[4],26);
assert.equal(data.lcgd[8].rate,31.3);
assert.equal(data.outcomes[3].initial_goal,70.7);
assert.equal(data.creativity[0].deepseek_harness,1.2);
assert.equal(data.creativity.filter(row=>row.claude_code!==null).length,3);
for(const key of ['calls','input','output'])assert.equal(data.cost_components.reduce((sum,row)=>sum+row[key],0),data.cost_total[key]);
assert.equal(data.cost_total.calls,19);
assert.equal(data.cost_total.input+data.cost_total.output,149960);
assert.equal(data.cost_total.latency,117);
assert.equal(data.cost_quality[3][4],.096);
assert.equal(data.cost_quality[3][3],.991);
console.log('Phenomena tables verified: author-provided model order, 27 archetypes, 242 pairing scores, persona matching, trajectories, CE and cost totals.');

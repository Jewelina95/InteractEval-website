import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const context=vm.createContext({window:{},document:{readyState:'loading',addEventListener(){}}});
vm.runInContext(fs.readFileSync('model-identity.js','utf8'),context);
const identity=context.window.ModelIdentity;
for(const name of identity.names){
 const html=identity.render(name);
 assert.equal((html.match(/<img /g)||[]).length,1,name);
 assert.ok(html.includes('data-model="'+name+'"'),name);
 const src=html.match(/src="\.\/([^\"]+)"/)?.[1];
 assert.ok(src&&fs.statSync(src).size>0,name+' icon asset');
}
assert.ok(identity.render('qwen4').includes('Qwen4-Max'));
assert.ok(identity.render('claude-opus-5.5').includes('Claude Opus 5.5'));
for(let i=0;i<4;i++){
 const html=identity.text('User: Claude Opus 5; Assistant: Qwen3.8-27B.');
 assert.equal((html.match(/<img /g)||[]).length,2,'Repeated formatting preserves both identities');
}
assert.equal(identity.text('Unrecognized model'), 'Unrecognized model');
assert.ok(identity.text('<script>alert(1)</script>').includes('&lt;script&gt;'));
assert.ok(!identity.text('Claude Opus 5.5').includes('data-model="Claude Opus 5"'));
console.log('Shared model identities verified: canonical names, provider assets, aliases, repeat formatting, and escaped prose.');

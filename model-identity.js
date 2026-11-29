'use strict';

// One identity registry serves tables, prose, pickers, and the legacy evidence views.
window.ModelIdentity = (() => {
  const records = [
    ['Claude Opus 5.5','claude.svg',['claude-opus-5.5']],
    ['GPT-6 Astra','openai.svg',['gpt-6-astra']],
    ['Claude Fable 5.1','claude.svg',['claude-fable-5.1']],
    ['Qwen4-Max','qwen-model.svg',['qwen4','qwen4-max','Qwen4 Max']],
    ['Claude Opus 5','claude.svg',['claude-opus-5']],
    ['GPT-5.6 Sol','openai.svg',['gpt-5.6-sol']],
    ['Qwen3.8-Max','qwen-model.svg',['qwen3.8-max','Qwen3.8 Max']],
    ['Gemini 3.8 Flash','gemini.png',['gemini-3.8-flash']],
    ['Gemini 3.8 Pro','gemini.png',['gemini-3.8-pro']],
    ['DeepSeek-V4-Pro','deepseek-product.svg',['deepseek-v4-pro','DeepSeek V4 Pro']],
    ['Kimi K3','kimi.png',['kimi-k3']],
    ['GLM-5.3-Flash','glm.svg',['glm-5.3-flash']],
    ['Qwen3.8-27B','qwen-model.svg',['qwen3.8-27b']],
    ['Qwen3.5-35B-A3B','qwen-model.svg',['qwen3.5-35b-a3b']],
    ['Gemma 4 31B','google.svg',['gemma-4-31b','gemma-4 31b']]
  ];
  const aliases = new Map(records.flatMap(record => [record[0],...record[2]].map(name => [name.toLowerCase(),record])));
  const escape = value => String(value).replace(/[&<>"']/g,character=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const regexEscape = value => value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const pattern = new RegExp('(?<![\\w-])(?:'+[...aliases.keys()].sort((a,b)=>b.length-a.length).map(regexEscape).join('|')+')(?![\\w-])','gi');
  function render(name, inline=false) {
    const record=aliases.get(String(name).toLowerCase());
    if(!record)return escape(name);
    return '<span class="model-label'+(inline?' model-label--inline':'')+'" data-model="'+escape(record[0])+'"><img src="./assets/providers/'+record[1]+'" alt="" width="18" height="18" loading="lazy" decoding="async"><span>'+escape(record[0])+'</span></span>';
  }
  function text(value) {
    pattern.lastIndex=0;
    const source=String(value);let previous=0,html='';
    for(const match of source.matchAll(pattern)){
      html+=escape(source.slice(previous,match.index))+render(match[0],true);
      previous=match.index+match[0].length;
    }
    return html+escape(source.slice(previous));
  }
  function decorate(root) {
    if(!root)return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];
    while(walker.nextNode()){
      const node=walker.currentNode,parent=node.parentElement;
      if(!parent||parent.closest('script,style,svg,textarea,select,option,[contenteditable],.model-label,.model-identity,.future-model,.agent-base-name'))continue;
      if(parent.querySelector(':scope > img[src*="/providers/"]'))continue;
      pattern.lastIndex=0;
      if(pattern.test(node.nodeValue))nodes.push(node);
    }
    for(const node of nodes){
      const template=document.createElement('template');template.innerHTML=text(node.nodeValue);
      node.replaceWith(template.content);
    }
  }
  function observe() {
    if(!document.body||!('MutationObserver' in window))return;
    const pending=new Set();let scheduled=false;
    const observer=new MutationObserver(mutations=>{
      for(const mutation of mutations)for(const node of mutation.addedNodes){
        const element=node.nodeType===Node.TEXT_NODE?node.parentElement:node;
        if(!(element instanceof HTMLElement)||element.closest('.model-label,script,style,svg,select,option'))continue;
        pattern.lastIndex=0;
        if(pattern.test(element.textContent))pending.add(element);
      }
      if(!pending.size||scheduled)return;
      scheduled=true;
      requestAnimationFrame(()=>{scheduled=false;for(const element of pending)if(element.isConnected)decorate(element);pending.clear();});
    });
    observer.observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observe,{once:true});else observe();
  return {render,text,decorate,names:records.map(record=>record[0])};
})();

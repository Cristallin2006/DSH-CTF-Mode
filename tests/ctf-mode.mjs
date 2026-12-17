import assert from 'node:assert/strict';
import {CtfMode} from '../plugins/ctf-mode/core.mjs';
import {HookReadiness} from '../plugins/analysis-hooks-sandbox/hook-readiness.mjs';

const agent=id=>({id,session:{header:{id,cwd:'/fixture'},surface:{nodes:[]},eventAt:()=>undefined}});
const a=agent('a'),b=agent('b'),child={session:{header:{id:'child',cwd:'/fixture',origin:'subagent',parentSession:'a'}}};
const hook=new HookReadiness();
hook.record({session_id:'a',hook_event_name:'PreToolUse'},true);assert.equal(hook.get('a').ready,false);
hook.record({session_id:'a',hook_event_name:'SessionStart'},true);assert.equal(hook.get('a').ready,true);
assert.equal(hook.get('b').ready,false);
const bodies=new Map(['ctf-mode','analysis-session','analysis-orchestration','ctf-misc'].map(name=>[name,'Complete body '+name]));
let invisible=null,run=null,calls=[],warnings=[],sequence=0;
const ctx={logger:{warn:t=>warnings.push(t)},tools:{get:name=>['skill','dsh_ctf'].includes(name)?{}:null},skills:{
  list:async()=>[...bodies.keys()].map(name=>({name,invocation:{modelInvocable:name!==invisible}})),
  get:async(name,lookup)=>{assert.equal(lookup.scope,a);calls.push(name);return {name,content:bodies.get(name),invocation:{modelInvocable:name!==invisible},resourceBase:{kind:'directory',path:'/fixture/'+name}};}
}};
const createUserMessage=({content,source})=>({id:'fixture-user-'+(++sequence),role:'user',content,source});
const dependencies={renderSkillContent:skill=>skill.content,createUserMessage,health:async who=>({ok:true,hook_session:hook.get(who.session.header.id)}),
  orchestrationHealth:async()=>({ok:true,current_run:run}),
  policy:async(skill,selected)=>({references:[...new Set([...skill.name==='ctf-misc'?['references/core.md']:[],...selected])]}),
  read:async(root,relative)=>({content:'Complete required reference '+relative,sha256:'fixture-hash',bytes:80})};
const mode=new CtfMode(ctx,dependencies);
const tool=(name,args={})=>mode.preTool({agent:a,name,arguments:args});
const prepare=async()=>{await mode.prepare(a,new AbortController().signal);return mode.state(a).prepared;};
const enter=async(decision={kind:'continue',messages:[]})=>mode.enterStep(a,decision,new AbortController().signal);
const select=(selected='solo')=>mode.select(a,{mode:selected,reason:'Fixture task structure requires this role',skill_plan:{required:[{name:'ctf-misc',reason:'Fixture attachment',references:['references/extra.md']}]}});
const delivered=message=>(message.source?.kind==='ctf-mode'&&message.content?.some(b=>b.type==='text'&&b.text.includes('DSH CTF preset')));

// Native subagent children are excluded; a main fork's identity is covered by the CTF UI unit test.
assert.equal((await mode.enterStep(child,{kind:'continue',messages:[]},new AbortController().signal)).messages.length,0);

const bootstrap=await prepare();
assert.equal(bootstrap.state,'prepared');assert(bootstrap.text.includes(bodies.get('ctf-mode')));assert(bootstrap.text.includes(bodies.get('analysis-session')));
assert.equal(calls.length,2);assert.equal(mode.status(a).mode,'selection_required');assert.equal((await tool('bash')).kind,'deny');
assert.equal(await tool('dsh_ctf'),null);assert.equal(await tool('analysis_session',{action:'health'}),null);
assert.equal((await tool('observe')).kind,'deny','Tools remain blocked until the CTF materials are admitted for the step');
const first=await enter();assert(first.messages.some(delivered));assert.equal(mode.status(a).delivery,'delivered');
assert.equal(mode.status(a).verified,true);assert.equal(mode.state(a).prepared.state,'delivered');
assert.equal((await tool('bash')).kind,'deny','Solo/orchestrated route selection is still required');
assert.equal(mode.status(b).mode,'selection_required');
await assert.rejects(mode.select(child,{mode:'solo'}),/main session/);

await select();assert.equal((await tool('bash')).kind,'deny','A new selection must be host-delivered before execution');
const solo=await enter();assert(solo.messages.some(delivered));const soloText=mode.state(a).prepared.text;
assert(soloText.includes('Complete required reference references/core.md'));assert(soloText.includes('Complete required reference references/extra.md'));
assert.equal(await tool('bash'),null);assert.equal((await tool('dsh_orchestration',{action:'enable'})).kind,'deny');assert.equal((await tool('subagent')).kind,'deny');
assert.equal((await mode.enterStep(child,{kind:'continue',messages:[]},new AbortController().signal)).messages.length,0);
assert.equal(await mode.preTool({agent:child,name:'bash'}),null);
await assert.rejects(mode.select(child,{mode:'solo'}),/main session/);

// A changed selection or specialist body is re-delivered; changing only cached text is not a new selection.
bodies.set('ctf-misc','Changed current specialist body');assert.equal(await tool('bash'),null,'An unchanged admission remains bound to the earlier delivery');
await select();const changed=await enter();assert(changed.messages.some(delivered));assert(mode.state(a).prepared.text.includes('Changed current specialist body'));

// Hook readiness is checked when a fresh selection is prepared and on every tool call.
await select();hook.record({session_id:'a',hook_event_name:'PostToolUse'},false,'write failed');assert.equal((await tool('bash')).kind,'deny');
await assert.rejects(enter(),/hook receipt/);
hook.record({session_id:'a',hook_event_name:'PostToolUse'},true);await enter();assert.equal(await tool('bash'),null);

// Missing and oversized specialist material blocks the step without manufacturing delivery.
invisible='ctf-misc';await select();await assert.rejects(enter(),/Required CTF skill unavailable: ctf-misc/);assert.equal(mode.status(a).verified,false);
invisible=null;bodies.set('ctf-misc','x'.repeat(70000));await select();await assert.rejects(enter(),/exceeds 64 KiB/);
bodies.set('ctf-misc','Restored specialist');await select();await enter();assert(mode.state(a).prepared.text.includes('Restored specialist'));

// Coordinator route and its tool boundary; it must not switch away from an active run.
await select('orchestrated');await enter();assert(mode.state(a).prepared.text.includes(bodies.get('analysis-orchestration')));
assert.equal((await tool('bash')).kind,'deny');assert.equal(await tool('dsh_orchestration',{action:'enable'}),null);
run={task:'fixture-task',state:'paused',unsettled:true};await assert.rejects(select('solo'),/Disable\/drain/);assert.equal(mode.status(a).mode,'orchestrated');
run=null;await select('solo');await enter();assert.equal(await tool('bash'),null);
await assert.rejects(mode.select(a,{mode:'solo',reason:'No plan'}),/skill_plan/);
const pinned=new CtfMode(ctx,{...dependencies,mode:'solo'});await assert.rejects(pinned.select(a,{mode:'orchestrated',reason:'Fixture',skill_plan:{required:[],none_reason:'Fixture planning'}}),/pins/);
mode.forget(a);assert.equal(mode.status(a).mode,'selection_required');hook.forget('a');assert.equal(hook.get('a').ready,false);
assert(warnings.length>0);
console.log(JSON.stringify({ok:true,checks:['full bootstrap without model skill calls','per-session hook and route receipts','selection and next-step delivery admission','required specialist references','missing/oversized material blocks without delivery','solo/orchestrated tool boundaries','safe mode switch without implicit cancellation','native child exclusion; main fork identity is covered by the CTF UI unit','profile pinning and reload reset'],externalModelCalls:0,externalTargetRequests:0}));

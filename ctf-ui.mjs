import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import {dshImport} from './plugins/native-deps.mjs';
import {CtfUiController} from './plugins/ctf-ui/controller.mjs';
const {TypertRemoteService,Remote,RemoteError}=await dshImport('@deepseek-ai/dsh-typert-protocol');
const initializers=[];
const preferences=['auto','solo','orchestrated'];
let configuredSettings=null;
function fileSettings(file){
  const read=()=>{
    try{const value=JSON.parse(fs.readFileSync(file,'utf8'));return {defaultPreference:preferences.includes(value?.defaultPreference)?value.defaultPreference:'auto'};}
    catch{return {defaultPreference:'auto'};}
  };
  return {
    get:read,
    async update(patch){
      const next={...read(),...patch};
      if(!preferences.includes(next.defaultPreference))throw Error('Invalid CTF default preference');
      await fs.promises.mkdir(path.dirname(file),{recursive:true,mode:0o700});
      const tmp=file+'.'+process.pid+'.'+randomUUID()+'.tmp';
      await fs.promises.writeFile(tmp,JSON.stringify(next)+'\n',{mode:0o600});
      await fs.promises.rename(tmp,file);
    }
  };
}
export const name='dsh-ctf-ui';
export const inject=['agents','agentPresets','typertGateway'];
class CtfUi extends TypertRemoteService{
  constructor(ctx){
    super(ctx,'ctfUi');
    if(!configuredSettings)throw Error('CTF UI settings were not configured');
    this.controller=new CtfUiController({getAgent:id=>ctx.agents.get(id),presetOf:agent=>ctx.agentPresets.composedPreset(agent.ctx),settings:configuredSettings});
  }
  async status(request){try{return await this.controller.status(request);}catch(error){throw failure(error);}}
  async change(request){try{return await this.controller.change(request);}catch(error){throw failure(error);}}
  async defaults(request){try{return await this.controller.defaults(request);}catch(error){throw failure(error);}}
  async saveDefaults(request){try{return await this.controller.saveDefaults(request);}catch(error){throw failure(error);}}
}
function failure(error){return new RemoteError('gateway/bad-request',String(error.message).slice(0,500),{});}
// Source-mode Remote metadata. Mark once on the prototype before any service instance
// is constructed; each marker initializer captures only the prototype method identity.
for(const method of ['status','change','defaults','saveDefaults'])Remote(CtfUi.prototype[method],{kind:'method',name:method,static:false,private:false,addInitializer:init=>initializers.push(init)});
for(const init of initializers)init.call(Object.create(CtfUi.prototype));
export function apply(ctx,config={}){
  const home=process.env.DSH_HOME||path.join(os.homedir(),'.dsh');
  const stateRoot=config.stateRoot||process.env.DSH_ANALYSIS_STATE||path.join(home,'analysis-state');
  configuredSettings=fileSettings(path.join(stateRoot,'ctf-ui-settings.json'));
  ctx.plugin(CtfUi);
}

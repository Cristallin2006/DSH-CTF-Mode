import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {dshImport} from './plugins/native-deps.mjs';

export const name='ctf-mode-package-skills';
export const inject=['skills'];
const skillFilesystem=await dshImport('@deepseek-ai/dsh-skill-filesystem');
const packageRoot=path.dirname(fileURLToPath(import.meta.url));

export function apply(ctx,config={}){
  return skillFilesystem.apply(ctx,{providerName:config.providerName??'ctf-mode-package',includeDefaultRoots:false,customSkillDirs:[path.join(packageRoot,'skills')]});
}

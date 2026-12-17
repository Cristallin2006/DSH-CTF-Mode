import path from 'node:path';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';

/** Resolve a package shipped with DSH, first through the host's peer lookup and then through the legacy install prefix. */
export async function dshImport(name){
  try{return await import(name);}
  catch(error){
    try{
      const root=process.env.DSH_NATIVE_PACKAGE_ROOT??'/opt/node24/lib/node_modules/@deepseek-ai/dsh';
      const req=createRequire(path.join(root,'package.json'));
      return await import(pathToFileURL(req.resolve(name)).href);
    }catch{throw error;}
  }
}

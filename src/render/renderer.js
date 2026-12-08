import * as T from 'three/webgpu';

export async function initRenderer(forceWebGL=false) {
  const attempts=forceWebGL?[true]:[false,true];
  let lastError;
  for(const fallback of attempts){
    let renderer;
    try{
      renderer=new T.WebGPURenderer({antialias:true,powerPreference:'high-performance',forceWebGL:fallback});
      await renderer.init();
      return {renderer,backend:renderer.backend?.isWebGPUBackend?'WEBGPU':'WEBGL2'};
    }catch(error){
      lastError=error;
      try{renderer?.dispose()}catch{}
    }
  }
  throw new Error('No usable graphics backend: '+String(lastError?.message||lastError));
}

import{qN as g,qS as j,KC as v,KD as F,Iv as h,tg as C,h7 as O,nd as P,I5 as q}from"./chunk-D43mOyL4.js";import"./chunk-BgEghZ3u.js";/* empty css              *//* empty css              *//* empty css              *//* empty css              *//* empty css              */function p(r){const{options:e,value:t}=r;return typeof e[t]=="number"}function b(r){let e="";for(const t in r){const o=r[t];if(typeof o=="boolean")o&&(e+=`#define ${t}
`);else if(typeof o=="number")e+=`#define ${t} ${o.toFixed()}
`;else if(typeof o=="object")if(p(o)){const{value:n,options:i,namespace:f}=o,s=f?`${f}_`:"";for(const a in i)e+=`#define ${s}${a} ${i[a].toFixed()}
`;e+=`#define ${t} ${s}${n}
`}else{const n=o.options;let i=0;for(const f in n)e+=`#define ${n[f]} ${(i++).toFixed()}
`;e+=`#define ${t} ${n[o.value]}
`}}return e}export{g as BufferObject,j as FramebufferObject,v as Program,F as ProgramCache,h as Renderbuffer,C as ShaderCompiler,O as Texture,P as VertexArrayObject,q as createProgram,b as glslifyDefineMap};

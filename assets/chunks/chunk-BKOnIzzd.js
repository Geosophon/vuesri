import{t as e}from"./chunk-BKJ2lt9V.js";import{t}from"./chunk-CH8feHcf.js";import{n,t as r}from"./chunk-DqTPhsG4.js";import{n as i}from"./chunk-ESansrKa.js";import{t as a}from"./chunk-DC0S6USI.js";import{t as o}from"./chunk-Dwh2LojS.js";var s=255,c=1/255;function l(s){let l=new o,{fragment:u}=l;l.include(e),l.include(t),l.include(n),u.uniforms.add(new r(`shadowMap`,e=>e.shadowMap.depthTexture),new a(`depthMap`,e=>e.depth?.attachment)),u.constants.add(`sampleValue`,`float`,c);let d=s.index===1?`vec2`:`float`;return l.outputs.add(`sampleCount`,d),u.main.add(i`
    sampleCount = ${d}(0.0);

    vec3 uvzShadow = calculateUVZShadowFromDepth(uv, textureSize(shadowMap,0), depthMap);
    if (uvzShadow.z < 0.0) {
      return;
    }

    // The shadow map sampler returns a value between 0 and 1, we take the midpoint as we count discrete samples
    bool shadow = readShadowMapUVZ(uvzShadow, shadowMap) > 0.5;

    if (shadow) {
      sampleCount = ${d}(sampleValue); // Add 1 to the sample count
    }
  `),l}var u=Object.freeze(Object.defineProperty({__proto__:null,ShadowCastMaxSamples:255,build:l},Symbol.toStringTag,{value:`Module`}));export{s as n,u as r,l as t};
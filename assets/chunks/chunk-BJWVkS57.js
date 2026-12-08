import{a as e,r as t}from"./chunk-DIOQknMY.js";import{a as n}from"./chunk-DmVmO6Ar.js";import{n as r,t as i}from"./chunk-ESansrKa.js";import{a}from"./chunk-BXF6O_lN.js";import{t as o}from"./chunk-DUSMde2f.js";import{t as s}from"./chunk-DLMC9Zqj.js";import{t as c}from"./chunk-CgL-YbRE.js";import{t as l}from"./chunk-VEhoyFPy.js";import"./chunk-XZJ-8n06.js";import{t as u}from"./chunk-DJF1A2qH.js";function d({normalTexture:e,metallicRoughnessTexture:r,metallicFactor:i,roughnessFactor:a,emissiveTexture:o,emissiveFactor:s,occlusionTexture:c}){return e==null&&r==null&&o==null&&(s==null||n(s,t))&&c==null&&(a==null||a===1)&&(i==null||i===1)}function f({normalTexture:e,metallicRoughnessTexture:r,metallicFactor:i,roughnessFactor:a,emissiveTexture:o,emissiveFactor:s,occlusionTexture:c}){return e==null&&r==null&&o==null&&(s==null||n(s,t))&&c==null&&(a==null||a===1)&&(i==null||i===1||i===0)}var p=e(1,1,.5),m=e(0,.6,.2),h=e(0,1,.2);function g(e,t){let n=t.pbrMode,u=e.fragment;if(n!==2&&n!==0&&n!==1)return void u.code.add(r`void applyPBRFactors() {}`);if(n===0)return void u.code.add(r`void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);if(n===2)return void u.code.add(r`vec3 mrr = vec3(0.0, 0.6, 0.2);
float occlusion = 1.0;
void applyPBRFactors() {}
float getBakedOcclusion() { return 1.0; }`);let{hasMetallicRoughnessTexture:d,hasMetallicRoughnessTextureTransform:f,hasOcclusionTexture:p,hasOcclusionTextureTransform:m,bindType:h}=t;(d||p)&&e.include(a,t),u.code.add(r`vec3 mrr;
float occlusion;`),d&&u.uniforms.add(h===1?new l(`texMetallicRoughness`,e=>e.textureMetallicRoughness):new c(`texMetallicRoughness`,e=>e.textureMetallicRoughness)),p&&u.uniforms.add(h===1?new l(`texOcclusion`,e=>e.textureOcclusion):new c(`texOcclusion`,e=>e.textureOcclusion)),u.uniforms.add(h===1?new s(`mrrFactors`,e=>e.mrrFactors):new o(`mrrFactors`,e=>e.mrrFactors)),u.code.add(r`
    ${i(d,r`void applyMetallicRoughness(vec2 uv) {
            vec3 metallicRoughness = textureLookup(texMetallicRoughness, uv).rgb;
            mrr[0] *= metallicRoughness.b;
            mrr[1] *= metallicRoughness.g;
          }`)}

    ${i(p,`void applyOcclusion(vec2 uv) { occlusion *= textureLookup(texOcclusion, uv).r; }`)}

    float getBakedOcclusion() {
      return ${p?`occlusion`:`1.0`};
    }

    void applyPBRFactors() {
      mrr = mrrFactors;
      occlusion = 1.0;

      ${i(d,`applyMetallicRoughness(${f?`metallicRoughnessUV`:`vuv0`});`)}
      ${i(p,`applyOcclusion(${m?`occlusionUV`:`vuv0`});`)}
    }
  `)}function _(e,t){t.snowCover&&(e.uniforms.add(new u(`snowCover`,e=>e.snowCover)).code.add(r`float getSnow(vec3 normal, vec3 groundNormal) {
return smoothstep(0.5, 0.55, dot(normal, groundNormal)) * snowCover;
}
float getRealisticTreeSnow(vec3 faceNormal, vec3 shadingNormal, vec3 groundNormal) {
float snow = min(1.0, smoothstep(0.5, 0.55, dot(faceNormal, groundNormal)) +
smoothstep(0.5, 0.55, dot(-faceNormal, groundNormal)) +
smoothstep(0.0, 0.1, dot(shadingNormal, groundNormal)));
return snow * snowCover;
}`),e.code.add(r`vec3 applySnowToMRR(vec3 mrr, float snow) {
return mix(mrr, vec3(0.0, 1.0, 0.04), snow);
}`))}export{f as a,m as i,g as n,h as o,d as r,p as s,_ as t};
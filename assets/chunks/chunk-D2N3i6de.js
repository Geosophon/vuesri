import{t as e}from"./chunk-DULUDkSR.js";import{t}from"./chunk-DJ3JXRFG.js";import{n}from"./chunk-ESansrKa.js";import{t as r}from"./chunk-vYGl7gzi.js";import{t as i}from"./chunk-XZJ-8n06.js";var a=class extends i{constructor(){super(...arguments),this.atmosphereC=1}};function o(i){i.include(r),i.uniforms.add(new t(`atmosphereC`,e=>e.atmosphereC),new e(`cameraPosition`,e=>e.camera.eye)),i.code.add(n`float getDistanceFalloff(float dist, vec3 rayDir, float weight) {
if(dist == -1.0){
dist = 0.055 * sphereIntersect(cameraPosition, rayDir, atmosphereC).y;
}
return (1.0 - exp(-dist * weight));
}`)}export{o as n,a as t};
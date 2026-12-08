import{E as e,I as t,g as n}from"./chunk-Dwf4lovv.js";import{i as r}from"./chunk-BiwnP2yY.js";import{c as i}from"./chunk-Caa_TWc6.js";import{n as a}from"./chunk-ESansrKa.js";import{t as o}from"./chunk-DIB5opl6.js";import{t as s}from"./chunk-DJ3JXRFG.js";import{t as c}from"./chunk-VEhoyFPy.js";import{t as l}from"./chunk-B1hC7ZJB.js";import{t as u}from"./chunk-DzjTQZpJ.js";import{r as d,t as f}from"./chunk-B8RSlmPw.js";import{t as p}from"./chunk-xFtJHufW.js";import{t as m}from"./chunk-rObPNRKO.js";function h(e,t){let{vertex:n,fragment:r}=e;n.uniforms.add(new u(`overlayTexOffset`,(e,t)=>b(e,t)),new u(`overlayTexScale`,(e,t)=>x(e,t))),r.constants.add(`overlayOpacity`,`float`,1),r.uniforms.add(new c(`ovColorTex`,(e,t)=>g(e,t))),y(e,t)}function g(e,t){return e.identifier===0&&i(e.output)?e.occludedGround?t.overlay?.allSourcesOccluders?t.overlay?.getTexture(1):t.overlay?.getTexture(4):t.overlay?.getTexture(1):e.identifier===0&&e.output===10?t.overlay?.getTexture(5):e.identifier===2?t.overlay?.getTexture(2):null}function _(e,t){let{vertex:n,fragment:r}=e,{output:i}=t;n.uniforms.add(new C(`overlayTexOffset`),new C(`overlayTexScale`)),r.uniforms.add(new s(`overlayOpacity`,e=>e.overlayOpacity)),i!==9&&r.uniforms.add(new c(`ovColorTex`,(e,t)=>t.overlay?.getTexture(e.overlayContent))),y(e,t)}function v(e,t){switch(e){case 0:case 1:return t.slot!==9||t.overlay?.allSourcesOccluders?0:4;case 2:case 3:return 0;case 9:return 2;case 4:case 6:case 7:case 8:return null;case 10:return 5}return null}function y(e,t){let n=t.pbrMode===3||t.pbrMode===4||t.pbrMode===6;n&&e.include(m,t);let{vertex:r,fragment:i,varyings:o}=e;o.add(`vtcOverlay`,`vec4`);let{output:s}=t,c=s===9;r.code.add(a`void setOverlayVTC(in vec2 uv) {
vtcOverlay = vec4(uv, uv) * overlayTexScale + overlayTexOffset;
}`),i.code.add(a`bool isValid(vec2 uv, vec2 dxdy) {
return (uv.x >= 0.0 + dxdy.x) && (uv.x <= 1.0 - dxdy.x) && (uv.y >= 0.0 + dxdy.y) && (uv.y <= 1.0 - dxdy.y);
}
vec4 getOverlayColor(sampler2D ov0Tex, vec4 texCoords) {
vec4 color0 = texture(ov0Tex, vec2(texCoords.x * 0.5, texCoords.y));
vec4 color1 = texture(ov0Tex, vec2(texCoords.z * 0.5 + 0.5, texCoords.w));
bool isValid0 = isValid(texCoords.xy, fwidth(texCoords.xy));
bool isValid1 = isValid(texCoords.zw, vec2(0.0, 0.0));
return mix(color1 * float(isValid1), color0, float(isValid0));
}`),c?i.uniforms.add(new p(`overlayHighlightTexture`,(e,t)=>t.overlay?.getTexture(2))).code.add(a`uvec2 getAllOverlayHighlightValuesEncoded() {
vec4 texCoords = vtcOverlay;
vec2 uvInner = texCoords.xy;
vec2 uvOuter = texCoords.zw;
bool isValidInner = isValid(uvInner, fwidth(uvInner));
bool isValidOuter = isValid(uvOuter, vec2(0.0, 0.0));
vec2 texelCoordInner = uvInner * vec2(0.5, 1.0);
vec2 texelCoordOuter = uvOuter * vec2(0.5, 1.0) + vec2(0.5,0.0);
vec2 texDim =  vec2(textureSize(overlayHighlightTexture, 0));
uvec2 texelValueInner = texelFetch(overlayHighlightTexture, ivec2(texelCoordInner * texDim), 0).rg;
uvec2 texelValueOuter = texelFetch(overlayHighlightTexture, ivec2(texelCoordOuter * texDim), 0).rg;
return
isValidInner ? texelValueInner :
isValidOuter ? texelValueOuter :
uvec2(0);
}`):(i.code.add(a`vec4 getCombinedOverlayColor() {
return overlayOpacity * getOverlayColor(ovColorTex, vtcOverlay);
}`),i.code.add(a`vec4 getOverlayColorTexel() {
vec4 texCoords = vtcOverlay;
vec2 texDim =  vec2(textureSize(ovColorTex, 0));
vec4 color0 = texelFetch(ovColorTex, ivec2(vec2(texCoords.x * 0.5, texCoords.y) * texDim), 0);
vec4 color1 = texelFetch(ovColorTex, ivec2(vec2(texCoords.z * 0.5 + 0.5, texCoords.w) * texDim), 0);
bool isValid0 = isValid(texCoords.xy, fwidth(texCoords.xy));
bool isValid1 = isValid(texCoords.zw, vec2(0.0, 0.0));
return mix(color1 * float(isValid1), color0, float(isValid0));
}`)),n&&(d(i),f(i),i.code.add(a`vec4 getOverlayWaterColor(vec4 maskInput, vec4 colorInput, vec3 vposEyeDir,
float shadow, vec3 localUp, mat3 tbn, vec3 position, vec3 positionWorld) {
vec3 n = normalize(tbn *  (2.0 * maskInput.rgb - vec3(1.0)));
vec3 v = vposEyeDir;
vec3 final = getSeaColor(n, v, mainLightDirection, colorInput.rgb, mainLightIntensity, localUp, 1.0 - shadow, maskInput.w, position, positionWorld);
return vec4(final, colorInput.w);
}`))}function b(r,i){let a=i.overlay?.overlays[0]?.extent;n(a)&&(S[0]=r.toMapSpace[0]/e(a)-a[0]/e(a),S[1]=r.toMapSpace[1]/t(a)-a[1]/t(a));let o=i.overlay?.overlays[1]?.extent;return n(o)&&(S[2]=r.toMapSpace[0]/e(o)-o[0]/e(o),S[3]=r.toMapSpace[1]/t(o)-o[1]/t(o)),S}function x(r,i){let a=i.overlay?.overlays[0]?.extent;n(a)&&(S[0]=r.toMapSpace[2]/e(a),S[1]=r.toMapSpace[3]/t(a));let o=i.overlay?.overlays[1]?.extent;return n(o)&&(S[2]=r.toMapSpace[2]/e(o),S[3]=r.toMapSpace[3]/t(o)),S}var S=r(),C=class extends o{constructor(e){super(e,`vec4`)}};function w(e,t){t.output===9&&(e.include(l,t),e.fragment.code.add(a`
    void calculateOcclusionAndOutputHighlight(uvec2 highlightToAdd) {
      uint levelBits = readLevelBits(highlightToAdd, highlightLevel);
      if ((levelBits & 1u) == 0u) discard;
      outputHighlight(isHighlightOccluded());
    }
  `))}export{h as i,v as n,_ as r,w as t};
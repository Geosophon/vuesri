import{C as e,S as t}from"./chunk-Dn6eDoiI.js";import{t as n}from"./chunk-E_FXCKxO.js";import{t as r}from"./chunk-semMtTSI.js";import{r as i}from"./chunk-DqTPhsG4.js";import{t as a}from"./chunk-CbdnB6Wj.js";import{n as o}from"./chunk-ESansrKa.js";import{t as s}from"./chunk-Ddmislnq.js";function c(e){e.include(i),l(e)}function l(n){n.fragment.include(r),n.include(a),n.fragment.uniforms.add(new s(`inverseViewMatrix`,({camera:n})=>t(u,e(u,n.viewMatrix,n.center)))).code.add(o`vec3 calculateUVZShadowAndPixelPosFromDepth(
in vec2 _uv,
ivec2 shadowMapSize,
in sampler2D _depthMap,
out vec4 currentPixelPos
) {
float depth = depthFromTexture(_depthMap, _uv);
if (depth >= 1.0 || depth <= 0.0) {
return invalidShadowmapUVZ;
}
float currentPixelDepth = linearizeDepth(depth);
currentPixelPos = vec4(reconstructPosition(gl_FragCoord.xy, currentPixelDepth), 1.0);
vec4 worldSpacePos = inverseViewMatrix * currentPixelPos;
float linearDepth = -currentPixelDepth;
return calculateUVZShadow(worldSpacePos.xyz, linearDepth, shadowMapSize);
}
vec3 calculateUVZShadowFromDepth(
in vec2 _uv,
ivec2 shadowMapSize,
in sampler2D _depthMap
) {
vec4 currentPixelPos;
return calculateUVZShadowAndPixelPosFromDepth(_uv, shadowMapSize, _depthMap, currentPixelPos);
}`)}var u=n();export{c as t};
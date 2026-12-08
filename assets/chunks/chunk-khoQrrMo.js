import{r as e}from"./chunk-B6tTkprt.js";import{n as t}from"./chunk-D0-3-NlA.js";import{a as n}from"./chunk-BXF6O_lN.js";import{t as r}from"./chunk-Diluiz4P.js";import{n as i}from"./chunk-ESansrKa.js";import{t as a}from"./chunk-Ch8OPB5m.js";import{t as o}from"./chunk-CgL-YbRE.js";import{t as s}from"./chunk-VEhoyFPy.js";function c(c,l){let u=c.fragment,{hasVertexTangents:d,doubleSidedMode:f,hasNormalTexture:p,textureCoordinateType:m,bindType:h,hasNormalTextureTransform:g}=l;d?(c.attributes.add(`tangent`,`vec4`),c.varyings.add(`vTangent`,`vec4`),f===2?u.code.add(i`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = gl_FrontFacing ? vTangent.w : -vTangent.w;
vec3 tangent = normalize(gl_FrontFacing ? vTangent.xyz : -vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`):u.code.add(i`mat3 computeTangentSpace(vec3 normal) {
float tangentHeadedness = vTangent.w;
vec3 tangent = normalize(vTangent.xyz);
vec3 bitangent = cross(normal, tangent) * tangentHeadedness;
return mat3(tangent, bitangent, normal);
}`)):u.code.add(i`mat3 computeTangentSpace(vec3 normal, vec3 pos, vec2 st) {
vec3 Q1 = dFdx(pos);
vec3 Q2 = dFdy(pos);
vec2 stx = dFdx(st);
vec2 sty = dFdy(st);
float det = stx.t * sty.s - sty.t * stx.s;
vec3 T = stx.t * Q2 - sty.t * Q1;
T = T - normal * dot(normal, T);
T *= inversesqrt(max(dot(T,T), 1.e-10));
vec3 B = sign(det) * cross(normal, T);
return mat3(T, B, normal);
}`),p&&m!==0&&(c.include(n,l),u.uniforms.add(h===1?new s(`normalTexture`,e=>e.textureNormal):new o(`normalTexture`,e=>e.textureNormal)),g&&(u.uniforms.add(new r(`scale`,e=>e.scale??t)),u.uniforms.add(new a(`normalTextureTransformMatrix`,t=>t.normalTextureTransformMatrix??e))),u.code.add(i`vec3 computeTextureNormal(mat3 tangentSpace, vec2 uv) {
vec3 rawNormal = textureLookup(normalTexture, uv).rgb * 2.0 - 1.0;`),g&&u.code.add(i`mat3 normalRotation = mat3(normalTextureTransformMatrix[0][0]/scale[0], normalTextureTransformMatrix[0][1]/scale[1], 0.0,
normalTextureTransformMatrix[1][0]/scale[0], normalTextureTransformMatrix[1][1]/scale[1], 0.0,
0.0, 0.0, 0.0 );
rawNormal.xy = (normalRotation * vec3(rawNormal.x, rawNormal.y, 1.0)).xy;`),u.code.add(i`return tangentSpace * rawNormal;
}`))}export{c as t};
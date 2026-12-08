import{O as e}from"./chunk-DmVmO6Ar.js";import{c as t}from"./chunk-DIOQknMY.js";import{d as n}from"./chunk-D4SPnUmQ.js";import{i as r}from"./chunk-BiwnP2yY.js";import{t as i}from"./chunk-DULUDkSR.js";import{t as a}from"./chunk-DM0zXvJF.js";import{n as o}from"./chunk-ESansrKa.js";function s(t,r){let s=t.fragment,u=r.lightingSphericalHarmonicsOrder===void 0?2:r.lightingSphericalHarmonicsOrder;u===0?(s.uniforms.add(new i(`lightingAmbientSH0`,({lighting:t})=>e(c,t.sh.r[0],t.sh.g[0],t.sh.b[0]))),s.code.add(o`vec3 calculateAmbientIrradiance(vec3 normal, float ambientOcclusion) {
vec3 ambientLight = 0.282095 * lightingAmbientSH0;
return ambientLight * (1.0 - ambientOcclusion);
}`)):u===1?(s.uniforms.add(new a(`lightingAmbientSH_R`,({lighting:e})=>n(l,e.sh.r[0],e.sh.r[1],e.sh.r[2],e.sh.r[3])),new a(`lightingAmbientSH_G`,({lighting:e})=>n(l,e.sh.g[0],e.sh.g[1],e.sh.g[2],e.sh.g[3])),new a(`lightingAmbientSH_B`,({lighting:e})=>n(l,e.sh.b[0],e.sh.b[1],e.sh.b[2],e.sh.b[3]))),s.code.add(o`vec3 calculateAmbientIrradiance(vec3 normal, float ambientOcclusion) {
vec4 sh0 = vec4(
0.282095,
0.488603 * normal.x,
0.488603 * normal.z,
0.488603 * normal.y
);
vec3 ambientLight = vec3(
dot(lightingAmbientSH_R, sh0),
dot(lightingAmbientSH_G, sh0),
dot(lightingAmbientSH_B, sh0)
);
return ambientLight * (1.0 - ambientOcclusion);
}`)):u===2&&(s.uniforms.add(new i(`lightingAmbientSH0`,({lighting:t})=>e(c,t.sh.r[0],t.sh.g[0],t.sh.b[0])),new a(`lightingAmbientSH_R1`,({lighting:e})=>n(l,e.sh.r[1],e.sh.r[2],e.sh.r[3],e.sh.r[4])),new a(`lightingAmbientSH_G1`,({lighting:e})=>n(l,e.sh.g[1],e.sh.g[2],e.sh.g[3],e.sh.g[4])),new a(`lightingAmbientSH_B1`,({lighting:e})=>n(l,e.sh.b[1],e.sh.b[2],e.sh.b[3],e.sh.b[4])),new a(`lightingAmbientSH_R2`,({lighting:e})=>n(l,e.sh.r[5],e.sh.r[6],e.sh.r[7],e.sh.r[8])),new a(`lightingAmbientSH_G2`,({lighting:e})=>n(l,e.sh.g[5],e.sh.g[6],e.sh.g[7],e.sh.g[8])),new a(`lightingAmbientSH_B2`,({lighting:e})=>n(l,e.sh.b[5],e.sh.b[6],e.sh.b[7],e.sh.b[8]))),s.code.add(o`vec3 calculateAmbientIrradiance(vec3 normal, float ambientOcclusion) {
vec3 ambientLight = 0.282095 * lightingAmbientSH0;
vec4 sh1 = vec4(
0.488603 * normal.x,
0.488603 * normal.z,
0.488603 * normal.y,
1.092548 * normal.x * normal.y
);
vec4 sh2 = vec4(
1.092548 * normal.y * normal.z,
0.315392 * (3.0 * normal.z * normal.z - 1.0),
1.092548 * normal.x * normal.z,
0.546274 * (normal.x * normal.x - normal.y * normal.y)
);
ambientLight += vec3(
dot(lightingAmbientSH_R1, sh1),
dot(lightingAmbientSH_G1, sh1),
dot(lightingAmbientSH_B1, sh1)
);
ambientLight += vec3(
dot(lightingAmbientSH_R2, sh2),
dot(lightingAmbientSH_G2, sh2),
dot(lightingAmbientSH_B2, sh2)
);
return ambientLight * (1.0 - ambientOcclusion);
}`),r.pbrMode!==1&&r.pbrMode!==2||s.code.add(o`const vec3 skyTransmittance = vec3(0.9, 0.9, 1.0);
vec3 calculateAmbientRadiance(float ambientOcclusion)
{
vec3 ambientLight = 1.2 * (0.282095 * lightingAmbientSH0) - 0.2;
return ambientLight *= (1.0 - ambientOcclusion) * skyTransmittance;
}`))}var c=t(),l=r();export{s as t};
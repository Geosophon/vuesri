import{q as e}from"./chunk-B59AcQUS.js";import{n as t}from"./chunk-ESansrKa.js";function n(n,r){switch(n.fragment.code.add(t`vec3 screenDerivativeNormal(vec3 positionView) {
return normalize(cross(dFdx(positionView), dFdy(positionView)));
}`),r.normalType){case 1:n.attributes.add(`normalCompressed`,`vec2`),n.vertex.code.add(t`vec3 decompressNormal(vec2 normal) {
float z = 1.0 - abs(normal.x) - abs(normal.y);
return vec3(normal + sign(normal) * min(z, 0.0), z);
}
vec3 normalModel() {
return decompressNormal(normalCompressed);
}`);break;case 0:n.attributes.add(`normal`,`vec3`),n.vertex.code.add(t`vec3 normalModel() {
return normal;
}`);break;default:e(r.normalType);case 2:case 3:}}export{n as t};
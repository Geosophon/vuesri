import{C as e}from"./chunk-Dn6eDoiI.js";import{t}from"./chunk-E_FXCKxO.js";import{N as n,O as r,i,y as a}from"./chunk-DmVmO6Ar.js";import{c as o,r as s}from"./chunk-DIOQknMY.js";import{t as c}from"./chunk-DUSMde2f.js";import{t as l}from"./chunk-DLMC9Zqj.js";import{n as u}from"./chunk-ESansrKa.js";import{t as d}from"./chunk-XZJ-8n06.js";var f=class extends d{constructor(e){super(),this.slicePlaneLocalOrigin=e}};function p(e,t){v(e,t,new l(`slicePlaneOrigin`,(e,n)=>S(t,e,n)),new l(`slicePlaneBasis1`,(e,n)=>C(t,e,n,n.slicePlane?.basis1)),new l(`slicePlaneBasis2`,(e,n)=>C(t,e,n,n.slicePlane?.basis2)))}function m(e,t){v(e,t,new c(`slicePlaneOrigin`,(e,n)=>S(t,e,n)),new c(`slicePlaneBasis1`,(e,n)=>C(t,e,n,n.slicePlane?.basis1)),new c(`slicePlaneBasis2`,(e,n)=>C(t,e,n,n.slicePlane?.basis2)))}function h(e,t){_(e,t,new c(`slicePlaneOrigin`,(e,n)=>S(t,e,n)),new c(`slicePlaneBasis1`,(e,n)=>C(t,e,n,n.slicePlane?.basis1)),new c(`slicePlaneBasis2`,(e,n)=>C(t,e,n,n.slicePlane?.basis2)))}var g=u`struct SliceFactors {
float front;
float side0;
float side1;
float side2;
float side3;
};
SliceFactors calculateSliceFactors(vec3 pos) {
vec3 rel = pos - slicePlaneOrigin;
vec3 slicePlaneNormal = -cross(slicePlaneBasis1, slicePlaneBasis2);
float slicePlaneW = -dot(slicePlaneNormal, slicePlaneOrigin);
float basis1Len2 = dot(slicePlaneBasis1, slicePlaneBasis1);
float basis2Len2 = dot(slicePlaneBasis2, slicePlaneBasis2);
float basis1Dot = dot(slicePlaneBasis1, rel);
float basis2Dot = dot(slicePlaneBasis2, rel);
return SliceFactors(
dot(slicePlaneNormal, pos) + slicePlaneW,
-basis1Dot - basis1Len2,
basis1Dot - basis1Len2,
-basis2Dot - basis2Len2,
basis2Dot - basis2Len2
);
}
bool sliceByFactors(SliceFactors factors) {
return factors.front < 0.0
&& factors.side0 < 0.0
&& factors.side1 < 0.0
&& factors.side2 < 0.0
&& factors.side3 < 0.0;
}
bool sliceEnabled() {
return dot(slicePlaneBasis1, slicePlaneBasis1) != 0.0;
}
bool sliceByPlane(vec3 pos) {
return sliceEnabled() && sliceByFactors(calculateSliceFactors(pos));
}
bool rejectBySlice(vec3 pos) {
return sliceByPlane(pos);
}`;function _(e,t,...n){t.hasSlicePlane?(e.uniforms.add(...n),e.code.add(g)):e.code.add(`bool rejectBySlice(vec3 pos) { return false; }`)}function v(e,t,...n){_(e,t,...n),t.hasSlicePlane?e.code.add(`
    void discardBySlice(vec3 pos) {
      if (sliceByPlane(pos)) {
        discard;
      }
    }

    vec4 applySliceOutline(vec4 color, vec3 pos) {
      SliceFactors factors = calculateSliceFactors(pos);

      factors.front /= 2.0 * fwidth(factors.front);
      factors.side0 /= 2.0 * fwidth(factors.side0);
      factors.side1 /= 2.0 * fwidth(factors.side1);
      factors.side2 /= 2.0 * fwidth(factors.side2);
      factors.side3 /= 2.0 * fwidth(factors.side3);

      // return after calling fwidth, to avoid aliasing caused by discontinuities in the input to fwidth
      if (sliceByFactors(factors)) {
        return color;
      }

      float outlineFactor = (1.0 - step(0.5, factors.front))
        * (1.0 - step(0.5, factors.side0))
        * (1.0 - step(0.5, factors.side1))
        * (1.0 - step(0.5, factors.side2))
        * (1.0 - step(0.5, factors.side3));

      return mix(color, vec4(vec3(0.0), color.a), outlineFactor * 0.3);
    }

    vec4 applySlice(vec4 color, vec3 pos) {
      return sliceEnabled() ? applySliceOutline(color, pos) : color;
    }
  `):e.code.add(u`void discardBySlice(vec3 pos) { }
vec4 applySlice(vec4 color, vec3 pos) { return color; }`)}function y(e,t,n){return e.instancedDoublePrecision?r(w,n.camera.viewInverseTransposeMatrix[3],n.camera.viewInverseTransposeMatrix[7],n.camera.viewInverseTransposeMatrix[11]):t.slicePlaneLocalOrigin}function b(e,t){return e==null?t.origin:a(T,t.origin,e)}function x(t,n,r){return t.hasSliceTranslatedView?n==null?r.camera.viewMatrix:e(D,r.camera.viewMatrix,n):null}function S(e,t,n){if(n.slicePlane==null)return s;let r=y(e,t,n),a=b(r,n.slicePlane),o=x(e,r,n);return o==null?a:i(T,a,o)}function C(e,t,r,o){if(o==null||r.slicePlane==null)return s;let c=y(e,t,r),l=b(c,r.slicePlane),u=x(e,c,r);return u==null?o:(n(E,o,l),i(T,l,u),i(E,E,u),a(E,E,T))}var w=o(),T=o(),E=o(),D=t();export{f as i,h as n,m as r,p as t};
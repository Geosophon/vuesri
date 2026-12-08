import{t as e}from"./chunk-B6tTkprt.js";import{t}from"./chunk-E_FXCKxO.js";import{c as n}from"./chunk-DIOQknMY.js";import{n as r,t as i}from"./chunk-C_9MlT_E.js";import{t as a}from"./chunk-DUSMde2f.js";import{t as o}from"./chunk-DLMC9Zqj.js";import{n as s}from"./chunk-ESansrKa.js";import{t as c}from"./chunk-Ch8OPB5m.js";import{t as l}from"./chunk-CyxePFlb.js";import{t as u}from"./chunk-XZJ-8n06.js";function d(e,t){let{attributes:n,vertex:u,varyings:d,fragment:f}=e;u.include(r,t),n.add(`position`,`vec3`),d.add(`vPositionWorldCameraRelative`,`vec3`),d.add(`vPosition_view`,`vec3`,{invariant:!0}),u.uniforms.add(new o(`transformWorldFromViewTH`,e=>e.transformWorldFromViewTH),new o(`transformWorldFromViewTL`,e=>e.transformWorldFromViewTL),new c(`transformViewFromCameraRelativeRS`,e=>e.transformViewFromCameraRelativeRS),new l(`transformProjFromView`,e=>e.transformProjFromView),new i(`transformWorldFromModelRS`,e=>e.transformWorldFromModelRS),new a(`transformWorldFromModelTH`,e=>e.transformWorldFromModelTH),new a(`transformWorldFromModelTL`,e=>e.transformWorldFromModelTL)),u.code.add(s`vec3 positionWorldCameraRelative() {
vec3 rotatedModelPosition = transformWorldFromModelRS * position;
vec3 transform_CameraRelativeFromModel = dpAdd(
transformWorldFromModelTL,
transformWorldFromModelTH,
-transformWorldFromViewTL,
-transformWorldFromViewTH
);
return transform_CameraRelativeFromModel + rotatedModelPosition;
}`),u.code.add(s`
    void forwardPosition(float fOffset) {
      vPositionWorldCameraRelative = positionWorldCameraRelative();
      if (fOffset != 0.0) {
        vPositionWorldCameraRelative += fOffset * ${t.spherical?s`normalize(transformWorldFromViewTL + vPositionWorldCameraRelative)`:s`vec3(0.0, 0.0, 1.0)`};
      }

      vPosition_view = transformViewFromCameraRelativeRS * vPositionWorldCameraRelative;
      gl_Position = transformProjFromView * vec4(vPosition_view, 1.0);
    }
  `),f.uniforms.add(new o(`transformWorldFromViewTL`,e=>e.transformWorldFromViewTL)),u.code.add(s`vec3 positionWorld() {
return transformWorldFromViewTL + vPositionWorldCameraRelative;
}`),f.code.add(s`vec3 positionWorld() {
return transformWorldFromViewTL + vPositionWorldCameraRelative;
}`)}var f=class extends u{constructor(){super(...arguments),this.transformWorldFromViewTH=n(),this.transformWorldFromViewTL=n(),this.transformViewFromCameraRelativeRS=e(),this.transformProjFromView=t()}},p=class extends u{constructor(){super(...arguments),this.transformWorldFromModelRS=e(),this.transformWorldFromModelTH=n(),this.transformWorldFromModelTL=n()}};export{d as n,f as r,p as t};
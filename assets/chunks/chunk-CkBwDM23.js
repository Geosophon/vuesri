import{n as e,t}from"./chunk-ESansrKa.js";import{s as n}from"./chunk-Caa_TWc6.js";import{n as r}from"./chunk-DYT32BYJ.js";import{t as i}from"./chunk-Dmzna3c1.js";function a(e){e.varyings.add(`linearDepth`,`float`,{invariant:!0})}function o(n,r){r&&a(n),n.vertex.code.add(e`
    void forwardLinearDepth(float _linearDepth) { ${t(r,`linearDepth = _linearDepth;`)} }
  `)}function s(e){e.vertex.uniforms.add(new i(`nearFar`,e=>e.camera.nearFar))}function c(t){t.vertex.code.add(e`float calculateLinearDepth(vec2 nearFar,float z) {
return (-z - nearFar[0]) / (nearFar[1] - nearFar[0]);
}`)}function l(i,a){let{vertex:l}=i,u=n(a.output);u&&(i.include(r,a),o(i,!0),s(i),c(i)),l.code.add(e`
    void forwardLinearDepthToWriteShadowMap() {
      ${t(u,`forwardLinearDepth(calculateLinearDepth(nearFar, vPosition_view.z));`)}
    }
  `)}export{o as a,a as i,s as n,l as r,c as t};
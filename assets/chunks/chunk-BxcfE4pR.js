import{y as e}from"./chunk-Dn6eDoiI.js";import{t}from"./chunk-E_FXCKxO.js";import{n,t as r}from"./chunk-ESansrKa.js";import{t as i}from"./chunk-Ddmislnq.js";function a(t,a={needUVs:!0,needEyeDirection:!0}){t.attributes.add(`position`,`vec2`),t.varyings.add(`worldRay`,`vec3`);let{needUVs:s,needEyeDirection:c}=a;s&&t.varyings.add(`uv`,`vec2`),c&&t.varyings.add(`eyeDir`,`vec3`),t.vertex.uniforms.add(new i(`inverseProjectionMatrix`,e=>e.camera.inverseProjectionMatrix),new i(`inverseViewMatrix`,t=>e(o,t.camera.viewMatrix))),t.vertex.main.add(n`
    vec3 posViewNear = (inverseProjectionMatrix * vec4(position, -1.0, 1.0)).xyz;
    ${r(c,`eyeDir = posViewNear;`)}
    worldRay = (inverseViewMatrix * vec4(posViewNear, 0)).xyz;
    ${r(s,`uv = position * 0.5 + vec2(0.5);`)}
    gl_Position = vec4(position, 1, 1);
  `)}var o=t();export{a as t};
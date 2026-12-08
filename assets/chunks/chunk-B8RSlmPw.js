import{t as e}from"./chunk-DULUDkSR.js";import{n as t}from"./chunk-ESansrKa.js";function n(t){t.uniforms.add(new e(`mainLightDirection`,e=>e.lighting.mainLight.direction))}function r(t){t.uniforms.add(new e(`mainLightIntensity`,e=>e.lighting.mainLight.intensity))}function i(e){n(e.fragment),r(e.fragment),e.fragment.code.add(t`vec3 applyShading(vec3 shadingNormal, float shadow) {
float dotVal = clamp(dot(shadingNormal, mainLightDirection), 0.0, 1.0);
return mainLightIntensity * ((1.0 - shadow) * dotVal);
}`)}export{i as n,n as r,r as t};
import{n as e}from"./chunk-ESansrKa.js";function t(t){t.code.add(e`vec3 tonemapACES(vec3 x) {
return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}`)}export{t};
import{t as e}from"./chunk-BKJ2lt9V.js";import{t}from"./chunk-semMtTSI.js";import{t as n}from"./chunk-KtqqKvGC.js";import{t as r}from"./chunk-DJ3JXRFG.js";import{n as i}from"./chunk-ESansrKa.js";import{t as a}from"./chunk-CgL-YbRE.js";import{t as o}from"./chunk-VEhoyFPy.js";import{t as s}from"./chunk-Dwh2LojS.js";var c=4;function l(){let l=new s,u=l.fragment;return l.include(e),u.include(t),u.uniforms.add(new o(`depthMap`,e=>e.depthTexture),new a(`tex`,e=>e.colorTexture),new n(`blurSize`,e=>e.blurSize),new r(`projScale`,(e,t)=>{let n=t.camera.distance;return n>5e4?Math.max(0,e.projScale-(n-5e4)):e.projScale})),u.code.add(i`
    void blurFunction(vec2 uv, float r, float center_d, float sharpness, inout float wTotal, inout float bTotal) {
      float c = texture(tex, uv).r;
      float d = linearDepthFromTexture(depthMap, uv);

      float ddiff = d - center_d;

      float w = exp(-r * r * ${i.float(.08)} - ddiff * ddiff * sharpness);
      wTotal += w;
      bTotal += w * c;
    }
  `),l.outputs.add(`fragBlur`,`float`),u.main.add(i`
    float b = 0.0;
    float w_total = 0.0;

    float center_d = linearDepthFromTexture(depthMap, uv);

    float sharpness = -0.05 * projScale / center_d;
    for (int r = -${i.int(c)}; r <= ${i.int(c)}; ++r) {
      float rf = float(r);
      vec2 uvOffset = uv + rf * blurSize;
      blurFunction(uvOffset, rf, center_d, sharpness, w_total, b);
    }
    fragBlur = b / w_total;`),l}var u=Object.freeze(Object.defineProperty({__proto__:null,build:l},Symbol.toStringTag,{value:`Module`}));export{l as n,u as t};
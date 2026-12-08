import{q as e}from"./chunk-B59AcQUS.js";import{t}from"./chunk-B6tTkprt.js";import{i as n}from"./chunk-BiwnP2yY.js";import{n as r,t as i}from"./chunk-ESansrKa.js";import{t as a}from"./chunk-IYA8Q2ba.js";import{t as o}from"./chunk-DJ3JXRFG.js";import{t as s}from"./chunk-Ch8OPB5m.js";import{t as c}from"./chunk-BUBl5WJE.js";import{t as l}from"./chunk-BA4kZ9PI.js";import{t as u}from"./chunk-bWNBKhyW.js";import{t as d}from"./chunk-C_9MlT_E.js";import{r as f,t as p}from"./chunk-DYT32BYJ.js";function m(t,n){switch(n.normalType){case 0:case 1:t.include(u,n),t.varyings.add(`vNormalWorld`,`vec3`),t.varyings.add(`vNormalView`,`vec3`),t.vertex.uniforms.add(new d(`transformNormalGlobalFromModel`,e=>e.transformNormalGlobalFromModel),new s(`transformNormalViewFromGlobal`,e=>e.transformNormalViewFromGlobal)).code.add(r`void forwardNormal() {
vNormalWorld = transformNormalGlobalFromModel * normalModel();
vNormalView = transformNormalViewFromGlobal * vNormalWorld;
}`);break;case 2:t.vertex.code.add(r`void forwardNormal() {}`);break;default:e(n.normalType);case 3:}}var h=class extends f{constructor(){super(...arguments),this.transformNormalViewFromGlobal=t()}},g=class extends p{constructor(){super(...arguments),this.transformNormalGlobalFromModel=t(),this.toMapSpace=n()}};function _(e,t){y(e,t,new o(`textureAlphaCutoff`,e=>e.textureAlphaCutoff))}function v(e,t){y(e,t,new a(`textureAlphaCutoff`,e=>e.textureAlphaCutoff))}function y(e,t,n){let a=e.fragment,o=t.alphaDiscardMode,s=o===0;o!==2&&o!==3||a.uniforms.add(n),a.code.add(r`
    void discardOrAdjustAlpha(inout vec4 color) {
      ${o===1?`color.a = 1.0;`:`if (color.a < ${s?r.float(l):`textureAlphaCutoff`}) {\n              discard;\n             } ${i(o===2,`else { color.a = 1.0; }`)}`}
    }
  `)}function b(e){e.include(c),e.code.add(r`
    vec3 mixExternalColor(vec3 internalColor, vec3 textureColor, vec3 externalColor, int mode) {
      // workaround for artifacts in macOS using Intel Iris Pro
      // see: https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/10475
      vec3 internalMixed = internalColor * textureColor;
      vec3 allMixed = internalMixed * externalColor;

      if (mode == ${r.int(1)}) {
        return allMixed;
      }
      if (mode == ${r.int(2)}) {
        return internalMixed;
      }
      if (mode == ${r.int(3)}) {
        return externalColor;
      }

      // tint (or something invalid)
      float vIn = rgb2v(internalMixed);
      vec3 hsvTint = rgb2hsv(externalColor);
      vec3 hsvOut = vec3(hsvTint.x, hsvTint.y, vIn * hsvTint.z);
      return hsv2rgb(hsvOut);
    }

    float mixExternalOpacity(float internalOpacity, float textureOpacity, float externalOpacity, int mode) {
      // workaround for artifacts in macOS using Intel Iris Pro
      // see: https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/10475
      float internalMixed = internalOpacity * textureOpacity;
      float allMixed = internalMixed * externalOpacity;

      if (mode == ${r.int(2)}) {
        return internalMixed;
      }
      if (mode == ${r.int(3)}) {
        return externalOpacity;
      }

      // multiply or tint (or something invalid)
      return allMixed;
    }
  `)}export{m as a,g as i,_ as n,h as o,v as r,b as t};
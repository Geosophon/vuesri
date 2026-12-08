import{q as e}from"./chunk-B59AcQUS.js";import{n as t,t as n}from"./chunk-CnImj4gz.js";import{n as r,t as i}from"./chunk-ESansrKa.js";import{t as a}from"./chunk-suBIBnY3.js";import{t as o}from"./chunk-DzjTQZpJ.js";import{t as s}from"./chunk-IYA8Q2ba.js";import{t as c}from"./chunk-DIB5opl6.js";import{t as l}from"./chunk-CgL-YbRE.js";import{t as u}from"./chunk-D9PFXDmP.js";function d(e){e.vertex.code.add(r`
    vec4 decodeSymbolColor(vec4 symbolColor, out int colorMixMode) {
      float symbolAlpha = 0.0;

      const float maxTint = 85.0;
      const float maxReplace = 170.0;
      const float scaleAlpha = 3.0;

      if (symbolColor.a > maxReplace) {
        colorMixMode = ${r.int(1)};
        symbolAlpha = scaleAlpha * (symbolColor.a - maxReplace);
      } else if (symbolColor.a > maxTint) {
        colorMixMode = ${r.int(3)};
        symbolAlpha = scaleAlpha * (symbolColor.a - maxTint);
      } else if (symbolColor.a > 0.0) {
        colorMixMode = ${r.int(4)};
        symbolAlpha = scaleAlpha * symbolColor.a;
      } else {
        colorMixMode = ${r.int(1)};
        symbolAlpha = 0.0;
      }

      return vec4(symbolColor.r, symbolColor.g, symbolColor.b, symbolAlpha);
    }
  `)}var f=class extends c{constructor(e,t){super(e,`int`,2,(n,r,i)=>n.setUniform1i(e,t(r,i)))}},p=429496.7296;function m(e,n){t(e/p*.5+.5,n)}var h=1e6;function g(e,t){n(e/h*.5+.5,t)}function _(){return 3+ +!!u()}function v(t,n){switch(n.componentData){case 1:return y(t,n);case 0:return b(t,n);case 2:return;default:e(n.componentData)}}function y(e,t){let{vertex:n,fragment:o}=e;n.include(a),n.uniforms.add(new l(`componentColorTex`,e=>e.componentParameters.texture.texture)),e.attributes.add(`componentIndex`,`float`),e.varyings.add(`vExternalColorMixMode`,`mediump float`),e.varyings.add(`vExternalColor`,`vec4`);let{output:s}=t,c=s===10;c&&e.varyings.add(`vObjectAndLayerIdColor`,`vec4`);let u=s===1;u&&(e.varyings.add(`emissiveStrength`,`float`),e.varyings.add(`emissiveSource`,`int`)),e.include(d),n.constants.add(`stride`,`float`,_()),n.code.add(r`vec2 getComponentTextureCoordinates(float componentIndex, float typeOffset) {
float index = componentIndex * stride + typeOffset;
float texSize = float(textureSize(componentColorTex, 0).x);
float coordX = mod(index, texSize);
float coordY = floor(index / texSize);
return vec2(coordX, coordY) + 0.5;
}`),n.code.add(r`
  vec4 _readComponentColor() {
    vec2 textureCoordinates = getComponentTextureCoordinates(componentIndex, 0.0);
    return texelFetch(componentColorTex, ivec2(textureCoordinates), 0);
   }

  float readElevationOffset() {
    vec2 textureCoordinates = getComponentTextureCoordinates(componentIndex, 1.0);
    vec4 encodedElevation = texelFetch(componentColorTex, ivec2(textureCoordinates), 0);
    return uninterpolatedRGBAToFloat(encodedElevation) * ${r.float(p)};
  }

  void forwardEmissiveStrength() {
    ${i(u,r`vec2 textureCoordinates = getComponentTextureCoordinates(componentIndex, 2.0);
           vec4 encodedEmissive = texelFetch(componentColorTex, ivec2(textureCoordinates), 0);
           emissiveStrength = uninterpolatedRGBToFloat(encodedEmissive.rgb) * ${r.float(h)};
           emissiveSource = encodedEmissive.a == 0.0 ? 0 : 1;`)}
  }

  void forwardObjectAndLayerIdColor() {
    ${i(c,r`vec2 textureCoordinates = getComponentTextureCoordinates(componentIndex, 3.0);
           vObjectAndLayerIdColor = texelFetch(componentColorTex, ivec2(textureCoordinates), 0);`)}
  }

  vec4 forwardExternalColor(out bool castShadows) {
    vec4 componentColor = _readComponentColor() * 255.0;

    float shadowFlag = mod(componentColor.b * 255.0, 2.0);
    componentColor.b -= shadowFlag;
    castShadows = shadowFlag >= 1.0;

    int decodedColorMixMode;
    vExternalColor = decodeSymbolColor(componentColor, decodedColorMixMode) * 0.003921568627451; // = 1/255;
    vExternalColorMixMode = float(decodedColorMixMode) + 0.5; // add 0.5 to avoid interpolation artifacts

    return vExternalColor;
  }
`),o.code.add(r`
  void readExternalColor(out vec4 externalColor, out int externalColorMixMode) {
    externalColor = vExternalColor;
    externalColorMixMode = int(vExternalColorMixMode);
  }

  void outputObjectAndLayerIdColor() {
     ${c?r`fragColor = vObjectAndLayerIdColor;`:``}
  }
`)}function b(e,t){let{vertex:n,fragment:a}=e;e.varyings.add(`vExternalColor`,`vec4`),a.uniforms.add(new s(`emissiveStrength`,e=>e.componentParameters.emissiveStrength)),n.uniforms.add(new o(`externalColor`,e=>e.componentParameters.externalColor)).code.add(r`float readElevationOffset() {
return 0.0;
}
void forwardObjectAndLayerIdColor() {}
void forwardEmissiveStrength() {}
vec4 forwardExternalColor(out bool castShadows) {
vExternalColor = externalColor;
castShadows = true;
return externalColor;
}`);let c=t.output===10;a.uniforms.add(new f(`externalColorMixMode`,e=>e.componentParameters.externalColorMixMode)).code.add(r`
    void readExternalColor(out vec4 color, out int colorMixMode) {
      color = vExternalColor;
      colorMixMode = externalColorMixMode;
    }

    void outputObjectAndLayerIdColor() {
      ${i(c,`fragColor = vec4(0, 0, 0, 0);`)}
    }
  `)}export{p as a,g as i,_ as n,v as r,m as t};
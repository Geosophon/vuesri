import{l as e}from"./chunk-BBDx75bn.js";import{t}from"./chunk-B6tTkprt.js";import{c as n}from"./chunk-DIOQknMY.js";import{r}from"./chunk-E_FXCKxO.js";import{O as i}from"./chunk-DmVmO6Ar.js";import{n as a,t as o}from"./chunk-ESansrKa.js";import{t as s}from"./chunk-nuLxoCOb.js";import{t as c}from"./chunk-VEhoyFPy.js";import"./chunk-XZJ-8n06.js";import{t as l}from"./chunk-Ch8OPB5m.js";import{t as u}from"./chunk-DULUDkSR.js";import{n as d}from"./chunk-DeHCukLK.js";import{n as f,r as p}from"./chunk-CO5ypqn4.js";import{r as m}from"./chunk-D2nOUFno.js";import{t as h}from"./chunk-B5YEfTR_.js";import{t as g}from"./chunk-B1hC7ZJB.js";import{a as _,n as v,r as y,t as b}from"./chunk-CbyET2c0.js";import{t as x}from"./chunk-bWNBKhyW.js";import{n as S}from"./chunk-C_9MlT_E.js";import{t as C}from"./chunk-CyxePFlb.js";import{a as w,n as T}from"./chunk-Cm0-c-Ms.js";import{n as E}from"./chunk-CkBwDM23.js";import{t as D}from"./chunk-BKZ-CNdJ.js";import{n as O,t as k}from"./chunk-DAAZLysj.js";import{t as A}from"./chunk-CX0nk3K7.js";import{t as j}from"./chunk-ChWEUV-4.js";function M(e){e.vertex.code.add(a`vec4 offsetBackfacingClipPosition(vec4 posClip, vec3 posWorld, vec3 normalWorld, vec3 camPosWorld) {
vec3 camToVert = posWorld - camPosWorld;
bool isBackface = dot(camToVert, normalWorld) > 0.0;
if (isBackface) {
posClip.z += 0.0000003 * posClip.w;
}
return posClip;
}`)}function N(e,t){t.instancedColor?(e.attributes.add(`instanceColor`,`vec4`),e.vertex.include(_),e.vertex.include(y),e.vertex.include(v),e.vertex.code.add(a`
      MaskedColor applyInstanceColor(MaskedColor color) {
        return multiplyMaskedColors( color, createMaskedFromUInt8NaNColor(${`instanceColor`}));
      }
    `)):e.vertex.code.add(a`MaskedColor applyInstanceColor(MaskedColor color) {
return color;
}`)}var P=t();function F(t,n){let{hasModelTransformation:o,instancedDoublePrecision:s,instanced:c,output:d,hasVertexTangents:f}=n;o&&(t.vertex.uniforms.add(new C(`model`,e=>e.modelTransformation??r)),t.vertex.uniforms.add(new l(`normalLocalOriginFromModel`,t=>(e(P,t.modelTransformation??r),P)))),c&&s&&(t.attributes.add(`instanceModelOriginHi`,`vec3`),t.attributes.add(`instanceModelOriginLo`,`vec3`),t.attributes.add(`instanceModel`,`mat3`),t.attributes.add(`instanceModelNormal`,`mat3`));let m=t.vertex;s&&(m.include(S,n),m.uniforms.add(new u(`viewOriginHi`,e=>k(i(I,e.camera.viewInverseTransposeMatrix[3],e.camera.viewInverseTransposeMatrix[7],e.camera.viewInverseTransposeMatrix[11]),I)),new u(`viewOriginLo`,e=>O(i(I,e.camera.viewInverseTransposeMatrix[3],e.camera.viewInverseTransposeMatrix[7],e.camera.viewInverseTransposeMatrix[11]),I)))),m.code.add(a`
    vec3 getVertexInLocalOriginSpace() {
      return ${o?s?`(model * vec4(instanceModel * localPosition().xyz, 1.0)).xyz`:`(model * localPosition()).xyz`:s?`instanceModel * localPosition().xyz`:`localPosition().xyz`};
    }

    vec3 subtractOrigin(vec3 _pos) {
      ${s?a`
          // Issue: (should be resolved now with invariant position) https://devtopia.esri.com/WebGIS/arcgis-js-api/issues/56280
          vec3 originDelta = dpAdd(viewOriginHi, viewOriginLo, -instanceModelOriginHi, -instanceModelOriginLo);
          return _pos - originDelta;`:`return vpos;`}
    }
    `),m.code.add(a`
    vec3 dpNormal(vec4 _normal) {
      return normalize(${o?s?`normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz)`:`normalLocalOriginFromModel * _normal.xyz`:s?`instanceModelNormal * _normal.xyz`:`_normal.xyz`});
    }
    `),d===3&&(p(m),m.code.add(a`
    vec3 dpNormalView(vec4 _normal) {
      return normalize((viewNormal * ${o?s?`vec4(normalLocalOriginFromModel * (instanceModelNormal * _normal.xyz), 1.0)`:`vec4(normalLocalOriginFromModel * _normal.xyz, 1.0)`:s?`vec4(instanceModelNormal * _normal.xyz, 1.0)`:`_normal`}).xyz);
    }
    `)),f&&m.code.add(a`
    vec4 dpTransformVertexTangent(vec4 _tangent) {
      ${o?s?`return vec4(normalLocalOriginFromModel * (instanceModelNormal * _tangent.xyz), _tangent.w);`:`return vec4(normalLocalOriginFromModel * _tangent.xyz, _tangent.w);`:s?`return vec4(instanceModelNormal * _tangent.xyz, _tangent.w);`:`return _tangent;`}
    }`)}var I=n();function L(e,t){e.varyings.add(`colorMixMode`,`int`),e.varyings.add(`opacityMixMode`,`int`),e.vertex.uniforms.add(new A(`symbolColorMixMode`,e=>d[e.colorMixMode])),t.hasSymbolColors?(e.vertex.include(_),e.vertex.include(y),e.vertex.include(v),e.attributes.add(`symbolColor`,`vec4`),e.vertex.code.add(a`
    MaskedColor applySymbolColor(MaskedColor color) {
      return multiplyMaskedColors(color, createMaskedFromUInt8NaNColor(${`symbolColor`}));
    }
  `)):e.vertex.code.add(a`MaskedColor applySymbolColor(MaskedColor color) {
return color;
}`),e.vertex.code.add(a`
    void forwardColorMixMode(bvec4 mask) {
      colorMixMode = mask.r ? ${a.int(d.ignore)} : symbolColorMixMode;
      opacityMixMode = mask.a ? ${a.int(d.ignore)} : symbolColorMixMode;
    }
  `)}function R(e,t){let{vertex:n,fragment:r,varyings:i}=e,{hasColorTexture:l,alphaDiscardMode:u}=t,d=l&&u!==1,{output:p,normalType:_,hasColorTextureTransform:v}=t;switch(p){case 2:f(n,t),e.include(D),r.include(m,t),e.include(s,t),d&&r.uniforms.add(new c(`tex`,e=>e.texture)),n.main.add(a`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),e.include(T,t),r.main.add(a`
        discardBySlice(vpos);
        ${o(d,a`vec4 texColor = texture(tex, ${v?`colorUV`:`vuv0`});
                discardOrAdjustAlpha(texColor);`)}`);break;case 4:case 5:case 6:case 7:case 10:f(n,t),e.include(D),e.include(s,t),e.include(b,t),e.include(j,t),r.include(m,t),e.include(h,t),E(e),i.add(`depth`,`float`,{invariant:!0}),d&&r.uniforms.add(new c(`tex`,e=>e.texture)),n.main.add(a`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPositionWithDepth(proj, view, vpos, nearFar, depth);
forwardTextureCoordinates();
forwardObjectAndLayerIdColor();`),e.include(T,t),r.main.add(a`
        discardBySlice(vpos);
        ${o(d,a`vec4 texColor = texture(tex, ${v?`colorUV`:`vuv0`});
               discardOrAdjustAlpha(texColor);`)}
        ${p===10?a`outputObjectAndLayerIdColor();`:a`outputDepth(depth);`}`);break;case 3:{f(n,t),e.include(D),e.include(x,t),e.include(w,t),e.include(s,t),e.include(b,t),d&&r.uniforms.add(new c(`tex`,e=>e.texture)),_===2&&i.add(`vPositionView`,`vec3`,{invariant:!0});let l=_===0||_===1;n.main.add(a`
        vpos = getVertexInLocalOriginSpace();
        ${l?a`vNormalWorld = dpNormalView(vvLocalNormal(normalModel()));`:a`vPositionView = (view * vec4(vpos, 1.0)).xyz;`}
        vpos = subtractOrigin(vpos);
        vpos = addVerticalOffset(vpos, localOrigin);
        gl_Position = transformPosition(proj, view, vpos);
        forwardTextureCoordinates();`),r.include(m,t),e.include(T,t),r.main.add(a`
        discardBySlice(vpos);
        ${o(d,a`vec4 texColor = texture(tex, ${v?`colorUV`:`vuv0`});
                discardOrAdjustAlpha(texColor);`)}

        ${_===2?a`vec3 normal = screenDerivativeNormal(vPositionView);`:a`vec3 normal = normalize(vNormalWorld);
                    if (gl_FrontFacing == false){
                      normal = -normal;
                    }`}
        fragColor = vec4(0.5 + 0.5 * normal, 1.0);`);break}case 9:f(n,t),e.include(D),e.include(s,t),e.include(b,t),d&&r.uniforms.add(new c(`tex`,e=>e.texture)),n.main.add(a`vpos = getVertexInLocalOriginSpace();
vpos = subtractOrigin(vpos);
vpos = addVerticalOffset(vpos, localOrigin);
gl_Position = transformPosition(proj, view, vpos);
forwardTextureCoordinates();`),r.include(m,t),e.include(T,t),e.include(g,t),r.main.add(a`
        discardBySlice(vpos);
        ${o(d,a`vec4 texColor = texture(tex, ${v?`colorUV`:`vuv0`});
                discardOrAdjustAlpha(texColor);`)}
        calculateOcclusionAndOutputHighlight();`)}}export{M as a,N as i,L as n,F as r,R as t};
import{a as e,i as t,n,r,t as i}from"./chunk-DCdgey_H.js";import{c as a}from"./chunk-Caa_TWc6.js";import{r as o}from"./chunk-D2nOUFno.js";import{t as s}from"./chunk-BKZ-CNdJ.js";import{a as c,i as l,t as u}from"./chunk-CbyET2c0.js";import{t as ee}from"./chunk-bWNBKhyW.js";import{t as te}from"./chunk-nuLxoCOb.js";import{t as ne}from"./chunk-5wxCJeza.js";import{a as d,n as f,t as p}from"./chunk-Cm0-c-Ms.js";import{r as m}from"./chunk-CaPo5Nvn.js";import{t as re}from"./chunk-khoQrrMo.js";import{i as ie,n as ae,r as oe,t as se}from"./chunk-BAinsHDb.js";import{t as h}from"./chunk-B8RSlmPw.js";import{t as g}from"./chunk-BMJNUft7.js";import{a as _,r as v,t as y}from"./chunk-CsOADYHM.js";import{n as b,t as x}from"./chunk-BJWVkS57.js";import{t as S}from"./chunk-Chb-qvct.js";import{r as C}from"./chunk-B6tTkprt.js";import{n as w,t as T}from"./chunk-ESansrKa.js";import{t as E}from"./chunk-Ch8OPB5m.js";import{n as D,t as O}from"./chunk-CO5ypqn4.js";import{t as k}from"./chunk-DLMC9Zqj.js";import{t as A}from"./chunk-CnK4cvAu.js";import{t as j}from"./chunk-DJ3JXRFG.js";import{t as M}from"./chunk-VEhoyFPy.js";import{n as N}from"./chunk-DeHCukLK.js";import{t as ce}from"./chunk-Bd-7bo3B.js";import{t as P}from"./chunk-Dwh2LojS.js";import{t as F}from"./chunk-BA4kZ9PI.js";function I(e,t){t.hasColorTextureTransform?(e.varyings.add(`colorUV`,`vec2`),e.vertex.uniforms.add(new E(`colorTextureTransformMatrix`,e=>e.colorTextureTransformMatrix??C)).code.add(w`void forwardColorUV(){
colorUV = (colorTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(w`void forwardColorUV(){}`)}function L(e,t){t.hasNormalTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`normalUV`,`vec2`),e.vertex.uniforms.add(new E(`normalTextureTransformMatrix`,e=>e.normalTextureTransformMatrix??C)).code.add(w`void forwardNormalUV(){
normalUV = (normalTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(w`void forwardNormalUV(){}`)}function R(e,t){t.hasEmissionTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`emissiveUV`,`vec2`),e.vertex.uniforms.add(new E(`emissiveTextureTransformMatrix`,e=>e.emissiveTextureTransformMatrix??C)).code.add(w`void forwardEmissiveUV(){
emissiveUV = (emissiveTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(w`void forwardEmissiveUV(){}`)}function z(e,t){t.hasOcclusionTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`occlusionUV`,`vec2`),e.vertex.uniforms.add(new E(`occlusionTextureTransformMatrix`,e=>e.occlusionTextureTransformMatrix??C)).code.add(w`void forwardOcclusionUV(){
occlusionUV = (occlusionTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(w`void forwardOcclusionUV(){}`)}function B(e,t){t.hasMetallicRoughnessTextureTransform&&t.textureCoordinateType!==0?(e.varyings.add(`metallicRoughnessUV`,`vec2`),e.vertex.uniforms.add(new E(`metallicRoughnessTextureTransformMatrix`,e=>e.metallicRoughnessTextureTransformMatrix??C)).code.add(w`void forwardMetallicRoughnessUV(){
metallicRoughnessUV = (metallicRoughnessTextureTransformMatrix * vec3(vuv0, 1.0)).xy;
}`)):e.vertex.code.add(w`void forwardMetallicRoughnessUV(){}`)}function V(C){let E=new P,{attributes:V,vertex:H,fragment:U,varyings:W}=E,{output:G,normalType:K,offsetBackfaces:q,spherical:le,snowCover:J,pbrMode:Y,textureAlphaPremultiplied:ue,instancedDoublePrecision:de,hasVertexColors:X,hasVertexTangents:Z,hasColorTexture:Q,hasNormalTexture:fe,hasNormalTextureTransform:pe,hasColorTextureTransform:me}=C;if(D(H,C),V.add(`position`,`vec3`),W.add(`vpos`,`vec3`,{invariant:!0}),E.include(u,C),E.include(r,C),E.include(m,C),E.include(I,C),!a(G))return E.include(i,C),E;E.include(L,C),E.include(R,C),E.include(z,C),E.include(B,C),O(H,C),E.include(ee,C),E.include(s);let $=K===0||K===1;return $&&q&&E.include(e),E.include(re,C),E.include(d,C),E.include(t,C),W.add(`vPositionLocal`,`vec3`),E.include(te,C),E.include(n,C),E.include(ne,C),H.uniforms.add(new A(`externalColor`,e=>e.externalColor,{supportsNaN:!0})),W.add(`vcolorExt`,`vec4`),E.include(S,C),H.include(c),H.include(l),E.include(de?v:y,C),H.main.add(w`
    forwardNormalizedVertexColor();

    MaskedColor maskedColor =
      applySymbolColor(applyVVColor(applyInstanceColor(createMaskedFromNaNColor(externalColor))));

    vcolorExt = maskedColor.color;
    forwardColorMixMode(maskedColor.mask);

    vpos = getVertexInLocalOriginSpace();
    vPositionLocal = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    ${T($,`vNormalWorld = dpNormal(vvLocalNormal(normalModel()));`)}
    vpos = addVerticalOffset(vpos, localOrigin);
    ${T(Z,`vTangent = dpTransformVertexTangent(tangent);`)}
    gl_Position = transformPosition(proj, view, vpos);
    ${T($&&q,`gl_Position = offsetBackfacingClipPosition(gl_Position, vpos, vNormalWorld, cameraPosition);`)}

    forwardViewPosDepth((view * vec4(vpos, 1.0)).xyz);
    forwardTextureCoordinates();
    forwardColorUV();
    forwardNormalUV();
    forwardEmissiveUV();
    forwardOcclusionUV();
    forwardMetallicRoughnessUV();

    if (opacityMixMode != ${w.int(N.ignore)} && vcolorExt.a < ${w.float(F)}) {
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
    }
    forwardLinearDepthToReadShadowMap();
  `),E.include(se,C),U.include(ie,C),E.include(f,C),U.include(o,C),E.include(ce,C),O(U,C),U.uniforms.add(H.uniforms.get(`localOrigin`),new k(`ambient`,e=>e.ambient),new k(`diffuse`,e=>e.diffuse),new j(`opacity`,e=>e.opacity),new j(`layerOpacity`,e=>e.layerOpacity)),Q&&U.uniforms.add(new M(`tex`,e=>e.texture)),E.include(b,C),U.include(_,C),U.include(p),E.include(g,C),U.include(x,C),ae(U),oe(U),h(U),U.main.add(w`
    discardBySlice(vpos);
    discardByTerrainDepth();
    ${Q?w`
            vec4 texColor = texture(tex, ${me?`colorUV`:`vuv0`});
            ${T(ue,`texColor.rgb /= texColor.a;`)}
            discardOrAdjustAlpha(texColor);`:w`vec4 texColor = vec4(1.0);`}
    shadingParams.viewDirection = normalize(vpos - cameraPosition);
    ${K===2?w`vec3 normal = screenDerivativeNormal(vPositionLocal);`:w`shadingParams.normalView = vNormalWorld;
                vec3 normal = shadingNormal(shadingParams);`}
    applyPBRFactors();
    float ssao = evaluateAmbientOcclusionInverse() * getBakedOcclusion();

    vec3 posWorld = vpos + localOrigin;

    float additionalAmbientScale = additionalDirectedAmbientLight(posWorld);
    float shadow = readShadow(additionalAmbientScale, vpos);

    vec3 matColor = max(ambient, diffuse);
    vec3 albedo = mixExternalColor(${T(X,`vColor.rgb *`)} matColor, texColor.rgb, vcolorExt.rgb, colorMixMode);
    float opacity_ = layerOpacity * mixExternalOpacity(${T(X,`vColor.a * `)} opacity, texColor.a, vcolorExt.a, opacityMixMode);

    ${fe?`mat3 tangentSpace = computeTangentSpace(${Z?`normal`:`normal, vpos, vuv0`});\n            vec3 shadingNormal = computeTextureNormal(tangentSpace, ${pe?`normalUV`:`vuv0`});`:`vec3 shadingNormal = normal;`}
    vec3 normalGround = ${le?`normalize(posWorld);`:`vec3(0.0, 0.0, 1.0);`}

    ${T(J,w`
          float snow = getSnow(normal, normalGround);
          albedo = mix(albedo, vec3(1), snow);
          shadingNormal = mix(shadingNormal, normal, snow);
          ssao = mix(ssao, 1.0, snow);`)}

    vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;

    ${Y===1||Y===2?w`
            float additionalAmbientIrradiance = additionalAmbientIrradianceFactor * mainLightIntensity[2];
            ${T(J,`mrr = applySnowToMRR(mrr, snow);`)}
            vec3 shadedColor = evaluateSceneLightingPBR(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, shadingParams.viewDirection, normalGround, mrr, additionalAmbientIrradiance);`:w`vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight);`}
    vec4 finalColor = vec4(shadedColor, opacity_);
    outputColorHighlightOID(finalColor, vpos, albedo ${T(J,`, snow`)});
  `),E}var H=Object.freeze(Object.defineProperty({__proto__:null,build:V},Symbol.toStringTag,{value:`Module`}));export{H as n,V as t};
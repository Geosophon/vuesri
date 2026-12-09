import{a as e,i as t,n,r,t as i}from"./chunk-DlesEMoc.js";import{c as a}from"./chunk-Caa_TWc6.js";import{r as o}from"./chunk-D2nOUFno.js";import{t as s}from"./chunk-BKZ-CNdJ.js";import{a as c,i as l,t as u}from"./chunk-dANCzOJn.js";import{t as d}from"./chunk-bWNBKhyW.js";import{t as f}from"./chunk-nuLxoCOb.js";import{t as p}from"./chunk-5wxCJeza.js";import{r as m}from"./chunk-CaPo5Nvn.js";import{i as h,n as g,r as _,t as v}from"./chunk-CRKR6HzY.js";import{r as y,t as b}from"./chunk-B8RSlmPw.js";import{a as x,r as S,t as C}from"./chunk-CsOADYHM.js";import{n as w,t as T}from"./chunk-BJWVkS57.js";import{t as E}from"./chunk-Chb-qvct.js";import{n as D,t as O}from"./chunk-Cm0-c-Ms.js";import{n as k,t as A}from"./chunk-CO5ypqn4.js";import{t as j}from"./chunk-DLMC9Zqj.js";import{t as ee}from"./chunk-CnK4cvAu.js";import{t as M}from"./chunk-DJ3JXRFG.js";import{n as N,t as P}from"./chunk-ESansrKa.js";import{t as F}from"./chunk-VEhoyFPy.js";import{n as I}from"./chunk-DeHCukLK.js";import{t as L}from"./chunk-Bd-7bo3B.js";import{t as R}from"./chunk-Dwh2LojS.js";import{t as z}from"./chunk-BA4kZ9PI.js";function B(B){let V=new R,{attributes:H,vertex:U,fragment:W,varyings:G}=V,{output:K,offsetBackfaces:q,pbrMode:J,snowCover:Y,spherical:X}=B,Z=J===1||J===2;if(k(U,B),H.add(`position`,`vec3`),G.add(`vpos`,`vec3`,{invariant:!0}),V.include(u,B),V.include(r,B),V.include(m,B),V.include(E,B),!a(K))return V.include(i,B),V;A(V.vertex,B),V.include(d,B),V.include(s),q&&V.include(e),G.add(`vNormalWorld`,`vec3`),G.add(`localvpos`,`vec3`,{invariant:!0}),V.include(f,B),V.include(n,B),V.include(t,B),V.include(p,B),U.include(c),U.include(l),U.uniforms.add(new ee(`externalColor`,e=>e.externalColor,{supportsNaN:!0})),G.add(`vcolorExt`,`vec4`),V.include(B.instancedDoublePrecision?S:C,B),U.main.add(N`
    forwardNormalizedVertexColor();

    MaskedColor maskedColorExt =
      applySymbolColor(applyVVColor(applyInstanceColor(createMaskedFromNaNColor(externalColor))));

    vcolorExt = maskedColorExt.color;
    forwardColorMixMode(maskedColorExt.mask);

    bool alphaCut = opacityMixMode != ${N.int(I.ignore)} && vcolorExt.a < ${N.float(z)};
    vpos = getVertexInLocalOriginSpace();

    localvpos = vpos - view[3].xyz;
    vpos = subtractOrigin(vpos);
    vNormalWorld = dpNormal(vvLocalNormal(normalModel()));
    vpos = addVerticalOffset(vpos, localOrigin);
    vec4 basePosition = transformPosition(proj, view, vpos);

    forwardViewPosDepth((view * vec4(vpos, 1.0)).xyz);
    forwardTextureCoordinates();
    forwardLinearDepthToReadShadowMap();
    gl_Position = alphaCut ? vec4(1e38, 1e38, 1e38, 1.0) :
    ${P(q,`offsetBackfacingClipPosition(basePosition, vpos, vNormalWorld, cameraPosition);`,`basePosition;`)}
  `);let{hasColorTexture:Q,hasColorTextureTransform:$}=B;return V.include(v,B),W.include(h,B),V.include(D,B),W.include(o,B),V.include(L,B),A(W,B),y(W),g(W),_(W),W.uniforms.add(U.uniforms.get(`localOrigin`),U.uniforms.get(`view`),new j(`ambient`,e=>e.ambient),new j(`diffuse`,e=>e.diffuse),new M(`opacity`,e=>e.opacity),new M(`layerOpacity`,e=>e.layerOpacity)),Q&&W.uniforms.add(new F(`tex`,e=>e.texture)),V.include(w,B),W.include(x,B),W.include(O),W.include(T,B),b(W),W.main.add(N`
      discardBySlice(vpos);
      discardByTerrainDepth();
      vec4 texColor = ${Q?`texture(tex, ${$?`colorUV`:`vuv0`})`:` vec4(1.0)`};
      ${P(Q,`${P(B.textureAlphaPremultiplied,`texColor.rgb /= texColor.a;`)}\n        discardOrAdjustAlpha(texColor);`)}
      vec3 viewDirection = normalize(vpos - cameraPosition);
      applyPBRFactors();
      float ssao = evaluateAmbientOcclusionInverse();
      ssao *= getBakedOcclusion();

      float additionalAmbientScale = additionalDirectedAmbientLight(vpos + localOrigin);
      vec3 additionalLight = ssao * mainLightIntensity * additionalAmbientScale * ambientBoostFactor * lightingGlobalFactor;
      float shadow = readShadow(additionalAmbientScale, vpos);
      vec3 matColor = max(ambient, diffuse);
      ${B.hasVertexColors?N`vec3 albedo = mixExternalColor(vColor.rgb * matColor, texColor.rgb, vcolorExt.rgb, colorMixMode);
             float opacity_ = layerOpacity * mixExternalOpacity(vColor.a * opacity, texColor.a, vcolorExt.a, opacityMixMode);`:N`vec3 albedo = mixExternalColor(matColor, texColor.rgb, vcolorExt.rgb, colorMixMode);
             float opacity_ = layerOpacity * mixExternalOpacity(opacity, texColor.a, vcolorExt.a, opacityMixMode);`}

      vec3 shadingNormal = normalize(vNormalWorld);
      vec3 groundNormal = ${X?`normalize(vpos + localOrigin)`:`vec3(0.0, 0.0, 1.0)`};

      ${P(Y,`vec3 faceNormal = screenDerivativeNormal(vpos);
         float snow = getRealisticTreeSnow(faceNormal, shadingNormal, groundNormal);
         albedo = mix(albedo, vec3(1), snow);`)}

      ${N`albedo *= 1.2;
             vec3 viewForward = vec3(view[0][2], view[1][2], view[2][2]);
             float alignmentLightView = clamp(dot(viewForward, -mainLightDirection), 0.0, 1.0);
             float transmittance = 1.0 - clamp(dot(viewForward, shadingNormal), 0.0, 1.0);
             float treeRadialFalloff = vColor.r;
             float backLightFactor = 0.5 * treeRadialFalloff * alignmentLightView * transmittance * (1.0 - shadow);
             additionalLight += backLightFactor * mainLightIntensity;`}

      ${Z?N`float additionalAmbientIrradiance = additionalAmbientIrradianceFactor * mainLightIntensity[2];
            ${P(Y,`mrr = applySnowToMRR(mrr, snow);`)}
            vec3 shadedColor = evaluateSceneLightingPBR(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight, viewDirection, groundNormal, mrr, additionalAmbientIrradiance);`:N`vec3 shadedColor = evaluateSceneLighting(shadingNormal, albedo, shadow, 1.0 - ssao, additionalLight);`}
      vec4 finalColor = vec4(shadedColor, opacity_);
      outputColorHighlightOID(finalColor, vpos, albedo ${P(Y,`, 1.0`)});`),V}var V=Object.freeze(Object.defineProperty({__proto__:null,build:B},Symbol.toStringTag,{value:`Module`}));export{V as n,B as t};
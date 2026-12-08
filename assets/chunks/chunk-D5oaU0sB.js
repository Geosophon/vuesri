import{S as e,y as t}from"./chunk-tQBtdhS0.js";import{i as n}from"./chunk-D0-3-NlA.js";import{a as r,t as i}from"./chunk-BiwnP2yY.js";import{r as a}from"./chunk-DJTyyaVW.js";import{n as o}from"./chunk-D2nOUFno.js";import{t as s}from"./chunk-B5YEfTR_.js";import{n as c,r as l,t as u}from"./chunk-oblUFKBL.js";import{t as d}from"./chunk-Chb-qvct.js";import{n as f,t as p}from"./chunk-ESansrKa.js";import{t as ee}from"./chunk-B1hC7ZJB.js";import{t as m}from"./chunk-4tLT36SG.js";import{t as h}from"./chunk-BUBl5WJE.js";import{n as g,r as _,t as v}from"./chunk--M4QMl4h.js";import{i as te}from"./chunk-CO5ypqn4.js";import{t as y}from"./chunk-Diluiz4P.js";import{t as b}from"./chunk-DM0zXvJF.js";import{t as x}from"./chunk-DzjTQZpJ.js";import{t as S}from"./chunk-CnK4cvAu.js";import{t as C}from"./chunk-DJF1A2qH.js";import{t as w}from"./chunk-DJ3JXRFG.js";import{t as T}from"./chunk-DC0S6USI.js";import{t as E}from"./chunk-VEhoyFPy.js";import{t as D}from"./chunk-Dwh2LojS.js";import{t as O}from"./chunk-BA4kZ9PI.js";function k(e,t){let{vertex:n,fragment:r}=e;e.include(d,t),n.include(c),n.main.add(f`vec4 posProjCenter;
if (dot(position, position) > 0.0) {
ProjectHUDAux projectAux;
vec4 posProj = projectPositionHUD(projectAux);
posProjCenter = alignToPixelCenter(posProj, viewport.zw);
forwardViewPosDepth(projectAux.posView);
vec3 vpos = projectAux.posModel;
if (rejectBySlice(vpos)) {
posProjCenter = vec4(1e038, 1e038, 1e038, 1.0);
}
} else {
posProjCenter = vec4(1e038, 1e038, 1e038, 1.0);
}
gl_Position = posProjCenter;
gl_PointSize = 1.0;`),r.main.add(f`fragColor = vec4(1);
if(discardByTerrainDepth()) {
fragColor.g = 0.5;
}`)}function A(e){let n=new D,{signedDistanceFieldEnabled:d,occlusionTestEnabled:A,horizonCullingEnabled:N,pixelSnappingEnabled:F,hasScreenSizePerspective:L,debugDrawLabelBorder:R,hasVVSize:z,hasVVColor:B,hasRotation:V,occludedFragmentFade:H,sampleSignedDistanceFieldTexelCenter:U}=e;n.include(l,e),n.vertex.include(o,e);let{occlusionPass:W,output:G,oitPass:K}=e;if(W)return n.include(k,e),n;let{vertex:q,fragment:J}=n;n.include(g),n.include(m,e),n.include(s,e),A&&n.include(u),J.include(h),n.varyings.add(`vcolor`,`vec4`),n.varyings.add(`vtc`,`vec2`),n.varyings.add(`vsize`,`vec2`);let Y=G===9,X=Y&&A;X&&n.varyings.add(`voccluded`,`float`),q.uniforms.add(new b(`viewport`,e=>e.camera.fullViewport),new y(`screenOffset`,(e,n)=>t(P,2*e.screenOffset[0]*n.camera.pixelRatio,2*e.screenOffset[1]*n.camera.pixelRatio)),new y(`anchorPosition`,e=>M(e)),new S(`materialColor`,e=>e.color),new w(`materialRotation`,e=>e.rotation),new E(`tex`,e=>e.texture)),te(q),d&&(q.uniforms.add(new S(`outlineColor`,e=>e.outlineColor)),J.uniforms.add(new S(`outlineColor`,e=>j(e)?e.outlineColor:i),new w(`outlineSize`,e=>j(e)?e.outlineSize:0))),N&&q.uniforms.add(new x(`pointDistanceSphere`,(e,t)=>{let n=t.camera.eye,i=e.origin;return r(i[0]-n[0],i[1]-n[1],i[2]-n[2],a.radius)})),F&&q.include(c),L&&(_(q),v(q)),R&&n.varyings.add(`debugBorderCoords`,`vec4`),n.attributes.add(`uv0`,`vec2`),n.attributes.add(`uvi`,`vec4`),n.attributes.add(`color`,`vec4`),n.attributes.add(`size`,`vec2`),n.attributes.add(`rotation`,`float`),(z||B)&&n.attributes.add(`featureAttribute`,`vec4`),q.code.add(N?f`bool behindHorizon(vec3 posModel) {
vec3 camToEarthCenter = pointDistanceSphere.xyz - localOrigin;
vec3 camToPos = pointDistanceSphere.xyz + posModel;
float earthRadius = pointDistanceSphere.w;
float a = dot(camToPos, camToPos);
float b = dot(camToPos, camToEarthCenter);
float c = dot(camToEarthCenter, camToEarthCenter) - earthRadius * earthRadius;
return b > 0.0 && b < a && b * b  > a * c;
}`:f`bool behindHorizon(vec3 posModel) { return false; }`),q.main.add(f`
    ProjectHUDAux projectAux;
    vec4 posProj = projectPositionHUD(projectAux);
    forwardObjectAndLayerIdColor();

    if (rejectBySlice(projectAux.posModel)) {
      // Project outside of clip plane
      gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
      return;
    }

    if (behindHorizon(projectAux.posModel)) {
      // Project outside of clip plane
      gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
      return;
    }

    vec2 inputSize;
    ${p(L,f`
        inputSize = screenSizePerspectiveScaleVec2(size, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspective);
        vec2 screenOffsetScaled = screenSizePerspectiveScaleVec2(screenOffset, projectAux.absCosAngle, projectAux.distanceToCamera, screenSizePerspectiveAlignment);`,f`
        inputSize = size;
        vec2 screenOffsetScaled = screenOffset;`)}
    ${p(z,f`inputSize *= vvScale(featureAttribute).xx;`)}

    vec2 combinedSize = inputSize * pixelRatio;
    vec4 quadOffset = vec4(0.0);

    ${p(A,f`
    bool visible = testHUDVisibility(posProj);
    if (!visible) {
      vtc = vec2(0.0);
      ${p(R,`debugBorderCoords = vec4(0.5, 0.5, 1.5 / combinedSize);`)}
      return;
    }`)}
    ${p(X,f`voccluded = visible ? 0.0 : 1.0;`)}
  `);let Z=f`
      vec2 uv = mix(uvi.xy, uvi.zw, bvec2(uv0));
      vec2 texSize = vec2(textureSize(tex, 0));
      uv = mix(vec2(1.0), uv / texSize, lessThan(uv, vec2(${I})));
      quadOffset.xy = (uv0 - anchorPosition) * 2.0 * combinedSize;

      ${p(V,f`
          float angle = radians(materialRotation + rotation);
          float cosAngle = cos(angle);
          float sinAngle = sin(angle);
          mat2 rotate = mat2(cosAngle, -sinAngle, sinAngle,  cosAngle);

          quadOffset.xy = rotate * quadOffset.xy;
        `)}

      quadOffset.xy = (quadOffset.xy + screenOffsetScaled) / viewport.zw * posProj.w;
  `,ne=F?d?f`posProj = alignToPixelOrigin(posProj, viewport.zw) + quadOffset;`:f`posProj += quadOffset;
if (inputSize.x == size.x) {
posProj = alignToPixelOrigin(posProj, viewport.zw);
}`:f`posProj += quadOffset;`;q.main.add(f`
    ${Z}
    ${B?`vcolor = interpolateVVColor(featureAttribute.y) * materialColor;`:`vcolor = color / 255.0 * materialColor;`}

    ${p(G===10,f`vcolor.a = 1.0;`)}

    bool alphaDiscard = vcolor.a < ${f.float(O)};
    ${p(d,`alphaDiscard = alphaDiscard && outlineColor.a < ${f.float(O)};`)}
    if (alphaDiscard) {
      // "early discard" if both symbol color (= fill) and outline color (if applicable) are transparent
      gl_Position = vec4(1e38, 1e38, 1e38, 1.0);
      return;
    } else {
      ${ne}
      gl_Position = posProj;
    }

    vtc = uv;

    ${p(R,f`debugBorderCoords = vec4(uv01, 1.5 / combinedSize);`)}
    vsize = inputSize;
  `),J.uniforms.add(new E(`tex`,e=>e.texture)),H&&!Y&&J.uniforms.add(new T(`depthMap`,e=>e.mainDepth),new C(`occludedOpacity`,e=>e.hudOccludedFragmentOpacity));let Q=R?f`(isBorder > 0.0 ? 0.0 : ${f.float(O)})`:f.float(O),$=f`
    ${p(R,f`float isBorder = float(any(lessThan(debugBorderCoords.xy, debugBorderCoords.zw)) || any(greaterThan(debugBorderCoords.xy, 1.0 - debugBorderCoords.zw)));`)}

    vec2 samplePos = vtc;

    ${p(U,f`
      float txSize = float(textureSize(tex, 0).x);
      float texelSize = 1.0 / txSize;

      // Calculate how much we have to add/subtract to/from each texel to reach the size of an onscreen pixel
      vec2 scaleFactor = (vsize - txSize) * texelSize;
      samplePos += (vec2(1.0, -1.0) * texelSize) * scaleFactor;`)}

    ${d?f`
      vec4 fillPixelColor = vcolor;

      // Get distance in output units (i.e. pixels)

      float sdf = texture(tex, samplePos).r;
      float pixelDistance = sdf * vsize.x;

      // Create smooth transition from the icon into its outline
      float fillAlphaFactor = clamp(0.5 - pixelDistance, 0.0, 1.0);
      fillPixelColor.a *= fillAlphaFactor;

      if (outlineSize > 0.25) {
        vec4 outlinePixelColor = outlineColor;
        float clampedOutlineSize = min(outlineSize, 0.5*vsize.x);

        // Create smooth transition around outline
        float outlineAlphaFactor = clamp(0.5 - (abs(pixelDistance) - 0.5*clampedOutlineSize), 0.0, 1.0);
        outlinePixelColor.a *= outlineAlphaFactor;

        if (
          outlineAlphaFactor + fillAlphaFactor < ${Q} ||
          fillPixelColor.a + outlinePixelColor.a < ${f.float(O)}
        ) {
          discard;
        }

        // perform un-premultiplied over operator (see https://en.wikipedia.org/wiki/Alpha_compositing#Description)
        float compositeAlpha = outlinePixelColor.a + fillPixelColor.a * (1.0 - outlinePixelColor.a);
        vec3 compositeColor = vec3(outlinePixelColor) * outlinePixelColor.a +
          vec3(fillPixelColor) * fillPixelColor.a * (1.0 - outlinePixelColor.a);

        ${p(!Y,f`fragColor = vec4(compositeColor, compositeAlpha);`)}
      } else {
        if (fillAlphaFactor < ${Q}) {
          discard;
        }

        ${p(!Y,f`fragColor = premultiplyAlpha(fillPixelColor);`)}
      }

      // visualize SDF:
      // fragColor = vec4(clamp(-pixelDistance/vsize.x*2.0, 0.0, 1.0), clamp(pixelDistance/vsize.x*2.0, 0.0, 1.0), 0.0, 1.0);
      `:f`
          vec4 texColor = texture(tex, samplePos, -0.5);
          if (texColor.a < ${Q}) {
            discard;
          }
          ${p(!Y,f`fragColor = texColor * premultiplyAlpha(vcolor);`)}
          `}

    ${p(H&&!Y,f`
        float zSample = texelFetch(depthMap, ivec2(gl_FragCoord.xy), 0).x;
        if (zSample < gl_FragCoord.z) {
          fragColor *= occludedOpacity;
        }
        `)}

    ${p(!Y&&R,f`fragColor = mix(fragColor, vec4(1.0, 0.0, 1.0, 1.0), isBorder * 0.5);`)}
  `;switch(G){case 0:case 1:n.outputs.add(`fragColor`,`vec4`,0),G===1&&n.outputs.add(`fragEmission`,`vec4`,1),K===1&&n.outputs.add(`fragAlpha`,`float`,G===1?2:1),J.main.add(f`
        ${$}
        ${p(K===2,f`fragColor.rgb /= fragColor.a;`)}
        ${p(G===1,f`fragEmission = vec4(0.0);`)}
        ${p(K===1,f`fragAlpha = fragColor.a;`)}`);break;case 10:J.main.add(f`
        ${$}
        outputObjectAndLayerIdColor();`);break;case 9:n.include(ee,e),J.main.add(f`
        ${$}
        outputHighlight(${p(X,f`voccluded == 1.0`,f`false`)});`)}return n}function j(e){return e.outlineColor[3]>0&&e.outlineSize>0}function M(t){return t.textureIsSignedDistanceField?N(t.anchorPosition,t.distanceFieldBoundingBox,P):e(P,t.anchorPosition),P}function N(e,n,r){t(r,e[0]*(n[2]-n[0])+n[0],e[1]*(n[3]-n[1])+n[1])}var P=n(),F=32e3,I=f.float(F),L=Object.freeze(Object.defineProperty({__proto__:null,build:A,calculateAnchorPosition:M,fullUV:F},Symbol.toStringTag,{value:`Module`}));export{F as i,A as n,L as r,M as t};
import{t as e}from"./chunk-E_FXCKxO.js";import{C as t,S as n}from"./chunk-Dn6eDoiI.js";import{n as r,t as i}from"./chunk-ESansrKa.js";import{t as a}from"./chunk-DLMC9Zqj.js";import{t as o}from"./chunk-DJ3JXRFG.js";import{i as s,s as c}from"./chunk-CsvnPRfA.js";import{o as l,t as u}from"./chunk-C1vX1kdU.js";import{n as d,r as f}from"./chunk--M4QMl4h.js";import{t as p}from"./chunk-DJF1A2qH.js";import{t as m}from"./chunk-BTU1Coti.js";import{i as h,t as g}from"./chunk-CO5ypqn4.js";import{t as _}from"./chunk-DKcdzkS6.js";import{t as v}from"./chunk-DdJs7bH0.js";import{n as y}from"./chunk-DSYzcQnK.js";var b=8;function x(e,s){let{vertex:c,attributes:l}=e;c.uniforms.add(new o(`intrinsicWidth`,e=>e.width));let{hasScreenSizePerspective:u,spherical:p}=s;u?(e.include(d,s),f(c),g(c,s),c.uniforms.add(new m(`inverseViewMatrix`,(e,r)=>n(S,t(S,r.camera.viewMatrix,e.origin)))),c.code.add(r`
      float applyLineSizeScreenSizePerspective(float size, vec3 pos) {
        vec3 worldPos = (inverseViewMatrix * vec4(pos, 1)).xyz;
        vec3 groundUp = ${p?r`normalize(worldPos + localOrigin)`:r`vec3(0.0, 0.0, 1.0)`};
        float absCosAngle = abs(dot(groundUp, normalize(worldPos - cameraPosition)));

        return screenSizePerspectiveScaleFloat(size, absCosAngle, length(pos), screenSizePerspective);
      }
    `)):c.code.add(r`float applyLineSizeScreenSizePerspective(float size, vec3 pos) {
return size;
}`),s.hasVVSize?(l.add(`sizeFeatureAttribute`,`float`),c.uniforms.add(new a(`vvSizeMinSize`,e=>e.vvSize.minSize),new a(`vvSizeMaxSize`,e=>e.vvSize.maxSize),new a(`vvSizeOffset`,e=>e.vvSize.offset),new a(`vvSizeFactor`,e=>e.vvSize.factor),new a(`vvSizeFallback`,e=>e.vvSize.fallback)),c.code.add(r`
    float getSize(${i(u,`vec3 pos`)}) {
      float size = isnan(sizeFeatureAttribute)
        ? vvSizeFallback.x
        : intrinsicWidth * clamp(vvSizeOffset + sizeFeatureAttribute * vvSizeFactor, vvSizeMinSize, vvSizeMaxSize).x;

      return ${i(u,`applyLineSizeScreenSizePerspective(size, pos)`,`size`)};
    }
    `)):(l.add(`size`,`float`),c.code.add(r`
    float getSize(${i(u,`vec3 pos`)}) {
      float fullSize = intrinsicWidth * size;
      return ${i(u,`applyLineSizeScreenSizePerspective(fullSize, pos)`,`fullSize`)};
    }
    `)),s.hasVVOpacity?(l.add(`opacityFeatureAttribute`,`float`),c.constants.add(`vvOpacityNumber`,`int`,8),c.uniforms.add(new v(`vvOpacityValues`,e=>e.vvOpacity.values,b),new v(`vvOpacityOpacities`,e=>e.vvOpacity.opacityValues,b),new o(`vvOpacityFallback`,e=>e.vvOpacity.fallback,{supportsNaN:!0})),c.code.add(r`
    float interpolateOpacity(float value) {
      if (value <= vvOpacityValues[0]) {
        return vvOpacityOpacities[0];
      }

      for (int i = 1; i < vvOpacityNumber; ++i) {
        if (vvOpacityValues[i] >= value) {
          float f = (value - vvOpacityValues[i-1]) / (vvOpacityValues[i] - vvOpacityValues[i-1]);
          return mix(vvOpacityOpacities[i-1], vvOpacityOpacities[i], f);
        }
      }

      return vvOpacityOpacities[vvOpacityNumber - 1];
    }

    vec4 applyOpacity(vec4 color) {
      if (isnan(opacityFeatureAttribute)) {
        // If there is a color vv then it will already have taken care of applying the fallback
        return ${i(s.hasVVColor,`color`,`vec4(color.rgb, vvOpacityFallback)`)};
      }

      return vec4(color.rgb, interpolateOpacity(opacityFeatureAttribute));
    }
    `)):c.code.add(r`vec4 applyOpacity(vec4 color) {
return color;
}`),s.hasVVColor?(e.include(_,s),l.add(`colorFeatureAttribute`,`float`),c.code.add(r`vec4 getColor() {
vec4 color = interpolateVVColor(colorFeatureAttribute);
if (isnan(color.r)) {
return vec4(0);
}
return applyOpacity(color);
}`)):(l.add(`color`,`vec4`),c.code.add(r`vec4 getColor() {
return applyOpacity(color);
}`))}var S=e();function C(e){e.vertex.code.add(`#define noPerspectiveWrite(x, w) (x * w)`)}function w(e){e.fragment.code.add(`#define noPerspectiveRead(x) (x * gl_FragCoord.w)`)}var T=6.4,E=.25;function D(e,t){let n=y(e,64,32,T),r=new l(64);return r.internalFormat=s.R16F,r.dataType=c.FLOAT,r.pixelFormat=6403,r.wrapMode=33071,new u(t,r,n)}function O(e,t){let n=e.vertex,a=t.hasScreenSizePerspective;h(n),n.uniforms.get(`markerScale`)??n.constants.add(`markerScale`,`float`,1),n.constants.add(`markerSizePerLineWidth`,`float`,10).code.add(r`
  float getLineWidth(${i(a,`vec3 pos`)}) {
     return max(getSize(${i(a,`pos`)}), 1.0) * pixelRatio;
  }

  float getScreenMarkerSize(float lineWidth) {
    return markerScale * markerSizePerLineWidth * lineWidth;
  }
  `),t.space===2&&(n.constants.add(`maxSegmentLengthFraction`,`float`,.45),n.uniforms.add(new p(`perRenderPixelRatio`,e=>e.camera.perRenderPixelRatio)),n.code.add(r`
  bool areWorldMarkersHidden(vec3 pos, vec3 other) {
    vec3 midPoint = mix(pos, other, 0.5);
    float distanceToCamera = length(midPoint);
    float screenToWorldRatio = perRenderPixelRatio * distanceToCamera * 0.5;
    float worldMarkerSize = getScreenMarkerSize(getLineWidth(${i(a,`pos`)})) * screenToWorldRatio;
    float segmentLen = length(pos - other);
    return worldMarkerSize > maxSegmentLengthFraction * segmentLen;
  }

  float getWorldMarkerSize(vec3 pos) {
    float distanceToCamera = length(pos);
    float screenToWorldRatio = perRenderPixelRatio * distanceToCamera * 0.5;
    return getScreenMarkerSize(getLineWidth(${i(a,`pos`)})) * screenToWorldRatio;
  }
  `))}export{C as a,w as i,E as n,x as o,D as r,O as t};
import{r as e}from"./chunk-D2nOUFno.js";import{t}from"./chunk-B5YEfTR_.js";import{a as n,i as r,o as i,t as a}from"./chunk-BD7yUY7_.js";import{i as o,n as s,t as c}from"./chunk-CO5ypqn4.js";import{t as l}from"./chunk-CnK4cvAu.js";import{t as u}from"./chunk-DJF1A2qH.js";import{t as d}from"./chunk-DJ3JXRFG.js";import{n as f,t as p}from"./chunk-ESansrKa.js";import{t as m}from"./chunk-VEhoyFPy.js";import{d as h}from"./chunk-C2FcCgrH.js";import{i as g,s as _}from"./chunk-CsvnPRfA.js";import{o as v,t as y}from"./chunk-C1vX1kdU.js";import{d as b}from"./chunk-D4SPnUmQ.js";import{i as x,t as S}from"./chunk-BiwnP2yY.js";import{t as C}from"./chunk-Bq0T7uLy.js";import{t as w}from"./chunk-Chb-qvct.js";import{t as T}from"./chunk-BUBl5WJE.js";import{t as E}from"./chunk-Dmzna3c1.js";import{t as D}from"./chunk-DM0zXvJF.js";import{t as O}from"./chunk-Ddmislnq.js";import{t as k}from"./chunk-Bd-7bo3B.js";import{t as A}from"./chunk-Dwh2LojS.js";import{t as j}from"./chunk-BA4kZ9PI.js";var M=class{constructor(e,t,n){this._createTexture=e,this._parametersKey=t,this._repository=new Map,this._orphanCache=n.newCache(`procedural-texture-repository:${h()}`,e=>e.dispose())}destroy(){for(let{texture:e}of this._repository.values())e.dispose();this._repository.clear(),this._orphanCache.destroy()}swap(e,t=null){let n=this._acquire(e);return this.release(t),n}release(e){if(e==null)return;let t=this._parametersKey(e),n=this._repository.get(t);if(n&&(n.refCount--,n.refCount===0)){this._repository.delete(t);let{texture:e}=n;this._orphanCache.put(t,e)}}_acquire(e){if(e==null)return null;let t=this._parametersKey(e),n=this._repository.get(t);if(n)return n.refCount++,n.texture;let r=this._orphanCache.pop(t)??this._createTexture(e),i=new N(r);return this._repository.set(t,i),r}},N=class{constructor(e){this.texture=e,this.refCount=1}};function P(e,t){return new M(t=>{let{data:n,textureSize:r}=F(t),i=new v(r,1);return i.dataType=_.FLOAT,i.pixelFormat=6403,i.internalFormat=g.R16F,i.wrapMode=10497,new y(e,i,n)},e=>`${e.pattern.join(`,`)}-r${e.pixelRatio}`,t)}function F(e){let t=I(e),n=1/e.pixelRatio,r=L(e),i=[],a=1;for(let e of t){for(let t=0;t<e;t++){let r=a*(Math.min(t,e-1-t)+.5)*n;i.push(r)}a=-a}let o=Math.round(t[0]/2);return{data:new Float32Array([...i.slice(o),...i.slice(0,o)]),textureSize:r}}function I(e){return e.pattern.map(t=>Math.round(t*e.pixelRatio))}function L(e){if(e==null)return 1;let t=I(e);return Math.floor(t.reduce((e,t)=>e+t))}function R(e){return e==null?S:e.length===4?e:b(z,e[0],e[1],e[2],1)}var z=x();function B(e,t){if(!t.stippleEnabled)return void e.fragment.code.add(f`float getStippleAlpha(float lineWidth) { return 1.0; }
void discardByStippleAlpha(float stippleAlpha, float threshold) {}
vec4 blendStipple(vec4 color, float stippleAlpha) { return color; }`);let n=!(t.draped&&t.stipplePreferContinuous),{vertex:i,fragment:a}=e;t.draped||(c(i,t),i.uniforms.add(new u(`worldToScreenPerDistanceRatio`,({camera:e})=>1/e.perScreenPixelRatio)).code.add(f`float computeWorldToScreenRatio(vec3 segmentCenter) {
float segmentDistanceToCamera = length(segmentCenter - cameraPosition);
return worldToScreenPerDistanceRatio / segmentDistanceToCamera;
}`)),e.varyings.add(`vStippleDistance`,`float`),e.varyings.add(`vStippleDistanceLimits`,`vec2`),e.varyings.add(`vStipplePatternStretch`,`float`),i.code.add(f`
    float discretizeWorldToScreenRatio(float worldToScreenRatio) {
      float step = ${f.float(H)};

      float discreteWorldToScreenRatio = log(worldToScreenRatio);
      discreteWorldToScreenRatio = ceil(discreteWorldToScreenRatio / step) * step;
      discreteWorldToScreenRatio = exp(discreteWorldToScreenRatio);
      return discreteWorldToScreenRatio;
    }
  `),o(i),i.code.add(f`
    vec2 computeStippleDistanceLimits(float startPseudoScreen, float segmentLengthPseudoScreen, float segmentLengthScreen, float patternLength) {

      // First check if the segment is long enough to support fully screen space patterns.
      // Force sparse mode for segments that are very large in screen space even if it is not allowed,
      // to avoid imprecision from calculating with large floats.
      if (segmentLengthPseudoScreen >= ${n?`patternLength`:`1e4`}) {
        // Round the screen length to get an integer number of pattern repetitions (minimum 1).
        float repetitions = segmentLengthScreen / (patternLength * pixelRatio);
        float flooredRepetitions = max(1.0, floor(repetitions + 0.5));
        float segmentLengthScreenRounded = flooredRepetitions * patternLength;

        float stretch = repetitions / flooredRepetitions;

        // We need to impose a lower bound on the stretch factor to prevent the dots from merging together when there is only 1 repetition.
        // 0.75 is the lowest possible stretch value for flooredRepetitions > 1, so it makes sense as lower bound.
        vStipplePatternStretch = max(0.75, stretch);

        return vec2(0.0, segmentLengthScreenRounded);
      }
      return vec2(startPseudoScreen, startPseudoScreen + segmentLengthPseudoScreen);
    }
  `),a.uniforms.add(new m(`stipplePatternTexture`,e=>e.stippleTexture),new d(`stipplePatternPixelSizeInv`,e=>1/V(e))),t.stippleOffColorEnabled&&a.uniforms.add(new l(`stippleOffColor`,e=>R(e.stippleOffColor))),e.include(r),a.code.add(f`float getStippleSDF(out bool isClamped) {
float stippleDistanceClamped = noPerspectiveRead(clamp(vStippleDistance, vStippleDistanceLimits.x, vStippleDistanceLimits.y));
float lineSizeInv = noPerspectiveRead(vLineSizeInv);
vec2 aaCorrectedLimits = vStippleDistanceLimits + vec2(1.0, -1.0) / gl_FragCoord.w;
isClamped = vStippleDistance < aaCorrectedLimits.x || vStippleDistance > aaCorrectedLimits.y;
float u = stippleDistanceClamped * stipplePatternPixelSizeInv * lineSizeInv;
u = fract(u);
float sdf = texture(stipplePatternTexture, vec2(u, 0.5)).r;
return (sdf - 0.5) * vStipplePatternStretch + 0.5;
}
float getStippleSDF() {
bool ignored;
return getStippleSDF(ignored);
}
float getStippleAlpha(float lineWidth) {
bool isClamped;
float stippleSDF = getStippleSDF(isClamped);
float antiAliasedResult = clamp(stippleSDF * lineWidth + 0.5, 0.0, 1.0);
return isClamped ? floor(antiAliasedResult + 0.5) : antiAliasedResult;
}`),a.code.add(f`
    void discardByStippleAlpha(float stippleAlpha, float threshold) {
     ${p(!t.stippleOffColorEnabled,`if (stippleAlpha < threshold) { discard; }`)}
    }

    vec4 blendStipple(vec4 color, float stippleAlpha) {
      return ${t.stippleOffColorEnabled?`mix(color, stippleOffColor, stippleAlpha)`:`vec4(color.rgb, color.a * stippleAlpha)`};
    }
  `)}function V(e){let t=e.stipplePattern;return t?L(e.stipplePattern)/t.pixelRatio:1}var H=.4;function U(e,t){if(!t.hasAnimation)return;let{attributes:n,varyings:r,vertex:i,fragment:a}=e;n.add(`timeStamps`,`vec4`),r.add(`vTimeStamp`,`float`),r.add(`vFirstTime`,`float`),r.add(`vLastTime`,`float`),r.add(`vTransitionType`,`float`),i.main.add(f`vTimeStamp = timeStamps.x;
vFirstTime = timeStamps.y;
vLastTime = timeStamps.z;
vTransitionType = timeStamps.w;`);let{animation:o}=t;o===3&&a.constants.add(`decayRate`,`float`,2.3),a.code.add(f`
    float getTrailOpacity(float x) {
      ${W(o)}
    }`),a.uniforms.add(new d(`timeElapsed`,e=>e.timeElapsed),new d(`trailLength`,e=>e.trailLength),new d(`speed`,e=>e.animationSpeed),new l(`timingOptions`,e=>b(G,e.startTime,e.endTime,e.fadeInTime,e.fadeOutTime))),a.code.add(f`float fadeIn(float x) {
return smoothstep(0.0, timingOptions[2], x);
}
float fadeOut(float x) {
return isinf(timingOptions[3]) ? 1.0 : smoothstep(timingOptions[3], 0.0, x);
}`),a.code.add(f`vec4 animate(vec4 color) {
float startTime = timingOptions[0];
float endTime = timingOptions[1];
float totalTime = vLastTime - vFirstTime;
float actualEndTime = int(vTransitionType) == 2 ? min(endTime, startTime + vLastTime / speed) : endTime;
vec4 animatedColor = color;
if (speed == 0.0) {
animatedColor.a *= getTrailOpacity((totalTime - (vTimeStamp - vFirstTime)) / trailLength);
animatedColor.a *= isinf(actualEndTime) ? 1.0 : fadeOut(timeElapsed - actualEndTime);
animatedColor.a *= fadeIn(timeElapsed - startTime);
return animatedColor;
}
float relativeStartTime = mod(startTime, totalTime);
float vHeadRelativeToFirst = mod((timeElapsed - relativeStartTime) * speed - vFirstTime, totalTime);
float vRelativeToHead = vHeadRelativeToFirst + vFirstTime - vTimeStamp;
bool inPreviousCycle = vRelativeToHead < 0.0;
vRelativeToHead += inPreviousCycle ? totalTime : 0.0;
float vAbsoluteTime = timeElapsed - vRelativeToHead / speed;
if (vAbsoluteTime > actualEndTime) {
vRelativeToHead = (timeElapsed - relativeStartTime) * speed - vTimeStamp;
vAbsoluteTime = timeElapsed - vRelativeToHead / speed;
}
animatedColor *= step(startTime, vAbsoluteTime);
animatedColor *= step(vAbsoluteTime, actualEndTime);
animatedColor.a *= isinf(actualEndTime) ? 1.0 : fadeOut(timeElapsed - actualEndTime);
animatedColor.a *= inPreviousCycle ? fadeOut(vHeadRelativeToFirst / speed) : 1.0;
animatedColor.a *= getTrailOpacity(vRelativeToHead / trailLength);
animatedColor.a *= int(vTransitionType) == 0 ? fadeIn(vAbsoluteTime - startTime) : 1.0;
animatedColor.a *= fadeIn(vTimeStamp - vFirstTime);
return animatedColor;
}`)}function W(e){switch(e){case 2:return`return x >= 0.0 && x <= 1.0 ? 1.0 : 0.0;`;case 3:return`float cutOff = exp(-decayRate);
        return (exp(-decayRate * x) - cutOff) / (1.0 - cutOff);`;default:return`return 1.0;`}}var G=x(),K=1;function q(c){let m=new A,{attributes:h,varyings:g,vertex:_,fragment:v}=m,{applyMarkerOffset:y,draped:b,output:x,capType:S,stippleEnabled:M,falloffEnabled:N,roundJoins:P,wireframe:F,innerColorEnabled:I,hasAnimation:L,hasScreenSizePerspective:R}=c;v.include(C),m.include(i,c),m.include(B,c),m.include(t,c),m.include(w,c),m.include(U,c);let z=y&&!b;z&&(_.uniforms.add(new d(`markerScale`,e=>e.markerScale)),m.include(a,{space:2,hasScreenSizePerspective:R})),s(_,c),_.uniforms.add(new O(`inverseProjectionMatrix`,e=>e.camera.inverseProjectionMatrix),new E(`nearFar`,e=>e.camera.nearFar),new d(`miterLimit`,e=>e.join===`miter`?e.miterLimit:0),new D(`viewport`,e=>e.camera.fullViewport)),_.constants.add(`LARGE_HALF_FLOAT`,`float`,65500),h.add(`position`,`vec3`),h.add(`previousDelta`,`vec4`),h.add(`nextDelta`,`vec4`),h.add(`lineParameters`,`vec2`),h.add(`u0`,`float`),g.add(`vColor`,`vec4`),g.add(`vpos`,`vec3`,{invariant:!0}),g.add(`vLineDistance`,`float`),g.add(`vLineWidth`,`float`);let H=M;H&&g.add(`vLineSizeInv`,`float`);let W=S===2,G=M&&W,K=N||G;K&&g.add(`vLineDistanceNorm`,`float`),W&&(g.add(`vSegmentSDF`,`float`),g.add(`vReverseSegmentSDF`,`float`)),_.code.add(f`vec2 perpendicular(vec2 v) {
return vec2(v.y, -v.x);
}
float interp(float ncp, vec4 a, vec4 b) {
return (-ncp - a.z) / (b.z - a.z);
}
vec2 rotate(vec2 v, float a) {
float s = sin(a);
float c = cos(a);
mat2 m = mat2(c, -s, s, c);
return m * v;
}`),_.code.add(f`vec4 projectAndScale(vec4 pos) {
vec4 posNdc = proj * pos;
posNdc.xy *= viewport.zw / posNdc.w;
return posNdc;
}`),_.code.add(f`void clip(
inout vec4 pos,
inout vec4 prev,
inout vec4 next,
bool isStartVertex
) {
float vnp = nearFar[0] * 0.99;
if (pos.z > -nearFar[0]) {
if (!isStartVertex) {
if (prev.z < -nearFar[0]) {
pos = mix(prev, pos, interp(vnp, prev, pos));
next = pos;
} else {
pos = vec4(0.0, 0.0, 0.0, 1.0);
}
} else {
if (next.z < -nearFar[0]) {
pos = mix(pos, next, interp(vnp, pos, next));
prev = pos;
} else {
pos = vec4(0.0, 0.0, 0.0, 1.0);
}
}
} else {
if (prev.z > -nearFar[0]) {
prev = mix(pos, prev, interp(vnp, pos, prev));
}
if (next.z > -nearFar[0]) {
next = mix(next, pos, interp(vnp, next, pos));
}
}
}`),o(_),_.constants.add(`aaWidth`,`float`,+!M).main.add(f`bool isStartVertex = abs(abs(lineParameters.y) - 3.0) == 1.0;
vec3 prevPosition = position + previousDelta.xyz * previousDelta.w;
vec3 nextPosition = position + nextDelta.xyz * nextDelta.w;
float coverage = 1.0;
if (lineParameters.y == 0.0) {
gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
}
else {
vec4 pos  = view * vec4(position, 1.0);
vec4 prev = view * vec4(prevPosition, 1.0);
vec4 next = view * vec4(nextPosition, 1.0);
bool isJoin = abs(lineParameters.y) < 3.0;`),z&&_.main.add(f`vec4 other = isStartVertex ? next : prev;
bool markersHidden = areWorldMarkersHidden(pos.xyz, other.xyz);
if (!isJoin && !markersHidden) {
pos.xyz += normalize(other.xyz - pos.xyz) * getWorldMarkerSize(pos.xyz) * 0.5;
}`),m.include(n),_.main.add(f`
      clip(pos, prev, next, isStartVertex);

      vec3 clippedPos = pos.xyz;
      vec3 clippedCenter = mix(pos.xyz, isStartVertex ? next.xyz : prev.xyz, 0.5);

      forwardViewPosDepth(pos.xyz);

      pos = projectAndScale(pos);
      next = projectAndScale(next);
      prev = projectAndScale(prev);

      vec2 left = (pos.xy - prev.xy);
      vec2 right = (next.xy - pos.xy);

      float leftLen = length(left);
      float rightLen = length(right);

      float lineSize = getSize(${p(R,`clippedPos`)});
      ${p(M&&R,`float patternLineSize = getSize(clippedCenter);`)}
      ${p(M&&!R,`float patternLineSize = lineSize;`)}

      if (lineSize < 1.0) {
        coverage = lineSize; // convert sub-pixel coverage to alpha
        lineSize = 1.0;
      }
      lineSize += aaWidth;

      float lineWidth = lineSize * pixelRatio;
      vLineWidth = noPerspectiveWrite(lineWidth, pos.w);
      ${H?f`vLineSizeInv = noPerspectiveWrite(1.0 / lineSize, pos.w);`:``}
  `),(M||W)&&_.main.add(f`
      float isEndVertex = float(!isStartVertex);
      vec2 segmentOrigin = mix(pos.xy, prev.xy, isEndVertex);
      vec2 segment = mix(right, left, isEndVertex);
      ${W?f`vec2 segmentEnd = mix(next.xy, pos.xy, isEndVertex);`:``}
    `),_.main.add(f`left = (leftLen > 0.001) ? left/leftLen : vec2(0.0, 0.0);
right = (rightLen > 0.001) ? right/rightLen : vec2(0.0, 0.0);
vec2 capDisplacementDir = vec2(0, 0);
vec2 joinDisplacementDir = vec2(0, 0);
float displacementLen = lineWidth;
if (isJoin) {
bool isOutside = (left.x * right.y - left.y * right.x) * lineParameters.y > 0.0;
joinDisplacementDir = normalize(left + right);
joinDisplacementDir = perpendicular(joinDisplacementDir);
if (leftLen > 0.001 && rightLen > 0.001) {
float nDotSeg = dot(joinDisplacementDir, left);
displacementLen /= length(nDotSeg * left - joinDisplacementDir);
if (!isOutside) {
displacementLen = min(displacementLen, min(leftLen, rightLen)/abs(nDotSeg));
}
}
float subdivisionFactor = lineParameters.x;
if (isOutside && (displacementLen > miterLimit * lineWidth)) {`),P?_.main.add(f`
        vec2 startDir = leftLen < 0.001 ? right : left;
        startDir = perpendicular(startDir);

        vec2 endDir = rightLen < 0.001 ? left : right;
        endDir = perpendicular(endDir);

        float factor = ${M?f`min(1.0, subdivisionFactor * ${f.float(1.5)})`:f`subdivisionFactor`};

        float rotationAngle = acos(clamp(dot(startDir, endDir), -1.0, 1.0));
        joinDisplacementDir = rotate(startDir, -sign(lineParameters.y) * factor * rotationAngle);
      `):_.main.add(f`if (leftLen < 0.001) {
joinDisplacementDir = right;
}
else if (rightLen < 0.001) {
joinDisplacementDir = left;
}
else {
joinDisplacementDir = (isStartVertex || subdivisionFactor > 0.0) ? right : left;
}
joinDisplacementDir = perpendicular(joinDisplacementDir);`);let q=S!==0;return _.main.add(f`
        displacementLen = lineWidth;
      }
    } else {
      // CAP handling ---------------------------------------------------
      joinDisplacementDir = isStartVertex ? right : left;
      joinDisplacementDir = perpendicular(joinDisplacementDir);

      ${q?f`capDisplacementDir = isStartVertex ? -right : left;`:``}
    }
  `),_.main.add(f`
    // Displacement (in pixels) caused by join/or cap
    vec2 dpos = joinDisplacementDir * sign(lineParameters.y) * displacementLen + capDisplacementDir * displacementLen;
    float lineDistNorm = noPerspectiveWrite(sign(lineParameters.y), pos.w);

    vLineDistance = lineWidth * lineDistNorm;
    ${K?f`vLineDistanceNorm = lineDistNorm;`:``}

    pos.xy += dpos;
  `),W&&_.main.add(f`vec2 segmentDir = normalize(segment);
vSegmentSDF = noPerspectiveWrite((isJoin && isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentOrigin, segmentDir)), pos.w);
vReverseSegmentSDF = noPerspectiveWrite((isJoin && !isStartVertex) ? LARGE_HALF_FLOAT : (dot(pos.xy - segmentEnd, -segmentDir)), pos.w);`),M&&(b?_.uniforms.add(new u(`worldToScreenRatio`,e=>1/e.screenToPCSRatio)):_.main.add(f`vec3 segmentCenter = mix((nextPosition + position) * 0.5, (position + prevPosition) * 0.5, isEndVertex);
float worldToScreenRatio = computeWorldToScreenRatio(segmentCenter);`),_.main.add(f`float segmentLengthScreenDouble = length(segment);
float segmentLengthScreen = segmentLengthScreenDouble * 0.5;
float discreteWorldToScreenRatio = discretizeWorldToScreenRatio(worldToScreenRatio);
float segmentLengthRender = length(mix(nextPosition - position, position - prevPosition, isEndVertex));
vStipplePatternStretch = worldToScreenRatio / discreteWorldToScreenRatio;`),b?_.main.add(f`float segmentLengthPseudoScreen = segmentLengthScreen / pixelRatio * discreteWorldToScreenRatio / worldToScreenRatio;
float startPseudoScreen = u0 * discreteWorldToScreenRatio - mix(0.0, segmentLengthPseudoScreen, isEndVertex);`):_.main.add(f`float startPseudoScreen = mix(u0, u0 - segmentLengthRender, isEndVertex) * discreteWorldToScreenRatio;
float segmentLengthPseudoScreen = segmentLengthRender * discreteWorldToScreenRatio;`),_.uniforms.add(new d(`stipplePatternPixelSize`,e=>V(e))),_.main.add(f`float patternLength = patternLineSize * stipplePatternPixelSize;
vStippleDistanceLimits = computeStippleDistanceLimits(startPseudoScreen, segmentLengthPseudoScreen, segmentLengthScreen, patternLength);
vStippleDistance = mix(vStippleDistanceLimits.x, vStippleDistanceLimits.y, isEndVertex);
if (segmentLengthScreenDouble >= 0.001) {
vec2 stippleDisplacement = pos.xy - segmentOrigin;
float stippleDisplacementFactor = dot(segment, stippleDisplacement) / (segmentLengthScreenDouble * segmentLengthScreenDouble);
vStippleDistance += (stippleDisplacementFactor - isEndVertex) * (vStippleDistanceLimits.y - vStippleDistanceLimits.x);
}
vStippleDistanceLimits = noPerspectiveWrite(vStippleDistanceLimits, pos.w);
vStippleDistance = noPerspectiveWrite(vStippleDistance, pos.w);
vStippleDistanceLimits = isJoin ?
vStippleDistanceLimits :
isStartVertex ?
vec2(-1e34, vStippleDistanceLimits.y) :
vec2(vStippleDistanceLimits.x, 1e34);`)),_.main.add(f`
      // Convert back into NDC
      pos.xy = (pos.xy / viewport.zw) * pos.w;

      vColor = getColor();
      vColor.a = noPerspectiveWrite(vColor.a * coverage, pos.w);

      ${F&&!b?`pos.z -= 0.001 * pos.w;`:``}

      // transform final position to camera space for slicing
      vpos = (inverseProjectionMatrix * pos).xyz;
      gl_Position = pos;
      forwardObjectAndLayerIdColor();
    }`),m.fragment.include(e,c),m.include(k,c),v.include(T),v.main.add(f`discardBySlice(vpos);
discardByTerrainDepth();`),m.include(r),v.main.add(f`
    float lineWidth = noPerspectiveRead(vLineWidth);
    float lineDistance = noPerspectiveRead(vLineDistance);
    ${p(K,f`float lineDistanceNorm = noPerspectiveRead(vLineDistanceNorm);`)}
  `),F?v.main.add(f`vec4 finalColor = vec4(1.0, 0.0, 1.0, 1.0);`):(W&&v.main.add(f`
        float sdf = noPerspectiveRead(min(vSegmentSDF, vReverseSegmentSDF));
        vec2 fragmentPosition = vec2(min(sdf, 0.0), lineDistance);

        float fragmentRadius = length(fragmentPosition);
        float fragmentCapSDF = (fragmentRadius - lineWidth) * 0.5; // Divide by 2 to transform from double pixel scale
        float capCoverage = clamp(0.5 - fragmentCapSDF, 0.0, 1.0);

        if (capCoverage < ${f.float(.003913894324853229)}) {
          discard;
        }
      `),G?v.main.add(f`
      vec2 stipplePosition = vec2(
        min(getStippleSDF() * 2.0 - 1.0, 0.0),
        lineDistanceNorm
      );
      float stippleRadius = length(stipplePosition * lineWidth);
      float stippleCapSDF = (stippleRadius - lineWidth) * 0.5; // Divide by 2 to transform from double pixel scale
      float stippleCoverage = clamp(0.5 - stippleCapSDF, 0.0, 1.0);
      float stippleAlpha = step(${f.float(j)}, stippleCoverage);
      `):v.main.add(f`float stippleAlpha = getStippleAlpha(lineWidth);`),x!==10&&v.main.add(f`discardByStippleAlpha(stippleAlpha, ${f.float(.003913894324853229)});`),m.include(r),v.uniforms.add(new l(`intrinsicColor`,e=>e.color)).main.add(f`vec4 color = intrinsicColor * vColor;
color.a = noPerspectiveRead(color.a);`),I&&v.uniforms.add(new l(`innerColor`,e=>e.innerColor??e.color),new d(`innerWidth`,(e,t)=>e.innerWidth*t.camera.pixelRatio)).main.add(f`float distToInner = abs(lineDistance) - innerWidth;
float innerAA = clamp(0.5 - distToInner, 0.0, 1.0);
float innerAlpha = innerColor.a + color.a * (1.0 - innerColor.a);
color = mix(color, vec4(innerColor.rgb, innerAlpha), innerAA);`),v.main.add(f`vec4 finalColor = blendStipple(color, stippleAlpha);`),N&&(v.uniforms.add(new d(`falloff`,e=>e.falloff)),v.main.add(f`finalColor.a *= pow(max(0.0, 1.0 - abs(lineDistanceNorm)), falloff);`)),M||v.main.add(f`float featherStartDistance = max(lineWidth - 2.0, 0.0);
float value = abs(lineDistance);
float feather = (value - featherStartDistance) / (lineWidth - featherStartDistance);
finalColor.a *= 1.0 - clamp(feather, 0.0, 1.0);`),L&&v.main.add(f`
        finalColor = animate(finalColor);

        ${p(x!==10,f`
            if (finalColor.a <= ${f.float(.003913894324853229)}) {
              discard;
            }`)}
      `)),v.main.add(f`outputColorHighlightOID(finalColor, vpos, finalColor.rgb);`),m}var J=Object.freeze(Object.defineProperty({__proto__:null,build:q,ribbonlineNumRoundJoinSubdivisions:1},Symbol.toStringTag,{value:`Module`}));export{M as a,P as i,q as n,J as r,K as t};
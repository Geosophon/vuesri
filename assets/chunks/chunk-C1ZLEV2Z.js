const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/chunks/chunk-Cb5Jrfqc.js","assets/chunks/chunk-BKJ2lt9V.js","assets/chunks/chunk-ESansrKa.js","assets/chunks/chunk-VEhoyFPy.js","assets/chunks/chunk-DIB5opl6.js","assets/chunks/chunk-s9KS0PSe.js","assets/chunks/chunk-XZJ-8n06.js","assets/chunks/chunk-Dwh2LojS.js","assets/chunks/chunk-CWk8HDfq.js","assets/chunks/chunk-B59AcQUS.js","assets/chunks/chunk-CEU80jJp.js","assets/chunks/chunk-BwuMRHWH.js","assets/chunks/chunk-D0-3-NlA.js","assets/chunks/chunk-DIOQknMY.js","assets/chunks/chunk-Chb-qvct.js","assets/chunks/chunk-semMtTSI.js","assets/chunks/chunk-tQBtdhS0.js","assets/chunks/chunk-DhvcAEWc.js","assets/chunks/chunk-Dmzna3c1.js","assets/chunks/chunk-DC0S6USI.js","assets/chunks/chunk-Diluiz4P.js","assets/chunks/chunk-DULUDkSR.js","assets/chunks/chunk-DLMC9Zqj.js","assets/chunks/chunk-DJ3JXRFG.js","assets/chunks/chunk-Cxwhdg6A.js","assets/chunks/chunk-CX0nk3K7.js","assets/chunks/chunk-Ddmislnq.js","assets/chunks/chunk-xFtJHufW.js"])))=>i.map(i=>d[i]);
import{n as e}from"./chunk-BLXQ4ufn.js";import{r as t}from"./chunk-qUHyP9zl.js";import{r as n}from"./chunk-CWk8HDfq.js";import{P as r}from"./chunk-Cmz5qQ5C.js";import{c as i,s as a}from"./chunk-B0HFzYSh.js";import{Y as o,et as s,nt as c,u as l}from"./chunk-1kHV4YJ_.js";import{r as u}from"./chunk-C2FcCgrH.js";import"./chunk-s9KS0PSe.js";import{P as d}from"./chunk-B59AcQUS.js";import{t as f}from"./chunk-DE3-hdiO.js";import{n as p}from"./chunk-CwpDH0r1.js";import{Yr as m,ct as h,it as g,nr as _,nt as v,rt as y,sa as b}from"./chunk-UCqL_tWG.js";import{r as x}from"./chunk-DcrA96BX.js";import{S}from"./chunk-zmbEGAe-.js";import{n as C}from"./chunk-DxW6fJbr.js";import{t as ee}from"./chunk-B_pl2J_n.js";import{t as te}from"./chunk-Ch0znDRQ.js";import{r as ne}from"./chunk-DFj8Z2sl.js";import{y as re}from"./chunk-tQBtdhS0.js";import{i as ie,o as ae,r as oe}from"./chunk-D0-3-NlA.js";import{C as w,I as se,M as ce,T as le,d as ue,j as de,l as fe,y as pe}from"./chunk-DmVmO6Ar.js";import{c as T,f as me,r as E}from"./chunk-DIOQknMY.js";import{d as he}from"./chunk-D4SPnUmQ.js";import{y as ge}from"./chunk-DOxqUmw8.js";import{n as _e}from"./chunk-CRQghNDA.js";import{_ as ve,w as ye}from"./chunk-Bi_-2PtJ.js";import{s as D,t as be,u as xe}from"./chunk-CFHsZCoA.js";import{s as Se}from"./chunk-dB4xMrhX.js";import{t as Ce}from"./chunk-B6E8KAO6.js";import{t as we}from"./chunk-aZLX9w0H.js";import"./chunk-kDHKqaWZ.js";import{n as Te}from"./chunk-5susYlHP.js";import"./chunk-y9MEM8zV.js";import{o as O,t as Ee}from"./chunk-C1vX1kdU.js";import{g as k,h as De,i as Oe,s as ke}from"./chunk-CsvnPRfA.js";import"./chunk-GSGaPF5a.js";import{t as Ae}from"./chunk-DJO_NWcH.js";import{t as je}from"./chunk-Chb-qvct.js";import{n as A,t as Me}from"./chunk-ESansrKa.js";import{t as Ne}from"./chunk-Diluiz4P.js";import{t as Pe}from"./chunk-DULUDkSR.js";import{t as Fe}from"./chunk-DLMC9Zqj.js";import{t as j}from"./chunk-DJ3JXRFG.js";import{t as Ie}from"./chunk-Cxwhdg6A.js";import{t as Le}from"./chunk-CX0nk3K7.js";import{t as Re}from"./chunk-Ddmislnq.js";import{t as M}from"./chunk-xFtJHufW.js";import{t as N}from"./chunk-XZJ-8n06.js";import{t as P}from"./chunk-Dwh2LojS.js";import{t as ze}from"./chunk-BKJ2lt9V.js";import{t as F}from"./chunk-VEhoyFPy.js";import{n as I,r as L}from"./chunk-BOqjNcHe.js";import{a as Be,n as R,o as z,s as Ve}from"./chunk-CP6XIrow.js";import{k as B}from"./chunk-jsdBE9ME.js";import{n as He,t as Ue}from"./chunk-B1jK5703.js";import{c as We,i as Ge}from"./chunk-sGxaoCS5.js";var Ke=class extends _{constructor(e,t,n,r){super(e,0,0,0,t),this.cachedNodes=n,this.memoryMBCached=r}},V=4096,H=1023,U=1024;V*16/U;var qe=U*4,Je=H*4,Ye=class{constructor(e=64){this._pageCount=e;let t=Math.ceil(e/32);this._bitset=new Uint32Array(t)}get pageCount(){return this._pageCount}isAllocated(e){let t=e/32|0,n=e%32;return!!(this._bitset[t]&1<<n)}allocate(e){let t=e/32|0,n=e%32;this._bitset[t]|=1<<n}free(e){let t=e/32|0,n=e%32;this._bitset[t]&=~(1<<n)}findFirstFreePage(){for(let e=0;e<this._bitset.length;e++)if(this._bitset[e]!==0xffffffff)for(let t=0;t<32;t++){let n=32*e+t;if(n>=this._pageCount)break;if(!(this._bitset[e]&1<<t))return n}return null}resize(e){this._pageCount=e;let t=Math.ceil(e/32),n=this._bitset.length;if(t!==n){let e=new Uint32Array(t),r=Math.min(n,t);e.set(this._bitset.subarray(0,r)),this._bitset=e}this._clearExcessBits(this._bitset,e)}_clearExcessBits(e,t){let n=Math.floor((t-1)/32),r=(t-1)%32;if(t>0&&r<31){let t=(1<<r+1)-1;e[n]&=t}n+1<e.length&&e.fill(0,n+1)}},Xe=class{constructor(e,t,n,r,i,a,o){this.handle=e,this.obb=t,this.gaussianAtlasIndices=n,this.pageIds=r,this.positions=i,this.squaredScales=a,this.maxScale=o,this.isVisible=!1,this.usedMemory=ne(this.gaussianAtlasIndices,this.positions,this.squaredScales)+this.pageIds.length*qe*4}},Ze=class extends we{constructor(e){super(`GaussianSplatSortWorker`,`sort`,{sort:e=>[e.distances.buffer,e.sortOrderIndices.buffer]},e,{strategy:`dedicated`})}sort(e,t){return this.invokeMethod(`sort`,e,t)}async destroyWorkerAndSelf(){await this.broadcast({},`destroy`),this.destroy()}},Qe=class{constructor(e){this.texture=null,this._orderTextureCapacity=0,this._rctx=e}ensureCapacity(e){if(this._orderTextureCapacity<e){this.texture?.dispose();let t=Math.ceil(e*d),n=this._evalTextureSize(t),r=n[0]*n[1];this._orderBuffer=new Uint32Array(r);let i=new O;i.height=n[0],i.width=n[1],i.pixelFormat=36244,i.dataType=ke.UNSIGNED_INT,i.internalFormat=Oe.R32UI,i.wrapMode=33071,i.samplingMode=9728,this.texture=new Ee(this._rctx,i),this._orderTextureCapacity=r}}setData(e,t){this.ensureCapacity(t),this._orderBuffer?.set(e),this.texture?.setData(this._orderBuffer)}clear(){this._orderTextureCapacity=0,this.texture?.dispose(),this.texture=null}destroy(){this.texture?.dispose()}_evalTextureSize(e){let t=Math.ceil(Math.sqrt(e)),n=Math.ceil(e/t);return ae(t,n)}},$e=class{constructor(e,t,n){this._splatAtlasTextureHeight=16,this.texture=null,this._rctx=e,this._fboCache=n,this.pageAllocator=new Ye,this._cache=t.newCache(`gaussian texture cache`,e=>e.dispose())}ensureTextureAtlas(){if(this.texture)return;let e=this._cache.pop(`splatTextureAtlas`);if(e)return void(this.texture=e);let t=new O;t.height=this._splatAtlasTextureHeight,t.width=V,t.pixelFormat=36249,t.dataType=ke.UNSIGNED_INT,t.internalFormat=Oe.RGBA32UI,t.samplingMode=9728,t.wrapMode=33071,this.texture=new Ee(this._rctx,t),this._updatePageAllocator()}grow(){if(!this.texture)return this.ensureTextureAtlas(),!1;let e=Math.floor(this._splatAtlasTextureHeight*d);if(e*4096>this._rctx.parameters.maxPreferredTexturePixels)return!1;let t=new Te(this._rctx,this.texture),n=this._fboCache.acquire(V,e,`gaussian splat atlas resize`,11);return this._rctx.blitFramebuffer(t,n.fbo,16384,9728,0,0,V,this._splatAtlasTextureHeight,0,0,V,this._splatAtlasTextureHeight),this.texture?.dispose(),this.texture=n.fbo?.detachColorTexture(),t.dispose(),n.dispose(),this._splatAtlasTextureHeight=e,this._updatePageAllocator(),!0}requestPage(){let e=this.pageAllocator.findFirstFreePage();return e===null&&this.grow()&&(e=this.pageAllocator.findFirstFreePage()),e!==null&&this.pageAllocator.allocate(e),e}freePage(e){this.pageAllocator.free(e)}update(e,t,n){this.ensureTextureAtlas(),this.texture.updateData(0,e,t,U,1,n)}_updatePageAllocator(){let e=V*this._splatAtlasTextureHeight/U;this.pageAllocator.pageCount!==e&&this.pageAllocator.resize(e)}clear(){this.texture&&=(this._cache.put(`splatTextureAtlas`,this.texture),null)}destroy(){this._cache.destroy(),this.texture?.dispose()}},et=class{constructor(e){this._updating=Ce(!1),this.visibleGaussians=0,this._visibleGaussianTiles=[],this._workerHandle=null,this._isSorting=!1,this._pendingSortTask=!1,this._bufferCapacity=0,this._renderer=e,this._orderTexture=new Qe(this._renderer.renderingContext),this._textureAtlas=new $e(this._renderer.renderingContext,this._renderer.view.resourceController.memoryController,this._renderer.fboCache);let{resourceController:t}=this._renderer.view;this._workerHandle=new Ze(h(t))}get textureAtlas(){return this._textureAtlas}get orderTexture(){return this._orderTexture}get visibleGaussianTiles(){return this._visibleGaussianTiles}updateGaussianVisibility(e){this._visibleGaussianTiles=e,this.requestSort()}isUpdating(){return this._updating.value}destroy(){this._pendingSortTask=!1,this._workerHandle?.destroyWorkerAndSelf(),this._textureAtlas.destroy(),this._orderTexture.destroy()}requestSort(){this._updating.value=!0,this._isSorting?this._pendingSortTask=!0:(this._isSorting=!0,this._pendingSortTask=!1,this._sortOnWorker().then(()=>this._handleSortComplete()).catch(()=>this._handleSortComplete()))}_handleSortComplete(){this._isSorting=!1,this._pendingSortTask?this.requestSort():this._updating.value=!1}_clearBuffersAndTextures(){this._bufferCapacity=0,this._orderTexture.clear(),this._textureAtlas.clear()}_ensureBufferCapacity(e){if(this._bufferCapacity<e){let t=Math.ceil(e*d);this._atlasIndicesBuffer=new Uint32Array(t),this._sortedAtlasIndicesBuffer=new Uint32Array(t),this._distancesBuffer=new Float64Array(t),this._sortOrderBuffer=new Uint32Array(t),this._bufferCapacity=t}}async _sortOnWorker(){let e=0;if(this._visibleGaussianTiles.forEach(t=>e+=t.gaussianAtlasIndices.length),e===0)return this.visibleGaussians=0,this._clearBuffersAndTextures(),void this._renderer.requestRender(1);this._ensureBufferCapacity(e),this._textureAtlas.ensureTextureAtlas();let t=this._renderer.camera.eye,n=t[0],r=t[1],i=t[2],a=this._atlasIndicesBuffer.subarray(0,e),o=0;this._visibleGaussianTiles.forEach(e=>{let t=e.gaussianAtlasIndices,s=e.positions;for(let e=0;e<t.length;e++){a[o]=t[e];let c=3*e,l=s[c],u=s[c+1],d=s[c+2],f=l-n,p=u-r,m=d-i;this._distancesBuffer[o]=f*f+p*p+m*m,o++}});for(let t=0;t<e;t++)this._sortOrderBuffer[t]=t;let s={distances:this._distancesBuffer,sortOrderIndices:this._sortOrderBuffer,numGaussians:e,preciseSort:!1};await this._workerHandle?.sort(s).then(t=>{this._distancesBuffer=t.distances,this._sortOrderBuffer=t.sortedOrderIndices;let n=this._sortedAtlasIndicesBuffer.subarray(0,e);for(let r=0;r<e;r++)n[r]=a[t.sortedOrderIndices[r]];this._orderTexture.setData(n,e);let r=this._renderer.view.qualitySettings.gaussianSplat.maxAllowedVisibleGaussians;this.visibleGaussians=Math.min(e,r),this._renderer.requestRender(1)})}};function tt(e){e.code.add(A`void computeCovariance3D(in mat3 rotation, in vec3 scale, out vec3 covarianceA, out vec3 covarianceB) {
mat3 scaleMatrix = mat3(
vec3(scale.x, 0.0, 0.0),
vec3(0.0, scale.y, 0.0),
vec3(0.0, 0.0, scale.z)
);
mat3 M = scaleMatrix * rotation;
mat3 covariance3D = transpose(M) * M;
covarianceA = vec3(covariance3D[0][0], covariance3D[0][1], covariance3D[0][2]);
covarianceB = vec3(covariance3D[1][1], covariance3D[1][2], covariance3D[2][2]);
}
vec3 computeCovariance2D(vec3 center, float focalLength, vec2 tanFov, float[6] cov3D, mat4 view) {
vec4 viewSpacePoint = vec4(center, 1);
vec2 max = 1.3 * tanFov;
vec2 normalized = viewSpacePoint.xy / viewSpacePoint.z;
viewSpacePoint.xy = clamp(normalized, -max, max) * viewSpacePoint.z;
float invZ = 1.0 / viewSpacePoint.z;
float invZSquared = invZ * invZ;
mat3 projectionJacobian = mat3(
focalLength * invZ,  0.0,                   -(focalLength * viewSpacePoint.x) * invZSquared,
0.0,                 focalLength * invZ,    -(focalLength * viewSpacePoint.y) * invZSquared,
0.0,                 0.0,                   0.0
);
mat3 worldToView = transpose(mat3(view));
mat3 T = worldToView * projectionJacobian;
mat3 covariance3D = mat3(
cov3D[0], cov3D[1], cov3D[2],
cov3D[1], cov3D[3], cov3D[4],
cov3D[2], cov3D[4], cov3D[5]
);
mat3 covariance2D = transpose(T) * transpose(covariance3D) * T;
const float regularization = 0.3;
covariance2D[0][0] += regularization;
covariance2D[1][1] += regularization;
return vec3(covariance2D[0][0], covariance2D[0][1], covariance2D[1][1]);
}`)}function nt(e){e.code.add(A`vec4 unpackColor(uvec4 packedGaussian) {
vec4 color;
color.r = float((packedGaussian.w >> 1u) & 0xfeu);
color.g = float((packedGaussian.w >> 9u) & 0xffu);
color.b = float((packedGaussian.w >> 16u) & 0xfeu);
color.a = float((packedGaussian.w >> 24u) & 0xffu);
return color / 255.0;
}`),e.code.add(A`vec3 unpackScale(uvec4 packedGaussian) {
uint sx = (packedGaussian.z >> 10u) & 0xffu;
uint sy = (packedGaussian.z >> 18u) & 0xffu;
uint szLow = (packedGaussian.z >> 26u) & 0x3fu;
uint szHigh = packedGaussian.a & 0x3u;
uint sz = szLow | (szHigh << 6u);
return exp(vec3(sx, sy, sz) / 16.0 - 10.0);
}`),e.code.add(A`const uint MASK_9_BITS = 0x1FFu;
const float SQRT_HALF = 0.7071067811865476;
const ivec3 COMPONENT_ORDER[4] = ivec3[4](
ivec3(3, 2, 1),
ivec3(3, 2, 0),
ivec3(3, 1, 0),
ivec3(2, 1, 0)
);
vec4 unpackQuaternion(uvec4 packedGaussian) {
uint packedRotation = packedGaussian.x;
uint largestComponent = packedRotation >> 30u;
vec4 quaternion = vec4(0.0);
float sumSquares = 0.0;
uint bitfield = packedRotation;
for (int j = 0; j < 3; ++j) {
int index = COMPONENT_ORDER[int(largestComponent)][j];
uint magnitude = bitfield & MASK_9_BITS;
uint signBit = (bitfield >> 9u) & 1u;
bitfield = bitfield >> 10u;
float value = SQRT_HALF * float(magnitude) / float(MASK_9_BITS);
quaternion[index] = signBit == 1u ? -value : value;
sumSquares += value * value;
}
quaternion[int(largestComponent)] = sqrt(1.0 - sumSquares);
return quaternion;
}`),e.code.add(A`vec3 unpackTileOriginRelativePosition(uvec4 packedGaussian) {
uint packedPositionLow = packedGaussian.y;
uint packedPositionHigh = packedGaussian.z;
uint x = packedPositionLow & 0x3FFFu;
uint y = (packedPositionLow >> 14u) & 0x3FFFu;
uint zLow = (packedPositionLow >> 28u) & 0xFu;
uint zHigh = packedPositionHigh & 0x3FFu;
uint z = zLow | (zHigh << 4u);
return vec3(float(x), float(y), float(z));
}`),e.code.add(A`vec3 unpackCameraRelativeGaussianPosition(uvec4 packedHeader, highp vec3 position, vec3 cameraPosition, vec3 cameraPos8k, vec3 cameraDelta) {
vec3 tileOrigin = uintBitsToFloat(packedHeader.xyz);
float invPosScale = 1.0 / exp2(float(packedHeader.w & 0xffu));
vec3 delta = tileOrigin.xyz - cameraPos8k;
vec3 cameraRelativePosition = position.xyz * invPosScale + delta * 2.048 - cameraDelta;
return cameraRelativePosition;
}`)}function rt(e){e.code.add(A`mat3 quaternionToRotationMatrix(vec4 q) {
float x2 = q.x + q.x;
float y2 = q.y + q.y;
float z2 = q.z + q.z;
float xx = x2 * q.x;
float yy = y2 * q.y;
float zz = z2 * q.z;
float xy = x2 * q.y;
float xz = x2 * q.z;
float yz = y2 * q.z;
float wx = x2 * q.w;
float wy = y2 * q.w;
float wz = z2 * q.w;
return mat3(
1.0 - (yy + zz), xy - wz, xz + wy,
xy + wz, 1.0 - (xx + zz), yz - wx,
xz - wy, yz + wx, 1.0 - (xx + yy)
);
}`)}var W=class extends N{constructor(){super(...arguments),this.totalGaussians=-1,this.focalLength=-1,this.minSplatRadius=-1,this.minSplatOpacity=-1,this.tanFov=oe,this.cameraDelta=E,this.cameraPos8k=E}};function it(e){let t=new P;t.varyings.add(`vColor`,`vec4`),t.varyings.add(`conicOpacity`,`vec4`),t.varyings.add(`depth`,`float`),t.varyings.add(`gaussianCenterScreenPos`,`vec2`),t.varyings.add(`fragScreenPos`,`vec2`),t.outputs.add(`fragColor`,`vec4`,0),t.vertex.uniforms.add(new M(`splatOrderTexture`,e=>e.splatOrder),new M(`splatAtlasTexture`,e=>e.splatAtlas),new Le(`numSplats`,e=>e.totalGaussians),new j(`focalLength`,e=>e.focalLength),new j(`minSplatRadius`,e=>e.minSplatRadius),new j(`minSplatOpacity`,e=>e.minSplatOpacity),new Ne(`tanFov`,e=>e.tanFov),new Fe(`cameraDelta`,e=>e.cameraDelta),new Fe(`cameraPos8k`,e=>e.cameraPos8k),new Ie(`fullWidth`,({camera:e})=>e.viewport[2]),new Ie(`fullHeight`,({camera:e})=>e.viewport[3]),new Re(`proj`,e=>e.camera.projectionMatrix),new Re(`view`,e=>e.camera.viewMatrix),new Pe(`cameraPosition`,e=>e.camera.eye)),t.vertex.include(nt),t.vertex.include(rt),t.vertex.include(tt),t.include(je,e),t.vertex.code.add(A`float ndcToPixel(float ndcCoord, float screenSize) {
return ((ndcCoord + 1.0) * screenSize - 1.0) * 0.5;
}`),t.vertex.main.add(`
    uint instanceID = uint(gl_InstanceID);

    // Transform the instanceID into 2D coordinates
    uint orderTextureWidth = uint(textureSize(splatOrderTexture, 0).x);
    uint x = instanceID % orderTextureWidth;
    uint y = instanceID / orderTextureWidth;

    // Fetch the index of the remaining frontmost Gaussian
    uint gaussianIndex = texelFetch(splatOrderTexture, ivec2(x, y), 0).r;

    uint splatAtlasSize = uint(textureSize(splatAtlasTexture, 0).x);

    // Fetch the packed Gaussian according to the index
    uint gaussianIndexX = gaussianIndex % uint(splatAtlasSize);
    uint gaussianIndexY = gaussianIndex / uint(splatAtlasSize);
    uvec4 packedGaussian = texelFetch(splatAtlasTexture, ivec2(gaussianIndexX, gaussianIndexY), 0);

    // Fetch the header associated with the packed Gaussian (contains tile origin and number of fractional bits)
    uint pageNum = gaussianIndex / 1024u;
    uint headerIndex = (pageNum + 1u) * 1024u - 1u;
    uint headerIndexX = headerIndex % uint(splatAtlasSize);
    uint headerIndexY = headerIndex / uint(splatAtlasSize);
    uvec4 packedHeader = texelFetch(splatAtlasTexture, ivec2(headerIndexX, headerIndexY), 0);

    // Unpack the Gaussian
    vColor = unpackColor(packedGaussian);
    // Ignore gaussians with very small contribution, with tolerance based on the quality profile
    if(vColor.a < minSplatOpacity) {
      gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
      return;
    }

    vec3 scale = unpackScale(packedGaussian); 
    vec4 quaternion = unpackQuaternion(packedGaussian);
    mat3 rotation = quaternionToRotationMatrix(quaternion);
    vec3 tileOriginRelativePosition = unpackTileOriginRelativePosition(packedGaussian);

    vec3 cameraRelativePosition = unpackCameraRelativeGaussianPosition(packedHeader, tileOriginRelativePosition, cameraPosition, cameraPos8k, cameraDelta);

    vec4 viewPos = vec4(mat3(view) * cameraRelativePosition, 1);

    if (viewPos.z > 1.0) {
      gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
      return;
    }

    forwardViewPosDepth(viewPos.xyz);

    vec3 covarianceA;
    vec3 covarianceB;
    computeCovariance3D(rotation, scale.xyz, covarianceA, covarianceB);

    float covariance3D[6] = float[6](covarianceA.x, covarianceA.y, covarianceA.z, covarianceB.x, covarianceB.y, covarianceB.z);

    vec3 covariance2D = computeCovariance2D(viewPos.xyz, focalLength, tanFov, covariance3D, view);
    
    // Invert covariance (EWA algorithm)
    float determinant = (covariance2D.x * covariance2D.z - covariance2D.y * covariance2D.y);
    if (determinant == 0.) {
      gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
      return;
    }
    float invDeterminant = 1. / determinant;
    

    vec4 projPos = proj * viewPos;
    float invW = 1. / (projPos.w + 1e-7);
    vec3 ndcPos = projPos.xyz * invW;

    // Compute extent in screen space (by finding the eigenvalues of the 2D covariance matrix). 
    // Use the extent to compute the bounding rectangle of the Gaussian in screen space.
    float mid = 0.5 * (covariance2D.x + covariance2D.z);
    float lambda1 = mid + sqrt(max(0.1, mid * mid - determinant));
    float lambda2 = mid - sqrt(max(0.1, mid * mid - determinant));
    float radius = ceil(3. * sqrt(max(lambda1, lambda2)));
    gaussianCenterScreenPos = vec2(ndcToPixel(ndcPos.x, float(fullWidth)), ndcToPixel(ndcPos.y, float(fullHeight)));

    // Ignore gaussians with very small contribution, with tolerance based on the quality profile
    if(minSplatRadius > 0.0) {
      float effectiveSize = radius * vColor.a;
      if(effectiveSize < minSplatRadius) {
        gl_Position = vec4(1e038, 1e038, 1e038, 1.0);
        return;
      }
    }

    // This maps vertex IDs 0, 1, 2, 3 to (-1,-1), (1,-1), (-1,1), (1,1)
    vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) - 1.0;

    // Vertex (corner) position in screen space
    fragScreenPos = gaussianCenterScreenPos + radius * corner;

    // We use a conic function to derive the opacity
    vec3 conic = vec3(covariance2D.z, -covariance2D.y, covariance2D.x) * invDeterminant;
    conicOpacity = vec4(conic, vColor.a);

    depth = ndcPos.z;
    
    // Convert from screen-space to clip-space
    vec2 clipPos = fragScreenPos / vec2(fullWidth, fullHeight) * 2. - 1.;

    gl_Position = vec4(clipPos, depth, 1.0);

  `);let n=e.depthPass;return t.fragment.main.add(`\n    discardByTerrainDepth();\n    vec2 offsetFromCenter = gaussianCenterScreenPos - fragScreenPos;\n\n    // Evaluate the 2D elliptical Gaussian exponent using the general conic form: Ax^2+2Bxy+Cy^2\n    float x = offsetFromCenter.x;\n    float y = offsetFromCenter.y;\n    float A = conicOpacity.x;\n    float B = conicOpacity.y;\n    float C = conicOpacity.z;\n    float opacityScale = conicOpacity.w;\n    float gaussianExponent = -0.5 * (A * x * x + 2.0 * B * x * y + C * y * y);\n\n    // A positive exponent indicates alpha > 1, this should not happen\n    if (gaussianExponent > 0.0) {\n      discard;\n    }\n\n    float gaussianFalloff = exp(gaussianExponent);\n    \n      // cap at 0.99 to avoid blending issues, such as seams between overlapping Gaussians\n    float alpha = min(.99f, opacityScale * gaussianFalloff);\n\n    // discard low alpha fragments since their contribution would not be visible\n    if (alpha < 1./255.) {\n        discard;\n    }\n\n    // We cannot write color and depth in the same pass, as they require different blend modes.\n    // Regular depth writing based on first hit is not precise enough due to the inherently \n    // transparent nature of Gaussian Splats (especially at the borders of the Splat).\n    // We thus use a blended depth that computes a non-linear average using \n    // the splat order and opacity with geometric decay.\n    // This means the depth is averaged based on the order and opacity of the Gaussians,\n    // with the frontmost Gaussians contributing the most.\n    ${Me(n,`fragColor = vec4(depth, 0, 0, alpha);`,`fragColor = vec4(vColor.rgb * alpha, alpha);`)}\n  `),t}var at=Object.freeze(Object.defineProperty({__proto__:null,GaussianSplatPassParameters:W,build:it},Symbol.toStringTag,{value:`Module`})),G=class extends N{};function ot(){let e=new P;return e.include(ze),e.fragment.uniforms.add(new F(`colorTexture`,e=>e.color),new F(`splatOutputColor`,e=>e.splatColor)),e.fragment.main.add(A`vec4 color = texture(colorTexture, uv);
vec4 splatColor = texture(splatOutputColor, uv);
fragColor = splatColor + color * (1.0 - splatColor.a);`),e}var st=Object.freeze(Object.defineProperty({__proto__:null,GaussianSplatCompositionPassParameters:G,build:ot},Symbol.toStringTag,{value:`Module`})),ct=class extends I{constructor(e,t){super(e,t,new L(st,()=>B(()=>import(`./chunk-Cb5Jrfqc.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]))),D)}initializePipeline(){return R({colorWrite:z,depthTest:null,depthWrite:Be})}},K=class extends N{};function lt(){let e=new P;return e.include(ze),e.fragment.uniforms.add(new F(`splatOutputDepth`,e=>e.splatDepth)),e.fragment.main.add(A`vec4 splatDepth = texture(splatOutputDepth, uv);
float ndcDepth = splatDepth.x;
float depthCutOff = 0.75;
if(splatDepth.a < depthCutOff) {
discard;
}
gl_FragDepth = (ndcDepth + 1.0) * 0.5;`),e}var ut=Object.freeze(Object.defineProperty({__proto__:null,GaussianSplatDepthCompositionPassParameters:K,build:lt},Symbol.toStringTag,{value:`Module`})),dt=class extends I{constructor(e,t){super(e,t,new L(ut,()=>B(()=>import(`./chunk-CEU80jJp.js`),__vite__mapDeps([10,1,2,3,4,5,6,7,8,9]))),D)}initializePipeline(){return R({colorWrite:null,depthTest:{func:515},depthWrite:Be,drawBuffers:{buffers:[0]}})}},q=class extends I{constructor(e,t){super(e,t,new L(at,()=>B(()=>import(`./chunk-BwuMRHWH.js`),__vite__mapDeps([11,12,13,14,15,16,17,18,4,5,2,19,20,21,22,23,24,25,26,27,6,7,8,9]))),D)}_createPipeline(){return R({blending:Ve(773,773,772,1,32774,32774),depthTest:{func:513},colorWrite:z})}initializePipeline(){return this._createPipeline()}},ft=class extends I{constructor(e,t){super(e,t,new L(at,()=>B(()=>import(`./chunk-BwuMRHWH.js`),__vite__mapDeps([11,12,13,14,15,16,17,18,4,5,2,19,20,21,22,23,24,25,26,27,6,7,8,9]))),D)}_createPipeline(){return R({blending:Ve(773,773,1,1,32774,32774),depthTest:{func:515},colorWrite:z})}initializePipeline(){return this._createPipeline()}},J=class extends Ue{constructor(e=!1){super(),this.terrainDepthTest=!1,this.cullAboveTerrain=!1,this.occlusionPass=!1,this.depthPass=e}};t([He()],J.prototype,`terrainDepthTest`,void 0),t([He()],J.prototype,`cullAboveTerrain`,void 0);var Y,X=class extends be{constructor(){super(...arguments),this.gaussianPosition=T(),this.intersectionRayDir=T(),this.intersectionPlane=ge(),this._slicePlaneEnabled=!1,this._data=null,this.produces=xe.OPAQUE,this.type=0,this.isGround=!1,this.layerViewUid=``,this._gaussianSplatParameters=new W,this._gaussianSplatCompositionParameters=new G,this._gaussianSplatDepthCompositionParameters=new K,this._splatTechniqueConfiguration=new J,this._splatDepthTechniqueConfiguration=new J(!0),this._previousCameraPosition=T(),this._previousCameraDirection=T(),this._tanFov=ie(),this._tempVec=T(),this._cameraDelta=T(),this._coarseCameraPosition=T()}static{Y=this}async initialize(){this._data=new et(this),this.view.sceneIntersectionHelper.addIntersectionHandler(this),this.addHandles([a(()=>this.view.state.camera,()=>this._onCameraChange())])}precompile(){this._splatTechniqueConfiguration.terrainDepthTest=this.bindParameters.terrainDepthTest,this.techniques.precompile(ft,this._splatTechniqueConfiguration),this._splatDepthTechniqueConfiguration.terrainDepthTest=this.bindParameters.terrainDepthTest,this.techniques.precompile(q,this._splatDepthTechniqueConfiguration),this.techniques.precompile(ct),this.techniques.precompile(dt)}render(e){let t=e.find(({name:e})=>e===xe.OPAQUE);if(!this._data.visibleGaussians||!this._data.orderTexture.texture||!this._data.textureAtlas.texture)return t;let n=this.techniques.get(ft,this._splatTechniqueConfiguration),r=this.techniques.get(q,this._splatDepthTechniqueConfiguration),i=this.techniques.get(ct),a=this.techniques.get(dt);if(!(n.compiled&&r.compiled&&a.compiled&&i.compiled))return this.requestRender(1),t;let{fullWidth:o,fullHeight:s}=this.bindParameters.camera,c=this.fboCache,l=c.acquire(o,s,`gaussian color output`);l.attachDepth(t.getAttachment(k));let u=this.renderingContext;u.bindFramebuffer(l.fbo),u.setClearColor(0,0,0,0),u.clear(16384),this._gaussianSplatParameters.totalGaussians=this._data.visibleGaussians,this._gaussianSplatParameters.splatOrder=this._data.orderTexture.texture,this._gaussianSplatParameters.splatAtlas=this._data.textureAtlas.texture;let d=Math.tan(.5*this.camera.fovY),f=d/s*o;re(this._tanFov,f,d);let p=s/(2*d);this._gaussianSplatParameters.focalLength=p,this._gaussianSplatParameters.tanFov=this._tanFov;let m=this.view.qualitySettings.gaussianSplat,h=m.minimumSplatPixelRadius*Math.sqrt(o*s)/1440;this._gaussianSplatParameters.minSplatRadius=h,this._gaussianSplatParameters.minSplatOpacity=m.minimumOpacity,this._prepareHighPrecisionCameraPosition(),this.renderingContext.bindTechnique(n,this.bindParameters,this._gaussianSplatParameters),this.renderingContext.drawArraysInstanced(De.TRIANGLE_STRIP,0,4,this._data.visibleGaussians);let g=c.acquire(o,s,`splat depth`,8);g.attachDepth(t.getAttachment(k)),u.bindFramebuffer(g.fbo),u.setClearColor(0,0,0,0),u.clear(16384),this.renderingContext.bindTechnique(r,this.bindParameters,this._gaussianSplatParameters),this.renderingContext.drawArraysInstanced(De.TRIANGLE_STRIP,0,4,this._data.visibleGaussians);let _=c.acquire(o,s,this.produces);return this._gaussianSplatDepthCompositionParameters.splatDepth=g.getTexture(),_.attachDepth(t.getAttachment(k)),u.bindFramebuffer(_.fbo),u.bindTechnique(a,this.bindParameters,this._gaussianSplatDepthCompositionParameters),u.screen.draw(),this._gaussianSplatCompositionParameters.color=t.getTexture(),this._gaussianSplatCompositionParameters.splatColor=l.getTexture(),u.bindFramebuffer(_.fbo),u.bindTechnique(i,this.bindParameters,this._gaussianSplatCompositionParameters),u.screen.draw(),l.release(),g.release(),_}intersect(e,t,n,r){let{gaussianPosition:i,intersectionRayDir:a,intersectionPlane:o,layerViewUid:s}=this,c=_e(n,r);pe(a,r,n);let l=1/de(a);w(a,a,l);let u=T();se(u,a),he(o,a[0],a[1],a[2],-ue(a,n));let d=new Z,f=new Z,p=[];this._data.visibleGaussianTiles.forEach(m=>{let{maxScale:h}=m,g=m.obb.minimumDistancePlane(o),_=m.obb.maximumDistancePlane(o),v=_<0,y=d.dist!=null&&f.dist!=null&&d.dist<g*l&&f.dist>_*l;if(v||y)return;let b=ye(m.obb.center,m.obb.radius+h);if(!ve(b,c,null)||!m.obb.intersectRay(n,a,h))return;let{positions:x,squaredScales:S,gaussianAtlasIndices:C}=m,ee=C.length;for(let o=0;o<ee;o++){let c=3*o;i[0]=x[c]-n[0],i[1]=x[c+1]-n[1],i[2]=x[c+2]-n[2];let m=S[o],h=ue(i,a),g=h*h;if(le(i)-g>m)continue;let _=h*l,v=e=>(e.point=e.point?e.point.fill(i[0],i[1],i[2]):me(i),e.dist=_,e.normal=u,e.layerViewUid=s,e);if((d.dist==null||_<d.dist)&&(t==null||t(n,r,_))&&v(d),e.options.store!==0&&(f.dist==null||_>f.dist)&&(t==null||t(n,r,_))&&v(f),e.options.store===2&&(t==null||t(n,r,_))){let e=new Z;p.push(v(e))}}});let m=(e,t)=>{let{layerViewUid:n}=t,r=new Se(t.point,n);e.set(0,r,t.dist,t.normal)};if(pt(d)){let t=e.results.min;(t.distance==null||d.dist<t.distance)&&m(t,d)}if(pt(f)&&e.options.store!==0){let t=e.results.max;(t.distance==null||f.dist>t.distance)&&m(t,f)}if(e.options.store===2)for(let t of p){let n=new Ae(c);m(n,t),e.results.all.push(n)}}get slicePlaneEnabled(){return this._slicePlaneEnabled}set slicePlaneEnabled(e){this._slicePlaneEnabled!==e&&(this._slicePlaneEnabled=e,this.requestRender(1))}get data(){return this._data}destroy(){this._data.destroy(),super.destroy()}_onCameraChange(){let e=this.view.state.camera.eye,t=this.view.state.camera.ray.direction,n=.001;(Math.abs(e[0]-this._previousCameraPosition[0])>n||Math.abs(e[1]-this._previousCameraPosition[1])>n||Math.abs(e[2]-this._previousCameraPosition[2])>n||Math.abs(t[0]-this._previousCameraDirection[0])>n||Math.abs(t[1]-this._previousCameraDirection[1])>n||Math.abs(t[2]-this._previousCameraDirection[2])>n)&&this._data.requestSort()}_prepareHighPrecisionCameraPosition(){w(this._tempVec,this.camera.eye,1/Y.tileSize),fe(this._tempVec,this._tempVec),ce(this._coarseCameraPosition,this._tempVec),this._gaussianSplatParameters.cameraPos8k=this._coarseCameraPosition,w(this._tempVec,this._tempVec,Y.tileSize),pe(this._cameraDelta,this.camera.eye,this._tempVec),this._gaussianSplatParameters.cameraDelta=this._cameraDelta}static{this.tileSize=2.048}};function pt(e){return e.dist!=null&&e.point!=null}X=Y=t([f(`esri.views.3d.webgl-engine.lib.GaussianSplatRenderNode`)],X);var Z=class{constructor(){this.point=null,this.dist=null,this.normal=null,this.layerViewUid=``}},mt=e({default:()=>ht}),Q=()=>n.getLogger(`esri.views.3d.layers.GaussianSPlatLayerView3D`),$=class extends ee(b){constructor(e){super(e),this.type=`gaussian-splat-3d`,this._gaussianTileHandles=new Map,this._pageBuffer=new Uint32Array(qe),this._wasmLayerId=-1,this._metersPerVCSUnit=1,this.ignoresMemoryFactor=!1,this._usedMemory=0,this._cacheMemory=0,this._useEsriCrs=!1,this.fullExtentInLocalViewSpatialReference=null,this._suspendedHandle=null,this._conversionBuffer=new ArrayBuffer(4),this._u32View=new Uint32Array(this._conversionBuffer),this._f32View=new Float32Array(this._conversionBuffer);let{view:t}=e;this._memCache=t.resourceController.memoryController.newCache(`GaussianSplat-${this.uid}`,e=>this._deleteTile(e)),this._renderNode=new X({view:t})}initialize(){if(!this._canProjectWithoutEngine())throw Ge(`layer`,this.layer.spatialReference.wkid,this.view.renderSpatialReference?.wkid);let e=y(this).then(e=>{this._wasmLayerId=e,this.addHandles([a(()=>this.layer.elevationInfo,e=>this._elevationInfoChanged(e))]),this._suspendedHandle=a(()=>this.suspended,e=>this._wasm?.setEnabled(this,!e),i)});this.addResolvingPromise(e)}get wasmLayerId(){return this._wasmLayerId}get metersPerVCSUnit(){return this._metersPerVCSUnit}isUpdating(){let e=this._wasm;return!(this._wasmLayerId<0||e==null)&&(e.isUpdating(this._wasmLayerId)||this._renderNode.data.isUpdating())}updatingFlagChanged(){this.notifyChange(`updating`)}get _wasm(){return v(this.view)}get usedMemory(){return this._usedMemory}get unloadedMemory(){return 0}get cachedMemory(){return this._cacheMemory}get useEsriCrs(){return this._useEsriCrs}async createRenderable(e){let t=e.meshData;if(t.data==null)throw Error(`meshData.data undefined`);if(t.desc=JSON.parse(t.desc),t.desc==null)throw Error(`meshData.desc undefined`);let n=t.desc.prims[0],r=n.vertexCount,i=n.atrbs[0].view,a=n.atrbs[0].view.byteCount,o=n.atrbs[0].view.byteOffset,s=null;if(i.type!==`U32`)return Q().warnOnce(`unexpected meshData.data format`),{memUsageBytes:0};s=new Uint32Array(t.data.buffer,o,a/4);let c=this.extractHeader(s),l=Math.ceil(r/H),u=new Uint32Array(r),d=[];for(let e=0;e<l;e++){let t=this._data.textureAtlas.requestPage();if(t===null&&(this._freeInvisibleTiles(),t=this._data.textureAtlas.requestPage()),t===null)return Q().warnOnce(`ran out of gaussian splat memory`),{memUsageBytes:0};{d.push(t);let n=r-e*H,i=Math.min(n,H),a=e*H;for(let e=0;e<i;e++)u[e+a]=e+U*t;let o=e*Je;this._pageBuffer.set(s.subarray(o,o+i*4)),this._pageBuffer.set(c.packedHeader,Je);let l=t*U,f=l%V,p=Math.floor(l/V);this._data.textureAtlas.update(f,p,this._pageBuffer)}}let f=new Float64Array(3*r),m=new Float64Array(r),h=2.048,g=c.tileOrigin.x*h,_=c.tileOrigin.y*h,v=c.tileOrigin.z*h,y=c.invPosScale,b=0,x=0;for(let e=0;e<r;e++){let t=e*4,{rawX:n,rawY:r,rawZ:i}=this._extractGaussianPosition(s,t),a=this._extractGaussianSphericalScale(s,t);f[b]=n*y+g,f[b+1]=r*y+_,f[b+2]=i*y+v,m[e]=a*a,x=Math.max(x,a),b+=3}let S=null;if(t.desc.obb){let e=t.desc.obb.quaternion;S=new te(t.desc.obb.center,t.desc.obb.halfSize,p(...e))}S||=(Q().warnOnce(`encountered tile without a bounding box`),new te);let C=new Xe(e.handle,S,u,d,f,m,x);return this._memCache.put(`${C.handle}`,C),this._gaussianTileHandles.set(e.handle,C),this._cacheMemory+=C.usedMemory,{memUsageBytes:C.usedMemory}}_extractGaussianPosition(e,t){let n=e[t+1];return{rawX:16383&n,rawY:n>>>14&16383,rawZ:n>>>28&15|(1023&e[t+2])<<4}}_extractGaussianSphericalScale(e,t){let n=e[t+2],r=n>>>10&255,i=n>>>18&255,a=n>>>26&63|(3&e[t+3])<<6,o=Math.exp(r/16-10),s=Math.exp(i/16-10),c=Math.exp(a/16-10);return Math.max(o,s,c)}freeRenderable(e){let t=this._gaussianTileHandles.get(e);t&&(t.isVisible?this._usedMemory-=t.usedMemory:this._cacheMemory-=t.usedMemory,t.pageIds.forEach(e=>this._data.textureAtlas.freePage(e)),this.freeObject(t),this._gaussianTileHandles.delete(e)),this._updateGaussians()}freeObject(e){this._memCache.pop(`${e.handle}`)}get visibleAtCurrentScale(){return We(this.layer.effectiveScaleRange,this.view.scale)}setRenderableVisibility(e,t,n){for(let r=0;r<n;r++){if(!t[r])continue;let n=e[r],i=this._gaussianTileHandles.get(n);if(i){if(i.isVisible)continue;i.isVisible=!0,this._usedMemory+=i.usedMemory,this._cacheMemory-=i.usedMemory,this._memCache.pop(`${n}`)}}for(let r=0;r<n;r++){if(t[r])continue;let n=e[r],i=this._gaussianTileHandles.get(n);if(i){if(!i.isVisible)continue;i.isVisible=!1,this._usedMemory-=i.usedMemory,this._cacheMemory+=i.usedMemory,this._memCache.put(`${n}`,i)}}this._updateGaussians()}destroy(){g(this),this._suspendedHandle&&=r(this._suspendedHandle),this._renderNode.destroy(),this._memCache.destroy()}_canProjectWithoutEngine(){if(this.view.state.viewingMode===1||s(this.view.renderSpatialReference)||o(this.view.renderSpatialReference))return!0;if(this.layer.esriCrsSpatialReference&&c(this.layer.esriCrsSpatialReference,this.view.renderSpatialReference)){let e=x(this.layer.esriCrsSpatialReference),t=this.view.heightModelInfo;return this._useEsriCrs=m(e,t,!1)===0,this._useEsriCrs&&e&&(this._metersPerVCSUnit=l(1,`meters`,e.heightUnit),this.fullExtentInLocalViewSpatialReference=this.layer.esriCrsFullExtent),this._useEsriCrs}return!1}_elevationInfoChanged(e){if(e?.offset){if(this._useEsriCrs){let t=C(e?.unit)/this._metersPerVCSUnit,n=e?.offset??0;this._wasm?.setLayerOffset(this,n*t)}else this._wasm?.setLayerOffset(this,S(e))}else this._wasm?.setLayerOffset(this,0)}_updateGaussians(){let e=[];for(let t of this._gaussianTileHandles.values())t.isVisible&&e.push(t);this._data.updateGaussianVisibility(e),this.notifyChange(`updating`)}_freeInvisibleTiles(){for(let e of this._gaussianTileHandles.values())e.isVisible||this._deleteTile(e)}get _data(){return this._renderNode.data}extractHeader(e){let t=e.length-4,n=this.reinterpretU32AsFloat(e[t]),r=this.reinterpretU32AsFloat(e[t+1]),i=this.reinterpretU32AsFloat(e[t+2]),a=1/(1<<(255&e[t+3]));return{packedHeader:e.subarray(t,t+4),tileOrigin:{x:n,y:r,z:i},invPosScale:a}}_deleteTile(e){this._wasm?.onRenderableEvicted(this,e.handle,e.usedMemory),this.freeRenderable(e.handle)}reinterpretU32AsFloat(e){return this._u32View[0]=e,this._f32View[0]}get performanceInfo(){let e=0,t=0;return this._gaussianTileHandles.forEach(n=>{n.isVisible?e++:t++}),new Ke(this.usedMemory,e,t,this.cachedMemory)}};t([u()],$.prototype,`layer`,void 0),t([u()],$.prototype,`fullExtentInLocalViewSpatialReference`,void 0),t([u({readOnly:!0})],$.prototype,`visibleAtCurrentScale`,null),$=t([f(`esri.views.3d.layers.GaussianSplatLayerView3D`)],$);var ht=$;export{G as a,ht as default,ot as i,K as n,it as o,lt as r,W as s,mt as t};
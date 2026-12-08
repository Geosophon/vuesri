import{L as e}from"./chunk-Cmz5qQ5C.js";import{h as t,s as n}from"./chunk-CsvnPRfA.js";import{o as r,t as i}from"./chunk-C1vX1kdU.js";import{c as a,u as o}from"./chunk-DetUYXIj.js";import{t as s}from"./chunk-DTWx4Jz6.js";import{t as c}from"./chunk-DEY0M3yy.js";import{n as l}from"./chunk-5susYlHP.js";var u=class{constructor(e,t,n,r,i,a,o,s,c){this.createQuery=e,this.deleteQuery=t,this.resultAvailable=n,this.getResult=r,this.disjoint=i,this.beginTimeElapsed=a,this.endTimeElapsed=o,this.createTimestamp=s,this.timestampBits=c}},d=!1;function f(e,t){if(t.disjointTimerQuery)return null;let n=e.getExtension(`EXT_disjoint_timer_query_webgl2`);return n?new u(()=>e.createQuery(),t=>{e.deleteQuery(t),d=!1},t=>e.getQueryParameter(t,e.QUERY_RESULT_AVAILABLE),t=>e.getQueryParameter(t,e.QUERY_RESULT),()=>e.getParameter(n.GPU_DISJOINT_EXT),t=>{d||(d=!0,e.beginQuery(n.TIME_ELAPSED_EXT,t))},()=>{e.endQuery(n.TIME_ELAPSED_EXT),d=!1},e=>n.queryCounterEXT(e,n.TIMESTAMP_EXT),()=>e.getQuery(n.TIMESTAMP_EXT,n.QUERY_COUNTER_BITS_EXT)):(n=e.getExtension(`EXT_disjoint_timer_query`),n?new u(()=>n.createQueryEXT(),e=>{n.deleteQueryEXT(e),d=!1},e=>n.getQueryObjectEXT(e,n.QUERY_RESULT_AVAILABLE_EXT),e=>n.getQueryObjectEXT(e,n.QUERY_RESULT_EXT),()=>e.getParameter(n.GPU_DISJOINT_EXT),e=>{d||(d=!0,n.beginQueryEXT(n.TIME_ELAPSED_EXT,e))},()=>{n.endQueryEXT(n.TIME_ELAPSED_EXT),d=!1},e=>n.queryCounterEXT(e,n.TIMESTAMP_EXT),()=>n.getQueryEXT(n.TIMESTAMP_EXT,n.QUERY_COUNTER_BITS_EXT)):null)}var p=class{constructor(){this._result=!1}dispose(){this._program=e(this._program)}get result(){return this._program!=null&&(this._result=this._test(this._program),this.dispose()),this._result}},m=class extends p{constructor(e){super(),this._rctx=e,this._program=e.programCache.acquire(`
    precision highp float;

    attribute vec2 position;
    varying vec2 v_uv;

    void main() {
      v_uv = position;
      gl_Position = vec4(position * 2.0 - 1.0, 0.0, 1.0);
    }
    `,`
    precision highp float;

    varying vec2 v_uv;

    uniform sampler2D u_texture;

    void main() {
      gl_FragColor = texture2D(u_texture, v_uv);
    }
    `,a)}dispose(){super.dispose()}_test(e){let a=this._rctx;if(!a.gl)return e.dispose(),!0;let u=new r(1);u.wrapMode=33071,u.samplingMode=9728;let d=new l(a,u),f=new c(a,o,new Uint16Array([0,0,1,0,0,1,1,1])),p=new s(a,f),m=new r;m.samplingMode=9729,m.wrapMode=33071;let g=new i(a,m,h);a.useProgram(e),a.bindTexture(g,0),e.setUniform1i(`u_texture`,0);let _=a.getBoundFramebufferObject(),{x:v,y,width:b,height:x}=a.getViewport();a.bindFramebuffer(d),a.setViewport(0,0,1,1),a.setClearColor(0,0,0,0),a.setBlendingEnabled(!1),a.clear(16384),a.bindVAO(p),a.drawArrays(t.TRIANGLE_STRIP,0,4);let S=new Uint8Array(4);return d.readPixels(0,0,1,1,6408,n.UNSIGNED_BYTE,S),p.dispose(),d.dispose(),g.dispose(),a.setViewport(v,y,b,x),a.bindFramebuffer(_),S[0]!==255}},h=new Image;h.src=`data:image/svg+xml,%3C%3Fxml version='1.0' encoding='UTF-8'%3F%3E%3Csvg width='5' height='5' version='1.1' viewBox='0 0 5 5' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='5' height='5' fill='%23f00' fill-opacity='.5'/%3E%3C/svg%3E%0A`,h.width=5,h.height=5,h.decode();export{f as i,p as n,d as r,m as t};
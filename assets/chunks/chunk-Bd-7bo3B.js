import{c as e,r as t}from"./chunk-Caa_TWc6.js";import{t as n}from"./chunk-BXF6O_lN.js";import{t as r}from"./chunk-B1hC7ZJB.js";import{t as i}from"./chunk-BUBl5WJE.js";import{n as a,t as o}from"./chunk-ESansrKa.js";import{t as s}from"./chunk-BA4kZ9PI.js";function c(c,l){c.include(r,l),c.include(n,l),c.fragment.include(i);let{output:u,oitPass:d,discardInvisibleFragments:f,snowCover:p}=l,m=u===10,h=t(u),g=e(u)&&d===1,_=e(u)&&d!==1,v=0;(_||h||g)&&c.outputs.add(`fragColor`,`vec4`,v++),h&&c.outputs.add(`fragEmission`,`vec4`,v++),g&&c.outputs.add(`fragAlpha`,`float`,v++),c.fragment.code.add(a`
    void outputColorHighlightOID(vec4 finalColor, const in vec3 vWorldPosition, vec3 emissiveSymbolColor ${o(p,`, float snow`)}) {
      ${o(m,`finalColor.a = 1.0;`)}

      ${o(f,`if (finalColor.a < ${a.float(s)}) { discard; }`)}

      finalColor = applySlice(finalColor, vWorldPosition);
      ${o(g,a`fragColor = premultiplyAlpha(finalColor);
             fragAlpha = finalColor.a;`)}
      ${o(_,`fragColor = finalColor;`)}
      ${o(h,`fragEmission = ${o(p,`mix(finalColor.a * getEmissions(emissiveSymbolColor), vec4(0.0), snow);`,`finalColor.a * getEmissions(emissiveSymbolColor);`)}`)}
      calculateOcclusionAndOutputHighlight();
      ${o(m,`outputObjectAndLayerIdColor();`)}
    }
  `)}export{c as t};
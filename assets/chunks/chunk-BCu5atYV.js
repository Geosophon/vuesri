import{d as e}from"./chunk-DGiCSvEy.js";import{n as t}from"./chunk-ESansrKa.js";function n(n){n.code.add(t`
    const float GAMMA = ${t.float(e)};
    const float INV_GAMMA = ${t.float(1/e)};

    vec4 delinearizeGamma(vec4 color) {
      return vec4(pow(color.rgb, vec3(INV_GAMMA)), color.a);
    }

    vec3 linearizeGamma(vec3 color) {
      return pow(color, vec3(GAMMA));
    }
  `)}export{n as t};
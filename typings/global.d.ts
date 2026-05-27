import type { ScaleRangeLayerProperties } from "@arcgis/core/layers/mixins/ScaleRangeLayer";
import type Layer from "@arcgis/core/layers/Layer";

declare module '@arcgis/core/views/3d/externalRenderers' {
  const externalRenderers: any
  export = externalRenderers;
}

declare module '@arcgis/core/layers/mixins/ScaleRangeLayer' {

  function ScaleRangeLayer (layer: new () => Layer): Layer & ScaleRangeLayerProperties;

  export {
    ScaleRangeLayer,
  }
}

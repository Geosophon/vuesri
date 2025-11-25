declare module '@arcgis/core/views/3d/externalRenderers' {
  const externalRenderers: any
  export = externalRenderers;
}

declare module '@arcgis/core/layers/mixins/ScaleRangeLayer' {

  function ScaleRangeLayer (layer: new () => __esri.Layer): __esri.Layer & __esri.ScaleRangeLayerProperties;

  export {
    ScaleRangeLayer,
  }
}

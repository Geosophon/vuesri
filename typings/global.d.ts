
declare module 'esri/layers/mixins/ScaleRangeLayer' {

  function ScaleRangeLayer (layer: new () => __esri.Layer): __esri.Layer & __esri.ScaleRangeLayerProperties;

  export {
    ScaleRangeLayer,
  }
}

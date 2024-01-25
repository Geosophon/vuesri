export interface QueryParams {
  REQUEST: 'GetTile',
  SERVICE: 'WMTS',
  VERSION: '1.0.0',
  FORMAT: 'application/vnd.mapbox-vector-tile',
  TILEROW: string,
  TILECOL: string,

  LAYER: string,
  TILEMATRIXSET: string,
  TILEMATRIX: string,

}
export {}

import { Extent, TileInfo } from '@vuesri-core/arcgis'

export const lods = [
  {
    'level': 0,
    'resolution': 78271.51696400007,
    'scale': 295828763.7957775,
  },
  {
    'level': 1,
    'resolution': 39135.758482000034,
    'scale': 147914381.89788875,
  },
  {
    'level': 2,
    'resolution': 19567.879241000017,
    'scale': 73957190.94894437,
  },
  {
    'level': 3,
    'resolution': 9783.939620500008,
    'scale': 36978595.47447219,
  },
  {
    'level': 4,
    'resolution': 4891.969810250004,
    'scale': 18489297.737236094,
  },
  {
    'level': 5,
    'resolution': 2445.984905125002,
    'scale': 9244648.868618047,
  },
  {
    'level': 6,
    'resolution': 1222.992452562501,
    'scale': 4622324.434309023,
  },
  {
    'level': 7,
    'resolution': 611.4962262812505,
    'scale': 2311162.2171545117,
  },
  {
    'level': 8,
    'resolution': 305.74811314062526,
    'scale': 1155581.1085772559,
  },
  {
    'level': 9,
    'resolution': 152.87405657031263,
    'scale': 577790.5542886279,
  },
  {
    'level': 10,
    'resolution': 76.43702828515632,
    'scale': 288895.27714431396,
  },
  {
    'level': 11,
    'resolution': 38.21851414257816,
    'scale': 144447.63857215698,
  },
  {
    'level': 12,
    'resolution': 19.10925707128908,
    'scale': 72223.81928607849,
  },
  {
    'level': 13,
    'resolution': 9.55462853564454,
    'scale': 36111.909643039246,
  },
  {
    'level': 14,
    'resolution': 4.77731426782227,
    'scale': 18055.954821519623,
  },
  {
    'level': 15,
    'resolution': 2.388657133911135,
    'scale': 9027.977410759811,
  },
  {
    'level': 16,
    'resolution': 1.1943285669555674,
    'scale': 4513.988705379906,
  },
  {
    'level': 17,
    'resolution': 0.5971642834777837,
    'scale': 2256.994352689953,
  },
  {
    'level': 18,
    'resolution': 0.29858214173889186,
    'scale': 1128.4971763449764,
  },
  {
    'level': 19,
    'resolution': 0.14929107086944593,
    'scale': 564.2485881724882,
  },
  {
    'level': 20,
    'resolution': 0.07464553543472296,
    'scale': 282.1242940862441,
  },
  {
    'level': 21,
    'resolution': 0.03732276771736148,
    'scale': 141.06214704312205,
  },
  {
    'level': 22,
    'resolution': 0.01866138385868074,
    'scale': 70.53107352156103,
  },
]

export const origin = {
  x: -20037508.342787,
  y: 20037508.342787,
}
export const levelToScale = lods.reduce((a, c) => (a[c.level] = c.scale, a), {} as Record<string, number>)

/* xmax
: 
20037508.34278
xmin
: 
-20037508.342787
ymax
: 
20037508.342787
ymin
: 
-20037508.34278 */
export const fullExtent = new Extent({
  spatialReference: {
    wkid: 3857,
  },
  xmin: -20037508.342787,
  ymin: -20037508.34278,
  xmax: 20037508.34278,
  ymax: 20037508.342787,
})


export const tileInfo = new TileInfo({
  format: 'pbf',
  'dpi': 96,
  'origin': {
    'spatialReference': {
      'wkid': 3857,
    },
    'x': -20037508.342787,
    'y': 20037508.342787,
  },
  lods,
  size: [512, 512],
  'spatialReference': {
    'wkid': 102100,
  },
})


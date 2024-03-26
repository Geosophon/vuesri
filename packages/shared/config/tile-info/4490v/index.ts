import { TileInfo } from '@vuesri-core/arcgis'

export const lods = [
  {
    'level': 0,
    'levelValue': '0',
    'resolution': 0.35156250655789517,
    'scale': 590995197.141669,
  },
  {
    'level': 1,
    'levelValue': '1',
    'resolution': 0.17578125327894786,
    'scale': 295497598.570835,
  },
  {
    'level': 2,
    'levelValue': '2',
    'resolution': 0.08789062663947363,
    'scale': 147748799.285417,
  },
  {
    'level': 3,
    'levelValue': '3',
    'resolution': 0.043945313319736876,
    'scale': 73874399.6427086,
  },
  {
    'level': 4,
    'levelValue': '4',
    'resolution': 0.021972656659868438,
    'scale': 36937199.8213543,
  },
  {
    'level': 5,
    'levelValue': '5',
    'resolution': 0.010986328329934248,
    'scale': 18468599.9106772,
  },
  {
    'level': 6,
    'levelValue': '6',
    'resolution': 0.005493164164967113,
    'scale': 9234299.95533858,
  },
  {
    'level': 7,
    'levelValue': '7',
    'resolution': 0.0027465820824835565,
    'scale': 4617149.97766929,
  },
  {
    'level': 8,
    'levelValue': '8',
    'resolution': 0.001373291041241781,
    'scale': 2308574.98883465,
  },
  {
    'level': 9,
    'levelValue': '9',
    'resolution': 0.0006866455206208876,
    'scale': 1154287.49441732,
  },
  {
    'level': 10,
    'levelValue': '10',
    'resolution': 0.0003433227603104444,
    'scale': 577143.747208661,
  },
  {
    'level': 11,
    'levelValue': '11',
    'resolution': 0.00017166138015522247,
    'scale': 288571.873604331,
  },
  {
    'level': 12,
    'levelValue': '12',
    'resolution': 0.00008583069007761095,
    'scale': 144285.936802165,
  },
  {
    'level': 13,
    'levelValue': '13',
    'resolution': 0.0000429153450388056,
    'scale': 72142.9684010827,
  },
  {
    'level': 14,
    'levelValue': '14',
    'resolution': 0.00002145767251940283,
    'scale': 36071.4842005414,
  },
  {
    'level': 15,
    'levelValue': '15',
    'resolution': 0.000010728836259701414,
    'scale': 18035.7421002707,
  },
  {
    'level': 16,
    'levelValue': '16',
    'resolution': 0.0000053644181298507004,
    'scale': 9017.87105013534,
  },
  {
    'level': 17,
    'levelValue': '17',
    'resolution': 0.0000026822090649253502,
    'scale': 4508.93552506767,
  },
  {
    'level': 18,
    'levelValue': '18',
    'resolution': 0.000001341104532462678,
    'scale': 2254.46776253384,
  },
  {
    'level': 19,
    'levelValue': '19',
    'resolution': 6.70552266231339e-7,
    'scale': 1127.23388126692,
  },
  {
    'level': 20,
    'levelValue': '20',
    'resolution': 3.352761330362788e-7,
    'scale': 563.6169405,
  },
]

export const origin = {
  x: -180,
  y: 90,
}
export const levelToScale = lods.reduce((a, c) => (a[c.level] = c.scale, a), {} as Record<string, number>)

export const fullExtent = {
  xmin: -180,
  ymin: -90,
  xmax: 180,
  ymax: 90,
}


export const tileInfo = new TileInfo({
  size: [256, 256],
  origin,
  lods,
})

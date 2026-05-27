<script lang="ts" setup>

import { SimpleRenderer, CIMSymbol } from '@vuesri-core/arcgis'
import { VaMapView } from '@vuesri-core/components/map-view'
import { VaTdtBasemap } from '@vuesri-core/components/tdt-basemap'
import { VaServerFeatureLayer } from '@vuesri-core/components/server-feature-layer'
import type { CIMTextSymbol } from "@arcgis/core/symbols/cim/types";

const renderer = new SimpleRenderer({
  symbol: new CIMSymbol({
    data: {
      type: 'CIMSymbolReference',
      symbol: {
        type: 'CIMPointSymbol',
        symbolLayers: [
          {
            type: 'CIMPictureMarker',
            enable: true,
            anchorPoint: {
              x: 0,
              y: 0,
            },
            primitiveName: 'picture',
            size: 10,
            scaleX: 1,
            tintColor: [255, 255, 255, 255],
            url: import.meta.env.VITE_BASE_URL + '/images/demo/fx.png',
            rotation: 50,
            anchorPointUnits: 'Relative',
          },
          {
            type: 'CIMVectorMarker',
            enable: true,
            size: 7,
            colorLocked: false,
            anchorPointUnits: 'Relative',
            frame: {
              xmin: -5,
              ymin: -5,
              xmax: 5,
              ymax: 5,
            },
            markerGraphics: [
              {
                type: 'CIMMarkerGraphic',
                geometry: {
                  x: 15,
                  y: 0,
                },
                symbol: {
                  type: 'CIMTextSymbol',
                  fontFamilyName: 'Arial',
                  // fontStyleName: 'Regular',
                  height: 15,
                  horizontalAlignment: 'Center',
                  offsetX: 0,
                  offsetY: 0,
                  symbol: {
                    type: 'CIMPolygonSymbol',
                    symbolLayers: [
                      {
                        type: 'CIMSolidFill',
                        enable: true,
                        color: [255, 255, 255, 255],
                      },
                    ],
                  },
                  verticalAlignment: 'Center',
                } as CIMTextSymbol,
                primitiveName: 'textStringTest',
                textString: '10',
              },
            ],
            scaleSymbolsProportionally: true,
            respectFrame: true,
          },
          {
            type: 'CIMVectorMarker',
            enable: true,
            size: 14,
            frame: {
              xmin: 0,
              ymin: 0,
              xmax: 10,
              ymax: 10,
            },
            anchorPointUnits: 'Absolute',
            markerGraphics: [
              {
                type: 'CIMMarkerGraphic',
                geometry: {
                  rings: [
                    [
                      [0, 0],
                      [0, 10],
                      [18, 10],
                      [18, 0],
                      [0, 0],
                    ],
                  ],
                },
                symbol: {
                  type: 'CIMPolygonSymbol',
                  symbolLayers: [
                    {
                      type: 'CIMSolidFill',
                      enable: true,
                      color: [70, 126, 151, 200],
                    },
                  ],
                },
              },
            ],
            scaleSymbolsProportionally: true,
            respectFrame: true,
          },
        ],

      },
      primitiveOverrides: [
        {
          type: 'CIMPrimitiveOverride',
          primitiveName: 'picture',
          propertyName: 'Rotation',
          valueExpressionInfo: {
            type: 'CIMExpressionInfo',
            expression: `
                        return $feature.winddir;
                      `,
            returnType: 'Default',
          },
        },
        {
          type: 'CIMPrimitiveOverride',
          primitiveName: 'textStringTest',
          propertyName: 'TextString',
          valueExpressionInfo: {
            type: 'CIMExpressionInfo',
            expression: `
                        return $feature.windsp;
                      `,
            returnType: 'Default',
          },
        },
      ],

    },
  }),
})

</script>
<template>
  <VaMapView
    :default-options="{
      zoom: 8,
      center: [120.00260299096858, 29.27230368675745]
    }"
  >
    <VaTdtBasemap 
      :type="'vec_w'"
      :anno="false" 
  
      :spatial-reference="{
        wkid: 3857
      }"
    ></VaTdtBasemap>
  
    <VaServerFeatureLayer
      url="https://jiegan.zjsophon.com/arcgis/rest/services/fcsj/MapServer/0"
      :renderer="renderer"
    ></VaServerFeatureLayer>
  </VaMapView>
</template>

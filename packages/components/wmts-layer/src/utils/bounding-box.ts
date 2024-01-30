import { Extent } from '@vuesri-core/arcgis'

/**
 * <ows:WGS84BoundingBox>
    <ows:LowerCorner>
      -180 -90
    </ows:LowerCorner>
    <ows:UpperCorner>
      180 90
    </ows:UpperCorner>
</ows:WGS84BoundingBox>
 */
export const createWGS84BoundingBoxDOM = function (
  bbox = new Extent({
    xmin: -180,
    ymin: -90,
    xmax: 180,
    ymax: 90,
    spatialReference: {
      wkid: 4326,
    },
  }),
) {
  const dom = document.createElement('ows:WGS84BoundingBox')
  const lowerCorner = document.createElement('ows:LowerCorner')
  lowerCorner.textContent = bbox.xmin + ' ' + bbox.ymin
  const upperCorner = document.createElement('ows:UpperCorner')
  upperCorner.textContent = bbox.xmax + ' ' + bbox.ymax
  dom.appendChild(lowerCorner)
  dom.appendChild(upperCorner)
  return dom
}


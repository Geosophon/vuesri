<script lang="ts">
import { useGraphicsLayer } from '@vuesri-core/composables'
import { NormalObject } from '@vunk/core'
import { defineComponent, PropType, watch } from 'vue'
import { ToggleHandler } from '@vunk/core/shared/utils-class'
import { isNotEmptyObject } from '@vunk/core/shared/utils-object'
import type Graphic from "@arcgis/core/Graphic";
import type Collection from "@arcgis/core/core/Collection";
import type Symbol from "@arcgis/core/symbols/Symbol";

export default defineComponent({
  props: {
    data: {
      type: Object as PropType<NormalObject|null>,
      required: true,
    },
    symbol: {
      type: Object as PropType<Symbol>,
      required: true,
    },
  },
  setup (props) {
    const layer = useGraphicsLayer()

    class ToggleSymbol extends ToggleHandler {
      map: Map<Graphic, Symbol> = new Map()
      add (gs: Graphic[] | Collection<Graphic>) {
        gs.forEach((g) => {
          // 储存原来的 symbol
          this.map.set(g, g.symbol)
          g.symbol = props.symbol
        })
        this.removeHandler = () => {
          gs.forEach((g) => {
            const symbol = this.map.get(g)
            symbol && (g.symbol = symbol)
          })
          this.map = new Map()
        }
      }

      reset (gs: Graphic[] | Collection<Graphic>) {
        this.remove()
        this.add(gs)
      }
    }

    const toggleSymbol = new ToggleSymbol()

    watch(() => props.data, (v) => {
      
      if (v && isNotEmptyObject(v)) {
       
        /* find graphic in layer*/
        const graphics = layer.graphics.filter((g) => {
          let flag = true
          Object.keys(v).forEach((key) => {
            if (g.attributes[key] !== v[key]) {
              flag = false
            }
          })
          return flag
        })

        toggleSymbol.reset(graphics)

      } else {
        toggleSymbol.remove()
      }
    }, { immediate: true, deep: true })
   
    return () => null
  },
})
</script>

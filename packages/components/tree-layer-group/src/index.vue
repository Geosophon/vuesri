<script lang="ts">
import { props } from './ctx'
import { defineComponent, provide, shallowReactive, VNode } from 'vue'
import { AnyFunc } from '@vunk/core'
import { TreeNode } from './types'
export default defineComponent({
  name: 'VaTreeLayerGroup',
  props,
  setup (props, ctx) {
    // core
    // 收集tree-layer-item的实例到这个这个变量中 形成type: vm的键值对
    const layerItems = shallowReactive<Record<string, { slots: {default: AnyFunc} }>>({})
    provide('vaTreeLayerGroupLayerItems', layerItems)
    const slots = ctx.slots as any

    return () => {
      const tempSlots = slots.default() // 加载需要的temp
      const renderTreeList = (list: TreeNode[]) => {
        const stack = [...list]
        let i = 0
        while (stack[i]) {
          const children = stack[i].children
          if (children) {
            stack.push(...children)
          }
          i++
        }
        return stack.reduce((a, c) => {
          if (c.layer && layerItems[c.layer.type]) {
            // 向插槽提供 layer和 node 变量
            const source = layerItems[c.layer.type]
              .slots
              .default({
                layer: c.layer,
                node: c,
              }) as VNode | VNode[]
 

            // fix: key for v-for
            if (Array.isArray(source)) {
              source.forEach(vnode => {
                a.push(vnode)
              })
            } else {
              a.push(source)
            }

  
          }
          return a
        }, [] as VNode[])
      }

      const vnodes = renderTreeList(props.data)

      return [
        tempSlots, // slots 会添加 vm 到 layerItems中
        vnodes,
      ]
    }
  },
})
</script>

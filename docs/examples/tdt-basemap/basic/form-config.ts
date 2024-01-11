import { FormItemRendererSource } from '@vunk/form'
export const formItems: FormItemRendererSource[] = [
  {
    templateType: 'VkfRadio',
    label: '地图类型',
    prop: 'type',
    options: [
      {
        value: 'vec_c',
      }, 
      {
        value: 'img_c',
      }, 
      {
        value: 'ter_c',
      },

      {
        value: 'vec_w',
      }, 
      {
        value: 'img_w',
      }, 
      {
        value: 'ter_w',
      },
    ],
  },
  {
    templateType: 'VkfSwitch',
    label: '地图注记',
    prop: 'anno',
    
  },
]
<script lang="tsx" setup>
import { setData } from '@vunk/core'
import { FormItemRendererSource, VkfForm } from '@vunk/form'
import { ref } from 'vue'
const emit = defineEmits(['go'])
const data = ref({
  ObjectId: 57,
})

const formItems:FormItemRendererSource[] = [
  {
    templateType: 'VkfInput',
    label: 'ObjectId',
    prop: 'ObjectId',
  },
  {
    templateType: 'VkfButton',
    buttonLabel: 'go',
    onClick: () => {
      emit('go', data.value)
    },
  },
]

</script>
<template>
  <VkfForm 
    :inline="true" 
    :form-items="formItems"
    :data="data"
    @setData="setData(data, $event)"
  ></VkfForm>
</template>

export const createMd = (t: string, l: string) => `---
title: ${t}
---

# ${t}

${t}


## 基础用法

:::demo{preview="${l}/basic.vue"}
:::

## ${t} 其他
`

export const createVue = () => `<script lang="ts" setup>

</script>
<template>
  <div></div>
</template>`

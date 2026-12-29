<script setup lang="ts">
const box = ref<HTMLElement>()
const failed = ref(false)
let stop: (() => void) | undefined

onMounted(async () => {
  try {
    const { startStack } = await import('~/scene/stack.js')
    // The layer faces are drawn with the page font, so wait for it, but not for long.
    await Promise.race([
      Promise.all(['500', '600'].map(w => document.fonts.load(`${w} 20px "Hanken Grotesk"`))),
      new Promise(resolve => setTimeout(resolve, 2500)),
    ]).catch(() => {})
    if (box.value) stop = startStack(box.value)
  } catch {
    // No WebGL: the text carries the page on its own.
    failed.value = true
  }
})

onBeforeUnmount(() => stop?.())
</script>

<template>
  <div
    v-show="!failed"
    id="sys"
    ref="box"
    role="img"
    aria-label="Four layers of a system: website and app, API, payments, and database"
  />
</template>

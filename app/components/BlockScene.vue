<script setup lang="ts">
const canvas = ref<HTMLCanvasElement>()

onMounted(async () => {
  try {
    const { startBlocks } = await import('~/scene/blocks.js')
    if (canvas.value) startBlocks(canvas.value)
  } catch {
    // No WebGL: the page still reads as white text on black, without the demo button.
    if (canvas.value) canvas.value.hidden = true
    document.getElementById('send')?.setAttribute('hidden', '')
  }
})
</script>

<template>
  <canvas id="scene" ref="canvas" aria-hidden="true" />
</template>

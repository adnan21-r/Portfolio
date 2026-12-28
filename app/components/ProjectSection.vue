<script setup lang="ts">
defineProps<{ id: string, title: string, lead: string, text: string, stack: string, code?: string }>()
</script>

<template>
  <section :id="id" data-shape>
    <div>
      <h2>{{ title }}</h2>
      <p class="lead">{{ lead }}</p>
      <p>{{ text }}</p>
      <p class="stack">{{ stack }}</p>
      <p v-if="code" class="work"><a :href="code">See the code on GitHub</a></p>
    </div>
  </section>
</template>

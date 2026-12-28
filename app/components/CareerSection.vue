<script setup lang="ts">
const line = ref<HTMLElement>()

// The line fills in as you scroll past it.
const fill = () => {
  if (!line.value) return
  const { top, height } = line.value.getBoundingClientRect()
  line.value.style.setProperty('--p', String(Math.max(0, Math.min(1, (innerHeight * 0.62 - top) / height))))
}

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return line.value?.style.setProperty('--p', '1')
  fill()
  addEventListener('scroll', fill, { passive: true })
})
onBeforeUnmount(() => removeEventListener('scroll', fill))
</script>

<template>
  <section id="career" class="flat">
    <h2>How I got here</h2>
    <ol id="line" ref="line">
      <li>
        <small>June 2025 to now</small>
        <h3>Orion Dev</h3>
        <span>Software Developer</span>
        <p>I build client systems from the first table up, mostly in Laravel: HR, reporting and support. I’m also on the team behind a social gaming app, working in .NET on teams, reservations and login.</p>
      </li>
      <li>
        <small>March to September 2025</small>
        <h3>Xpertbot</h3>
        <span>Backend Developer, remote</span>
        <p>Laravel services from the first database diagram to JWT login and validation.</p>
      </li>
      <li>
        <small>Studying now</small>
        <h3>Lebanese International University</h3>
        <span>Master’s in Computer Engineering</span>
        <p>I finished my BS in the same field in fall 2026 and went straight on, while working as a developer.</p>
      </li>
    </ol>
  </section>
</template>

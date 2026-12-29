<script setup lang="ts">
const projects = [
  {
    title: 'Online store, Lebanon',
    text: 'Bundles, gift boxes, discounts and checkout, with one new API serving the website and the mobile app.',
    stack: 'Laravel, Nuxt',
  },
  {
    title: 'Online store, Saudi Arabia',
    text: 'Card payments with Visa, Mastercard and mada, sign-in by SMS code, invoices, and an Arabic and English catalogue.',
    stack: 'Laravel, Nuxt',
  },
  {
    title: 'Social gaming platform',
    text: 'Teams, leagues, match pages, player posts and arena bookings, on both the website and the server.',
    stack: 'Vue, Three.js, .NET',
  },
  {
    title: 'Trading portal',
    text: 'Sign-in, client and broker accounts, payment methods and the admin panels.',
    stack: 'Vue',
  },
  {
    title: 'HR for a restaurant group',
    text: 'Contracts, salaries, documents, warnings and reviews for every branch, in Arabic and English.',
    stack: 'Laravel, Nuxt',
  },
  {
    title: 'Support ticket system',
    text: 'Deadlines set by priority, a full history of every change, and alerts by email and Telegram.',
    stack: 'Laravel, Livewire',
  },
]
</script>

<template>
  <section id="work">
    <header>
      <h2>What I’ve worked on</h2>
      <p>Client products built with the Orion Dev team. Names are left out because the code is private. I’m happy to talk through any of them.</p>
    </header>
    <ul class="rows">
      <li v-for="project in projects" :key="project.title">
        <h3>{{ project.title }}</h3>
        <p>{{ project.text }}</p>
        <p>{{ project.stack }}</p>
      </li>
    </ul>
  </section>
</template>

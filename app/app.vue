<script setup lang="ts">
// In the order of the 3D shapes: dumbbell, org chart, ticket board, map.
const projects = [
  {
    id: 'fit',
    title: 'Fitness platform',
    lead: 'Four kinds of user, one backend, and an AI assistant that gets things done for each of them.',
    text: 'Members, coaches, dietitians and gym owners share one platform. I built the API, live chat, subscription billing and the assistant, which can find a gym, compare plans and request the membership.',
    stack: 'Laravel, Livewire, Reverb, Stripe',
  },
  {
    id: 'hr',
    title: 'HR and reporting for a restaurant group',
    lead: 'The whole staff side of a restaurant group in one system, from first contract to latest raise.',
    text: 'Managers handle contracts, salaries, documents and reviews for every branch, in Arabic and English. I built nearly all of the backend.',
    stack: 'Laravel, Sanctum, role permissions',
  },
  {
    id: 'tickets',
    title: 'Support ticket system',
    lead: 'Every ticket has a deadline, and the client can see whether we met it.',
    text: 'Priority sets the clock. Every status change is recorded, putting work on hold needs a reason, and alerts go out by email and Telegram.',
    stack: 'Laravel, Livewire, Microsoft Graph, Telegram',
  },
  {
    id: 'crisis',
    title: 'Crisis Control',
    lead: 'Brings displaced families, what they need and the donors who can help into one place.',
    text: 'Families appear on a map, and each new request starts an automatic workflow. Built with Shadi Daher.',
    stack: 'Laravel, Livewire, Leaflet, n8n',
    code: 'https://github.com/adnan21-r/CrisisManagment',
  },
]
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    <a class="skip" href="#main">Skip to content</a>
    <BlockScene />
    <SiteHeader />
    <main id="main">
      <HeroSection />
      <RequestDemo />
      <ProjectSection v-for="project in projects" :key="project.id" v-bind="project" />
      <CareerSection />
      <StackSection />
      <ContactSection />
    </main>
  </div>
</template>

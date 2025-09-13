<script setup>
const posts = [
  { id: 1, title: 'First Term Resumes', date: 'Aug 30, 2025', excerpt: 'School resumes for first term...' },
  { id: 2, title: 'PTA Meeting', date: 'Sep 12, 2025', excerpt: 'Parents are invited to the general meeting...' },
]
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-16">
    <h1 class="text-3xl font-bold">News & Events</h1>
    <div class="grid md:grid-cols-2 gap-6 mt-8">
      <article v-for="p in posts" :key="p.id" class="bg-white rounded-xl shadow p-6">
        <div class="text-xs text-slate-500">{{ p.date }}</div>
        <h3 class="text-lg font-semibold mt-1">{{ p.title }}</h3>
        <p class="text-sm mt-2 text-slate-600">{{ p.excerpt }}</p>
        <a href="#" class="text-brand-700 text-sm mt-3 inline-block">Read more →</a>
      </article>
    </div>
  </div>
</template>

<script setup>
import site from '@/content/site'
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-16 prose prose-slate">
    <h1>About {{ site.name }}</h1>
    <p>{{ site.valueProp }}</p>
    <h2>Mission & Values</h2>
    <p>Guided by our motto <em>{{ site.motto }}</em>, we nurture vision, ignite passion and pursue excellence in learning and life.</p>
  </div>
</template>

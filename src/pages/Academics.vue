<script setup>
import site from '@/content/site'
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 py-16">
    <h1 class="text-3xl font-bold">Academics</h1>
    <p class="mt-3 text-slate-600 max-w-2xl">Great Landmark College runs Junior Secondary (JSS1–JSS3) and Senior Secondary (SS1–SS3) with Science, Arts and Commercial tracks.</p>

    <div class="grid md:grid-cols-3 gap-6 mt-8">
      <div v-for="cls in site.academics.structure" :key="cls" class="bg-white rounded-xl shadow p-6 text-center">
        <div class="font-semibold">{{ cls }}</div>
      </div>
    </div>

    <div class="mt-10">
      <h2 class="text-xl font-semibold">Available Tracks</h2>
      <div class="mt-3 flex flex-wrap gap-2">
        <span v-for="t in site.academics.tracks" :key="t" class="px-3 py-1 rounded-full bg-slate-100">{{ t }}</span>
      </div>
    </div>
  </div>
</template>

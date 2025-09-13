<script setup>
import site from '@/content/site'
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-16">
    <h1 class="text-3xl font-bold">Admissions</h1>
    <p class="mt-3 text-slate-600">We welcome boys and girls for Day/Boarding (as applicable). Follow the steps below to apply.</p>

    <ol class="list-decimal ml-6 mt-6 space-y-2 text-slate-700">
      <li v-for="(s, i) in site.admissions.steps" :key="i">{{ s }}</li>
    </ol>

    <div class="mt-8">
      <a href="#" class="inline-flex items-center rounded-md bg-brand-600 text-white px-4 py-2 hover:bg-brand-700">{{ site.admissions.cta }}</a>
    </div>
  </div>
</template>

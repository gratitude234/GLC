<template>
  <header class="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
      <RouterLink to="/" class="flex items-center gap-2 font-semibold text-brand-700">
        <img src="@/assets/logo-glc.svg" alt="GLC" class="h-8 w-8 rounded" />
        <span class="font-display font-extrabold">{{ site.name }}</span>
      </RouterLink>
      <nav class="ml-auto hidden md:flex items-center gap-6 text-sm">
        <RouterLink to="/" class="hover:text-brand-700">Home</RouterLink>
        <RouterLink to="/about" class="hover:text-brand-700">About</RouterLink>
        <RouterLink to="/academics" class="hover:text-brand-700">Academics</RouterLink>
        <RouterLink to="/admissions" class="hover:text-brand-700">Admissions</RouterLink>
        <RouterLink to="/news" class="hover:text-brand-700">News</RouterLink>
        <RouterLink to="/contact" class="hover:text-brand-700">Contact</RouterLink>
        <RouterLink to="/admissions" class="ml-2 inline-flex items-center rounded-md bg-brand-600 text-white px-3 py-2 hover:bg-brand-700">{{ site.admissions.cta }}</RouterLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import site from '@/content/site'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-slate-50 text-slate-800 font-sans">
    <SiteNav />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>

<script setup>
import SiteNav from '../shared/SiteNav.vue'
import SiteFooter from '../shared/SiteFooter.vue'
</script>

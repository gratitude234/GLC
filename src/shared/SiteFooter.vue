<template>
  <footer class="bg-slate-900 text-slate-200 mt-16">
    <div class="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8">
      <div>
        <div class="text-lg font-semibold">{{ site.name }}</div>
        <p class="text-sm mt-2">{{ site.slogan }}</p>
        <p class="text-xs mt-2">Motto: <span class="italic">{{ site.motto }}</span></p>
      </div>
      <div>
        <div class="font-semibold">Contact</div>
        <ul class="text-sm mt-3 space-y-1">
          <li>{{ site.contact.address }}</li>
          <li>{{ site.contact.phone }}</li>
          <li>{{ site.contact.email }}</li>
          <li>{{ site.contact.hours }}</li>
        </ul>
      </div>
      <div>
        <div class="font-semibold">Quick Links</div>
        <ul class="text-sm mt-3 space-y-1">
          <li><RouterLink to="/admissions">Admissions</RouterLink></li>
          <li><RouterLink to="/news">News & Events</RouterLink></li>
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </div>
      <div>
        <div class="font-semibold">Follow</div>
        <div class="text-sm mt-3 space-x-3">
          <a :href="site.socials.facebook">Facebook</a>
          <a :href="site.socials.instagram">Instagram</a>
          <a :href="site.socials.x">X</a>
          <a :href="site.socials.youtube">YouTube</a>
        </div>
      </div>
    </div>
    <div class="text-xs text-center py-4 border-t border-slate-800">© {{ new Date().getFullYear() }} {{ site.name }}</div>
  </footer>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import site from '@/content/site'
</script>

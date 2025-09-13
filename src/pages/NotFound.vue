<script setup>
import { useRouter } from 'vue-router';
const router = useRouter();

function goHome() {
  const userStr = localStorage.getItem('sp_user');
  try {
    const u = JSON.parse(userStr || 'null');
    if (u?.role === 'admin') return router.replace({ name: 'admin-dashboard' });
    if (u) return router.replace({ name: 'dashboard' });
  } catch {}
  router.replace({ name: 'login' });
}
</script>

<template>
  <div class="min-h-screen grid place-items-center bg-neutral-50 px-4">
    <div class="max-w-md text-center">
      <div class="mx-auto w-16 h-16 rounded-2xl bg-neutral-200 mb-4"></div>
      <h1 class="text-2xl font-semibold">Page not found</h1>
      <p class="mt-2 text-neutral-600">The page you’re looking for doesn’t exist or has moved.</p>
      <button @click="goHome" class="mt-5 rounded-lg bg-cyan-700 text-white px-4 py-2 text-sm">
        Go back home
      </button>
    </div>
  </div>
</template>


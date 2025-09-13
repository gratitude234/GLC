<script setup>
import { useRouter } from 'vue-router';
import { useAuth } from '../lib/auth';

const router = useRouter();
const { user, clearSession } = useAuth();

function logout() {
  clearSession();
  router.replace({ name: 'login' });
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-white border-b">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-md bg-cyan-700"></div>
        <span class="font-semibold">GLC — Portal</span>
      </div>

      <div class="flex items-center gap-3">
        <span class="text-sm text-neutral-600">{{ user?.full_name || 'User' }}</span>
        <button @click="logout" class="rounded-lg border px-3 py-1.5 text-sm">
          Logout
        </button>
      </div>
    </div>
  </header>
</template>


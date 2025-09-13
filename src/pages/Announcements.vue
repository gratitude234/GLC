<!-- src/pages/Announcements.vue -->
<script setup>
import { ref, onMounted } from 'vue';
import { listAnnouncements } from '@/lib/api';

const items = ref([]);
const loading = ref(false);
const errorMsg = ref('');

async function load() {
  errorMsg.value = '';
  loading.value = true;
  try {
    const { items: rows } = await listAnnouncements({ limit: 30 });
    items.value = rows;
  } catch (e) {
    errorMsg.value = e?.message || 'Failed to load announcements';
  } finally {
    loading.value = false;
  }
}

onMounted(load);
</script>

<template>
  <div class="p-4 max-w-3xl mx-auto">
    <h1 class="text-2xl font-semibold mb-4">Announcements</h1>

    <div v-if="errorMsg" class="mb-3 text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm">
      {{ errorMsg }}
    </div>

    <div v-if="loading">Loading…</div>

    <div v-else class="space-y-3">
      <div v-for="a in items" :key="a.id" class="bg-white border rounded-xl p-4">
        <div class="text-sm text-neutral-500">{{ new Date(a.published_at).toLocaleString() }}</div>
        <h2 class="text-lg font-semibold mt-1">{{ a.title }}</h2>
        <p class="mt-2 whitespace-pre-line">{{ a.body }}</p>
      </div>

      <p v-if="!items.length && !loading" class="text-neutral-500">No announcements yet.</p>
    </div>
  </div>
</template>

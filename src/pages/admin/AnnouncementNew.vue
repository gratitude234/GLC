<!-- src/pages/admin/AnnouncementNew.vue -->
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { createAnnouncement } from '@/lib/api';

const router = useRouter();
const title = ref('');
const body = ref('');
const loading = ref(false);
const msg = ref('');

async function submit() {
  msg.value = '';
  if (!title.value.trim() || !body.value.trim()) {
    msg.value = 'Title and body are required.';
    return;
  }
  loading.value = true;
  try {
    await createAnnouncement({ title: title.value.trim(), body: body.value.trim() });
    router.replace({ name: 'admin-dashboard' });
  } catch (e) {
    msg.value = e?.message || 'Failed to publish';
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="p-4 max-w-2xl mx-auto">
    <h1 class="text-2xl font-semibold mb-4">New Announcement</h1>

    <div v-if="msg" class="mb-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
      {{ msg }}
    </div>

    <div class="space-y-3 bg-white border rounded-xl p-4">
      <div>
        <label class="block text-sm font-medium">Title</label>
        <input v-model="title" class="mt-1 w-full border rounded-lg px-3 py-2" placeholder="e.g. Resumption Notice" />
      </div>
      <div>
        <label class="block text-sm font-medium">Body</label>
        <textarea v-model="body" rows="6" class="mt-1 w-full border rounded-lg px-3 py-2"
                  placeholder="Type the announcement…"></textarea>
      </div>
      <button :disabled="loading" @click="submit"
              class="rounded-lg bg-cyan-700 text-white px-4 py-2 disabled:opacity-60">
        <span v-if="!loading">Publish</span>
        <span v-else>Publishing…</span>
      </button>
    </div>
  </div>
</template>
<!-- src/pages/admin/AdminDashboard.vue -->
<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuth } from '@/lib/auth';
import { getAdminStats, listRecentUsers, listAnnouncements } from '@/lib/api';

const router = useRouter();
const { user } = useAuth();

const loading = ref(true);
const errorMsg = ref('');
const stats = ref({ total_users: 0, students: 0, staff_admins: 0, announcements: 0, new_24h: 0 });
const recentUsers = ref([]);
const announcements = ref([]);

const displayName = computed(() => user.value?.full_name || user.value?.username || 'Admin');

async function load() {
  try {
    loading.value = true;
    const [s, ru, ann] = await Promise.all([
      getAdminStats(),
      listRecentUsers({ limit: 5 }),
      listAnnouncements({ limit: 5 }),
    ]);
    stats.value = s;
    recentUsers.value = ru.items || ru || [];
    announcements.value = ann.items || ann || [];
  } catch (e) {
    errorMsg.value = e?.message || 'Failed to load dashboard';
  } finally {
    loading.value = false;
  }
}
onMounted(load);

// Use route names that actually exist in router/index.js
function goto(name) { router.push({ name }); }
</script>

<template>
  <div class="p-4 md:p-6">
    <div class="mb-5">
      <h1 class="text-2xl font-semibold">Dashboard</h1>
      <p class="text-sm text-neutral-600">Welcome, {{ displayName }}.</p>
    </div>

    <div v-if="errorMsg" class="mb-4 rounded-lg border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">
      {{ errorMsg }}
    </div>

    <!-- KPI cards -->
    <div class="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
      <div class="rounded-2xl border bg-white p-4">
        <p class="text-xs text-neutral-500">Total users</p>
        <p class="mt-1 text-2xl font-semibold">{{ stats.total_users }}</p>
      </div>
      <div class="rounded-2xl border bg-white p-4">
        <p class="text-xs text-neutral-500">Students</p>
        <p class="mt-1 text-2xl font-semibold">{{ stats.students }}</p>
      </div>
      <div class="rounded-2xl border bg-white p-4">
        <p class="text-xs text-neutral-500">Staff/Admins</p>
        <p class="mt-1 text-2xl font-semibold">{{ stats.staff_admins }}</p>
      </div>
      <div class="rounded-2xl border bg-white p-4">
        <p class="text-xs text-neutral-500">Announcements</p>
        <p class="mt-1 text-2xl font-semibold">{{ stats.announcements }}</p>
      </div>
      <div class="rounded-2xl border bg-white p-4">
        <p class="text-xs text-neutral-500">New users (24h)</p>
        <p class="mt-1 text-2xl font-semibold">{{ stats.new_24h }}</p>
      </div>
    </div>

    <!-- Quick actions -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
      <button class="rounded-2xl border bg-white p-4 text-left hover:shadow"
              @click="goto('admin-students-new')">
        <p class="font-medium">Create user</p>
        <p class="text-sm text-neutral-600">Add student, staff, or admin</p>
      </button>
      <button class="rounded-2xl border bg-white p-4 text-left hover:shadow"
              @click="goto('admin-ann-new')">
        <p class="font-medium">Post announcement</p>
        <p class="text-sm text-neutral-600">Share an update to students</p>
      </button>
      <button class="rounded-2xl border bg-white p-4 text-left hover:shadow"
              @click="goto('admin-students')">
        <p class="font-medium">Manage users</p>
        <p class="text-sm text-neutral-600">Search, edit, deactivate</p>
      </button>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <!-- Recent users -->
      <div class="rounded-2xl border bg-white p-4">
        <div class="flex items-center justify-between mb-3">
          <h2 class="font-semibold">Recent sign-ups</h2>
          <button class="text-sm text-cyan-700 hover:underline" @click="goto('admin-students')">View all</button>
        </div>
        <div v-if="loading" class="text-sm text-neutral-500">Loading…</div>
        <ul v-else class="divide-y">
          <li v-for="u in recentUsers" :key="u.id" class="py-2">
            <p class="text-sm font-medium">{{ u.full_name || u.username }}</p>
            <p class="text-xs text-neutral-600">{{ u.role }} · {{ new Date(u.created_at).toLocaleString() }}</p>
          </li>
          <li v-if="recentUsers.length === 0" class="py-2 text-sm text-neutral-500">No recent users</li>
        </ul>
      </div>

      <!-- Latest announcements -->
      <div class="rounded-2xl border bg-white p-4">
        <div class="flex items-center justify-between mb-3">
          <h2 class="font-semibold">Latest announcements</h2>
          <button class="text-sm text-cyan-700 hover:underline" @click="goto('announcements')">View all</button>
        </div>
        <div v-if="loading" class="text-sm text-neutral-500">Loading…</div>
        <ul v-else class="divide-y">
          <li v-for="a in announcements" :key="a.id" class="py-2">
            <p class="text-sm font-medium">{{ a.title }}</p>
            <p class="text-xs text-neutral-600">{{ new Date(a.created_at).toLocaleString() }}</p>
          </li>
          <li v-if="announcements.length === 0" class="py-2 text-sm text-neutral-500">No announcements yet</li>
        </ul>
      </div>
    </div>

    <!-- Footer debug row -->
    <div class="mt-6 text-xs text-neutral-500">
      Signed in as <span class="font-medium">{{ user?.username }}</span>
    </div>
  </div>
</template>
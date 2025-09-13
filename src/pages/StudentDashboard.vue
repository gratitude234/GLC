<script setup>
import TopBar from '../components/TopBar.vue';
import { ref, computed } from 'vue';
import { useAuth } from '@/lib/auth'; // if @ alias isn't set, use: ../../lib/auth

const { user } = useAuth();

// Simple local state (mock). We'll swap to API later.
const session = ref('2025/2026');
const sessions = ['2025/2026', '2024/2025'];

const studentProfile = ref({
  class_name: 'SS1 A',
});

const announcements = ref([
  { id: 1, title: '2nd Term Resumes — Sept 15', when: 'Today', body: 'All students are to return by 8:00am. Full uniform required.' },
  { id: 2, title: 'Inter-House Sports Tryouts', when: 'Yesterday', body: 'Register with the sports master before Friday.' },
  { id: 3, title: 'PTA Meeting — Sept 20', when: 'Last week', body: 'Parents are encouraged to attend. Venue: School Hall.' },
]);

const results = ref([
  { subject: 'Mathematics', ca1: 10, ca2: 10, exam: 70 },
  { subject: 'English Language', ca1: 9,  ca2: 10, exam: 66 },
  { subject: 'Biology',          ca1: 8,  ca2:  8, exam: 62 },
]);

function total(r) { return r.ca1 + r.ca2 + r.exam; }
function grade(t) {
  if (t >= 75) return 'A';
  if (t >= 65) return 'B';
  if (t >= 50) return 'C';
  if (t >= 45) return 'D';
  if (t >= 40) return 'E';
  return 'F';
}

const avgScore = computed(() => {
  if (!results.value.length) return 0;
  const sum = results.value.reduce((s, r) => s + total(r), 0);
  return Math.round((sum / results.value.length) * 10) / 10;
});

const unreadAnn = computed(() => announcements.value.length);
</script>

<template>
  <div class="min-h-screen bg-neutral-50">
    <!-- Top bar -->
    <TopBar />

    <main class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <!-- Title + Session selector -->
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 class="text-2xl font-semibold">Dashboard</h1>
        <div class="flex items-center gap-2">
          <span class="text-sm text-neutral-600">Session:</span>
          <select v-model="session" class="border rounded-lg px-2 py-1 text-sm">
            <option v-for="s in sessions" :key="s" :value="s">{{ s }}</option>
          </select>
        </div>
      </div>

      <!-- KPI cards -->
      <section class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <div class="bg-white border rounded-2xl p-4">
          <div class="text-sm text-neutral-600">Current Class</div>
          <div class="mt-1 text-xl font-semibold">{{ studentProfile.class_name }}</div>
        </div>
        <div class="bg-white border rounded-2xl p-4">
          <div class="text-sm text-neutral-600">Avg. Score (preview)</div>
          <div class="mt-1 text-xl font-semibold">{{ avgScore }}%</div>
        </div>
        <div class="bg-white border rounded-2xl p-4">
          <div class="text-sm text-neutral-600">Announcements</div>
          <div class="mt-1 text-xl font-semibold">{{ unreadAnn }} unread</div>
        </div>
      </section>

      <!-- Announcements -->
      <section class="bg-white border rounded-2xl overflow-hidden">
        <div class="px-4 py-3 border-b flex items-center justify-between">
          <h2 class="font-semibold">Recent Announcements</h2>
          <a href="#" class="text-sm text-cyan-700 hover:underline">View all</a>
        </div>
        <ul class="divide-y">
          <li v-for="a in announcements" :key="a.id" class="p-4">
            <div class="flex items-center justify-between">
              <h3 class="font-medium">{{ a.title }}</h3>
              <span class="text-xs text-neutral-500">{{ a.when }}</span>
            </div>
            <p class="text-sm text-neutral-700 mt-1">{{ a.body }}</p>
          </li>
        </ul>
      </section>

      <!-- Results preview -->
      <section class="bg-white border rounded-2xl overflow-hidden">
        <div class="px-4 py-3 border-b">
          <h2 class="font-semibold">Results (Preview)</h2>
        </div>
        <div class="p-4 overflow-x-auto">
          <table class="min-w-full text-sm">
            <thead>
              <tr class="text-left text-neutral-600">
                <th class="py-2 pr-4">Subject</th>
                <th class="py-2 pr-4">CA1</th>
                <th class="py-2 pr-4">CA2</th>
                <th class="py-2 pr-4">Exam</th>
                <th class="py-2 pr-4">Total</th>
                <th class="py-2 pr-4">Grade</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              <tr v-for="r in results" :key="r.subject">
                <td class="py-2 pr-4">{{ r.subject }}</td>
                <td class="py-2 pr-4">{{ r.ca1 }}</td>
                <td class="py-2 pr-4">{{ r.ca2 }}</td>
                <td class="py-2 pr-4">{{ r.exam }}</td>
                <td class="py-2 pr-4 font-medium">{{ total(r) }}</td>
                <td class="py-2 pr-4">{{ grade(total(r)) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="px-4 pb-4">
          <router-link to="/results" class="inline-flex items-center text-sm text-cyan-700 hover:underline">
            Open full results
          </router-link>
        </div>
      </section>
    </main>

    <footer class="border-t">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-sm text-neutral-600">
        © {{ new Date().getFullYear() }} Great Landmark College
      </div>
    </footer>
  </div>
</template>


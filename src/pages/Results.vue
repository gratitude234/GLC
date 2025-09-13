<script setup>
import TopBar from '../components/TopBar.vue';
import { ref, computed } from 'vue';
import { useAuth } from '../lib/auth'; // use '@/lib/auth' if your alias is configured

const { user } = useAuth();

const sessions = ['2025/2026', '2024/2025'];
const terms = ['1', '2', '3'];

const session = ref('2025/2026');
const term = ref('1');

// Dummy results for now (replace via API later)
const items = ref([
  { subject: 'Mathematics',        ca1: 10, ca2: 10, exam: 70 },
  { subject: 'English Language',   ca1:  9, ca2: 10, exam: 66 },
  { subject: 'Biology',            ca1:  8, ca2:  8, exam: 62 },
  { subject: 'Chemistry',          ca1:  8, ca2:  9, exam: 65 },
  { subject: 'Physics',            ca1:  7, ca2:  8, exam: 60 },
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

const avg = computed(() => {
  if (!items.value.length) return 0;
  const sum = items.value.reduce((s, it) => s + total(it), 0);
  return Math.round((sum / items.value.length) * 10) / 10;
});

function exportCSV() {
  const headers = ['Subject','CA1','CA2','Exam','Total','Grade'];
  const rows = items.value.map(r => [
    r.subject, r.ca1, r.ca2, r.exam, total(r), grade(total(r))
  ]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `results_${session.value}_term${term.value}.csv`;
  document.body.appendChild(a);
  a.click();
  URL.revokeObjectURL(a.href);
  a.remove();
}

function printPage() {
  window.print();
}
</script>

<template>
  <div class="min-h-screen bg-neutral-50">
    <!-- Top Bar -->
    <TopBar />


    <main class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <!-- Title + Filters + Actions -->
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h1 class="text-2xl font-semibold">Term Results</h1>
        <div class="flex flex-wrap items-center gap-3">
          <div class="flex items-center gap-2">
            <span class="text-sm text-neutral-600">Session:</span>
            <select v-model="session" class="border rounded-lg px-2 py-1 text-sm">
              <option v-for="s in sessions" :key="s" :value="s">{{ s }}</option>
            </select>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-sm text-neutral-600">Term:</span>
            <select v-model="term" class="border rounded-lg px-2 py-1 text-sm">
              <option v-for="t in terms" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>

          <div class="flex items-center gap-2 ml-auto">
            <button @click="exportCSV" class="rounded-lg border px-3 py-1.5 text-sm">Export CSV</button>
            <button @click="printPage" class="rounded-lg bg-cyan-700 text-white px-3 py-1.5 text-sm">Print</button>
          </div>
        </div>
      </div>

      <!-- Results Table -->
      <section class="bg-white border rounded-2xl overflow-hidden">
        <div class="px-4 py-3 border-b">
          <h2 class="font-semibold">Scores</h2>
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
              <tr v-for="r in items" :key="r.subject">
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

        <!-- Summary -->
        <div class="px-4 pb-4 text-sm text-neutral-700 flex items-center justify-between">
          <div>Average score: <span class="font-medium">{{ avg }}%</span></div>
          <div class="text-neutral-500">Grading: A≥75, B≥65, C≥50, D≥45, E≥40, F&lt;40</div>
        </div>
      </section>
    </main>

    <footer class="border-t print:hidden">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-sm text-neutral-600">
        © {{ new Date().getFullYear() }} Great Landmark College
      </div>
    </footer>
  </div>
</template>

<style>
/* Simple print tweak */
@media print {
  header, footer, .print\\:hidden { display: none !important; }
  main { padding: 0 !important; }
}
</style>



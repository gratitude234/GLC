<script setup>
import { ref, computed, watchEffect } from 'vue';
import TopBar from '../../components/TopBar.vue';

// Dummy dataset (replace with API later)
const raw = ref([
  { id: 101, admission_no: 'GLC/24/0001', full_name: 'Adeyemi Sola',   class_name: 'SS1 A', gender: 'F', phone: '0703 000 0001' },
  { id: 102, admission_no: 'GLC/24/0002', full_name: 'Okafor Chinedu', class_name: 'SS1 A', gender: 'M', phone: '0703 000 0002' },
  { id: 103, admission_no: 'GLC/24/0003', full_name: 'Ibrahim Aisha',  class_name: 'SS1 B', gender: 'F', phone: '0703 000 0003' },
  { id: 104, admission_no: 'GLC/24/0004', full_name: 'Bello Musa',     class_name: 'JSS3',  gender: 'M', phone: '0703 000 0004' },
  { id: 105, admission_no: 'GLC/24/0005', full_name: 'Ojo Tolu',       class_name: 'JSS2',  gender: 'M', phone: '0703 000 0005' },
  { id: 106, admission_no: 'GLC/24/0006', full_name: 'Eze Amaka',      class_name: 'SS2',   gender: 'F', phone: '0703 000 0006' },
  { id: 107, admission_no: 'GLC/24/0007', full_name: 'Umar Farouk',    class_name: 'SS1 A', gender: 'M', phone: '0703 000 0007' },
  { id: 108, admission_no: 'GLC/24/0008', full_name: 'Ogunleye Femi',  class_name: 'JSS1',  gender: 'M', phone: '0703 000 0008' },
  { id: 109, admission_no: 'GLC/24/0009', full_name: 'Hassan Zainab',  class_name: 'SS3',   gender: 'F', phone: '0703 000 0009' },
  { id: 110, admission_no: 'GLC/24/0010', full_name: 'Etim Ini',       class_name: 'SS2',   gender: 'F', phone: '0703 000 0010' },
]);

// Filters + search + paging (client-side)
const q = ref('');
const classFilter = ref('all');
const page = ref(1);
const pageSize = ref(8);

const classOptions = computed(() => {
  const set = new Set(raw.value.map(r => r.class_name));
  return ['all', ...Array.from(set)];
});

const filtered = computed(() => {
  const txt = q.value.trim().toLowerCase();
  return raw.value.filter(r => {
    const passClass = classFilter.value === 'all' || r.class_name === classFilter.value;
    const passText = !txt || [r.full_name, r.admission_no, r.class_name, r.phone]
      .some(v => String(v).toLowerCase().includes(txt));
    return passClass && passText;
  });
});

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize.value)));
const items = computed(() => {
  const start = (page.value - 1) * pageSize.value;
  return filtered.value.slice(start, start + pageSize.value);
});

function nextPage() { if (page.value < totalPages.value) page.value++; }
function prevPage() { if (page.value > 1) page.value--; }

// Reset to page 1 when filters/search change
watchEffect(() => { page.value = 1; });
</script>

<template>
  <div class="min-h-screen bg-neutral-50">
    <TopBar />

    <main class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h1 class="text-2xl font-semibold">Students</h1>
        <div class="flex flex-wrap items-center gap-3">
          <input v-model="q" type="text" placeholder="Search name, admission no., phone"
                 class="border rounded-lg px-3 py-2 text-sm w-64" />
          <select v-model="classFilter" class="border rounded-lg px-2 py-2 text-sm">
            <option v-for="opt in classOptions" :key="opt" :value="opt">
              {{ opt === 'all' ? 'All classes' : opt }}
            </option>
          </select>
        </div>
      </div>

      <section class="bg-white border rounded-2xl overflow-hidden">
        <div class="px-4 py-3 border-b flex items-center justify-between">
          <h2 class="font-semibold">Records</h2>
          <div class="text-sm text-neutral-600">
            Showing {{ items.length }} of {{ filtered.length }}
          </div>
        </div>

        <div class="p-4 overflow-x-auto">
          <table class="min-w-full text-sm">
            <thead>
              <tr class="text-left text-neutral-600">
                <th class="py-2 pr-4">Admission No</th>
                <th class="py-2 pr-4">Full Name</th>
                <th class="py-2 pr-4">Class</th>
                <th class="py-2 pr-4">Gender</th>
                <th class="py-2 pr-4">Phone</th>
                <th class="py-2 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              <tr v-for="s in items" :key="s.id">
                <td class="py-2 pr-4 font-medium">{{ s.admission_no }}</td>
                <td class="py-2 pr-4">{{ s.full_name }}</td>
                <td class="py-2 pr-4">{{ s.class_name }}</td>
                <td class="py-2 pr-4">{{ s.gender }}</td>
                <td class="py-2 pr-4">{{ s.phone }}</td>
                <td class="py-2 pr-4">
                  <button class="rounded-lg border px-2 py-1 text-xs">View</button>
                </td>
              </tr>
              <tr v-if="!items.length">
                <td class="py-6 text-center text-neutral-500" colspan="6">No students found.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="px-4 py-3 border-t flex items-center justify-between">
          <div class="text-sm text-neutral-600">
            Page {{ page }} / {{ totalPages }}
          </div>
          <div class="flex items-center gap-2">
            <button class="rounded-lg border px-3 py-1.5 text-sm" @click="prevPage" :disabled="page===1">Prev</button>
            <button class="rounded-lg border px-3 py-1.5 text-sm" @click="nextPage" :disabled="page===totalPages">Next</button>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>


<script setup>
import { ref, computed, watch } from 'vue';
import TopBar from '../../components/TopBar.vue';

/** --- Options (dummy) --- */
const sessions = ['2025/2026', '2024/2025'];
const terms = ['1','2','3'];
const classes = [
  { id: 1, name: 'JSS1' },
  { id: 2, name: 'SS1 A' },
  { id: 3, name: 'SS2' },
];
const subjects = [
  { id: 11, code: 'ENG', name: 'English Language' },
  { id: 12, code: 'MTH', name: 'Mathematics' },
  { id: 13, code: 'BIO', name: 'Biology' },
];

/** --- Dummy students per class --- */
const classStudents = {
  1: [
    { id: 201, admission_no: 'GLC/24/0101', full_name: 'Adeyemi Sola' },
    { id: 202, admission_no: 'GLC/24/0102', full_name: 'Okafor Chinedu' },
  ],
  2: [
    { id: 203, admission_no: 'GLC/24/0201', full_name: 'Ibrahim Aisha' },
    { id: 204, admission_no: 'GLC/24/0202', full_name: 'Bello Musa' },
    { id: 205, admission_no: 'GLC/24/0203', full_name: 'Umar Farouk' },
  ],
  3: [
    { id: 206, admission_no: 'GLC/24/0301', full_name: 'Hassan Zainab' },
  ],
};

/** --- Selections --- */
const session = ref('2025/2026');
const term = ref('1');
const classId = ref('');
const subjectId = ref('');
const loading = ref(false);
const errorMsg = ref('');
const successMsg = ref('');

/** --- Rows for entry --- */
const rows = ref([]);

/** Helpers */
function grade(t) {
  if (t >= 75) return 'A';
  if (t >= 65) return 'B';
  if (t >= 50) return 'C';
  if (t >= 45) return 'D';
  if (t >= 40) return 'E';
  return 'F';
}
function clamp(n, min, max) {
  if (n === '' || n === null || n === undefined) return '';
  const v = Number(n);
  if (Number.isNaN(v)) return '';
  return Math.min(max, Math.max(min, v));
}
function total(r) {
  const ca1  = Number(r.ca1 || 0);
  const ca2  = Number(r.ca2 || 0);
  const exam = Number(r.exam || 0);
  return Math.round((ca1 + ca2 + exam) * 100) / 100;
}

/** Load rows when class changes */
watch([classId, subjectId], () => {
  successMsg.value = '';
  errorMsg.value = '';
  rows.value = [];
  const list = classStudents[classId.value] || [];
  rows.value = list.map(s => ({
    student_id: s.id,
    admission_no: s.admission_no,
    full_name: s.full_name,
    ca1: '',
    ca2: '',
    exam: '',
  }));
});

/** Add manual row (optional) */
function addRow() {
  rows.value.push({
    student_id: null,
    admission_no: '',
    full_name: '',
    ca1: '',
    ca2: '',
    exam: '',
  });
}
function removeRow(idx) {
  rows.value.splice(idx, 1);
}

/** Validation */
const canSave = computed(() => {
  if (!session.value || !term.value || !classId.value || !subjectId.value) return false;
  if (!rows.value.length) return false;
  // Ensure numbers are within ranges: CA1/CA2 up to 10 each; Exam up to 70
  return rows.value.every(r => {
    const c1 = r.ca1 === '' ? 0 : Number(r.ca1);
    const c2 = r.ca2 === '' ? 0 : Number(r.ca2);
    const ex = r.exam === '' ? 0 : Number(r.exam);
    return !Number.isNaN(c1) && !Number.isNaN(c2) && !Number.isNaN(ex)
      && c1 >= 0 && c1 <= 10 && c2 >= 0 && c2 <= 10 && ex >= 0 && ex <= 70;
  });
});

/** Mock Save */
async function onSave() {
  errorMsg.value = '';
  successMsg.value = '';
  if (!canSave.value) {
    errorMsg.value = 'Please select Session, Term, Class, Subject and enter valid scores.';
    return;
  }
  loading.value = true;
  try {
    // Simulate API payload
    const payload = {
      session,
      term,
      class_id: classId.value,
      subject_id: subjectId.value,
      items: rows.value.map(r => ({
        student_id: r.student_id,
        admission_no: r.admission_no,
        ca1: Number(r.ca1 || 0),
        ca2: Number(r.ca2 || 0),
        exam: Number(r.exam || 0),
        total: total(r),
        grade: grade(total(r)),
      })),
    };
    // eslint-disable-next-line no-unused-vars
    await new Promise(r => setTimeout(r, 800));
    successMsg.value = `Saved ${payload.items.length} record(s) (mock).`;
  } catch (e) {
    errorMsg.value = 'Something went wrong. Try again.';
  } finally {
    loading.value = false;
  }
}

/** Quick fill (for testing) */
function autofill() {
  rows.value = rows.value.map(r => ({
    ...r,
    ca1: clamp(8, 0, 10),
    ca2: clamp(9, 0, 10),
    exam: clamp(60, 0, 70),
  }));
}
</script>

<template>
  <div class="min-h-screen bg-neutral-50">
    <TopBar />

    <main class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-semibold">Enter Results</h1>
        <router-link to="/admin/dashboard" class="text-sm text-cyan-700 hover:underline">← Admin Home</router-link>
      </div>

      <section class="bg-white border rounded-2xl p-5 space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-neutral-700">Session</label>
            <select v-model="session" class="mt-1 w-full rounded-lg border px-3 py-2 text-sm">
              <option v-for="s in sessions" :key="s" :value="s">{{ s }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-neutral-700">Term</label>
            <select v-model="term" class="mt-1 w-full rounded-lg border px-3 py-2 text-sm">
              <option v-for="t in terms" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-neutral-700">Class</label>
            <select v-model="classId" class="mt-1 w-full rounded-lg border px-3 py-2 text-sm">
              <option value="">Choose class…</option>
              <option v-for="c in classes" :key="c.id" :value="c.id">{{ c.name }}</option>
            </select>
          </div>
          <div>
            <label class="block text-sm font-medium text-neutral-700">Subject</label>
            <select v-model="subjectId" class="mt-1 w-full rounded-lg border px-3 py-2 text-sm">
              <option value="">Choose subject…</option>
              <option v-for="s in subjects" :key="s.id" :value="s.id">{{ s.name }}</option>
            </select>
          </div>
        </div>

        <div v-if="errorMsg" class="rounded-lg border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">
          {{ errorMsg }}
        </div>
        <div v-if="successMsg" class="rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 px-3 py-2 text-sm">
          {{ successMsg }}
        </div>

        <div class="flex items-center gap-2">
          <button type="button" @click="addRow" class="rounded-lg border px-3 py-1.5 text-sm">+ Add Row</button>
          <button type="button" @click="autofill" class="rounded-lg border px-3 py-1.5 text-sm">Autofill (test)</button>
          <div class="text-xs text-neutral-500 ml-auto">Scale: CA1 (10) + CA2 (10) + Exam (70) = 100</div>
        </div>

        <div class="overflow-x-auto">
          <table class="min-w-full text-sm">
            <thead>
              <tr class="text-left text-neutral-600">
                <th class="py-2 pr-4">Admission No.</th>
                <th class="py-2 pr-4">Full Name</th>
                <th class="py-2 pr-4">CA1 /10</th>
                <th class="py-2 pr-4">CA2 /10</th>
                <th class="py-2 pr-4">Exam /70</th>
                <th class="py-2 pr-4">Total</th>
                <th class="py-2 pr-4">Grade</th>
                <th class="py-2 pr-4">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y">
              <tr v-for="(r, idx) in rows" :key="idx">
                <td class="py-2 pr-4">
                  <input v-model="r.admission_no" class="border rounded-lg px-2 py-1 w-40" placeholder="GLC/24/0001" />
                </td>
                <td class="py-2 pr-4">
                  <input v-model="r.full_name" class="border rounded-lg px-2 py-1 w-56" placeholder="Surname Firstname" />
                </td>
                <td class="py-2 pr-4">
                  <input type="number" min="0" max="10" step="1"
                         v-model.number="r.ca1"
                         @change="r.ca1 = clamp(r.ca1,0,10)"
                         class="border rounded-lg px-2 py-1 w-20 text-right" />
                </td>
                <td class="py-2 pr-4">
                  <input type="number" min="0" max="10" step="1"
                         v-model.number="r.ca2"
                         @change="r.ca2 = clamp(r.ca2,0,10)"
                         class="border rounded-lg px-2 py-1 w-20 text-right" />
                </td>
                <td class="py-2 pr-4">
                  <input type="number" min="0" max="70" step="1"
                         v-model.number="r.exam"
                         @change="r.exam = clamp(r.exam,0,70)"
                         class="border rounded-lg px-2 py-1 w-20 text-right" />
                </td>
                <td class="py-2 pr-4 font-medium">{{ total(r) }}</td>
                <td class="py-2 pr-4">{{ grade(total(r)) }}</td>
                <td class="py-2 pr-4">
                  <button class="rounded-lg border px-2 py-1 text-xs" @click="removeRow(idx)">Remove</button>
                </td>
              </tr>
              <tr v-if="!rows.length">
                <td colspan="8" class="py-6 text-center text-neutral-500">Choose Class & Subject to load students, or use “Add Row”.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="pt-2 flex items-center gap-2">
          <button :disabled="loading || !canSave"
                  @click="onSave"
                  class="rounded-lg bg-cyan-700 text-white px-4 py-2 text-sm font-medium disabled:opacity-60">
            <span v-if="!loading">Save (mock)</span>
            <span v-else>Saving…</span>
          </button>
          <div class="text-xs text-neutral-500">Grading: A≥75, B≥65, C≥50, D≥45, E≥40, F&lt;40</div>
        </div>
      </section>
    </main>
  </div>
</template>


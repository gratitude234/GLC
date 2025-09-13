<!-- src/pages/admin/StudentNew.vue -->
<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import TopBar from '../../components/TopBar.vue';
import { listClassesApi, createStudentApi, createUserApi } from '@/lib/api';

const router = useRouter();

/* ---------- Classes (dropdown) ---------- */
const classes = ref([]);
const loadingClasses = ref(true);

/* ---------- Form fields ---------- */
const admission_no   = ref('');
const full_name      = ref('');
const class_id       = ref('');
const gender         = ref('');
const phone          = ref('');
const dob            = ref('');
const guardian_name  = ref('');
const guardian_phone = ref('');
const address        = ref('');

/* ---------- Optional: create portal login ---------- */
const createAccount   = ref(true);
const username        = ref('');
const password        = ref('');
const showPwd         = ref(false);
const usernameTouched = ref(false); // track manual edits

/* ---------- UI state ---------- */
const loading    = ref(false);
const errorMsg   = ref('');
const successMsg = ref('');
const credsInfo  = ref(''); // show generated creds after success

/* ---------- Helpers ---------- */
const required = (v) => String(v ?? '').trim().length > 0;
const usernameOk = computed(() => /^[a-zA-Z0-9._-]{3,}$/.test(username.value));
const passwordOk = computed(() => password.value.length >= 6);

const canSubmit = computed(() => {
  const baseOK =
    required(admission_no.value) &&
    required(full_name.value) &&
    required(class_id.value) &&
    required(gender.value);

  if (!createAccount.value) return baseOK;
  return baseOK && usernameOk.value && passwordOk.value;
});

/* Keep username in sync with admission number until user edits it */
watch(admission_no, (v) => {
  if (!usernameTouched.value) username.value = String(v || '').trim();
});
watch(username, (_, __, onCleanup) => {
  usernameTouched.value = true;
  // allow re-auto for next time if they clear it again
  onCleanup(() => {});
});

/* Load classes */
onMounted(async () => {
  try {
    const res = await listClassesApi(); // { items: [{id,name}, ...] }
    classes.value = res.items || [];
  } catch {
    // fallback if API not ready
    classes.value = [
      { id: 1, name: 'JSS1' },
      { id: 2, name: 'JSS2' },
      { id: 3, name: 'JSS3' },
      { id: 4, name: 'SS1 A' },
      { id: 5, name: 'SS2' },
      { id: 6, name: 'SS3' },
    ];
  } finally {
    loadingClasses.value = false;
  }
});

/* Simple password generator */
function generatePassword(len = 10) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789@#$!';
  let out = '';
  for (let i = 0; i < len; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  password.value = out;
}

/* Submit */
async function onSubmit() {
  errorMsg.value = '';
  successMsg.value = '';
  credsInfo.value = '';

  if (!canSubmit.value) {
    errorMsg.value = createAccount.value
      ? 'Fill all required fields. For account: username ≥3 (letters, numbers, . _ -) and password ≥6.'
      : 'Fill all required fields (Admission No, Full Name, Class, Gender).';
    return;
  }

  loading.value = true;
  try {
    // 1) Create the student profile
    const student = await createStudentApi({
      admission_no : admission_no.value.trim(),
      full_name    : full_name.value.trim(),
      class_id     : Number(class_id.value),
      gender       : gender.value, // 'M' | 'F'
      phone        : phone.value || null,
      dob          : dob.value || null, // YYYY-MM-DD
      guardian_name: guardian_name.value || null,
      guardian_phone: guardian_phone.value || null,
      address      : address.value || null,
    });

    // 2) Optionally create a portal account (username defaults to admission_no)
    if (createAccount.value) {
      try {
        await createUserApi({
          username : username.value.trim() || admission_no.value.trim(),
          full_name: full_name.value.trim(),
          role     : 'student',
          password : password.value,
        });
        successMsg.value = 'Student profile and portal account created.';
        credsInfo.value = `Username: ${username.value.trim() || admission_no.value.trim()} • Password: ${password.value}`;
      } catch (e) {
        // partial success
        successMsg.value = 'Student profile created.';
        const msg = e?.data?.error || e?.message || 'Account creation failed';
        errorMsg.value = `Note: Portal account not created — ${msg}`;
      }
    } else {
      successMsg.value = 'Student profile created.';
    }

    // Clear form (keep classes)
    admission_no.value = '';
    full_name.value = '';
    class_id.value = '';
    gender.value = '';
    phone.value = '';
    dob.value = '';
    guardian_name.value = '';
    guardian_phone.value = '';
    address.value = '';
    if (createAccount.value) {
      username.value = '';
      password.value = '';
      usernameTouched.value = false;
    }
  } catch (e) {
    if (e?.status === 401 || e?.status === 403) {
      errorMsg.value = 'Your session expired. Redirecting to login…';
      setTimeout(() => router.replace({ name: 'login', query: { redirect: '/admin/students/new' } }), 900);
      return;
    }
    errorMsg.value = e?.data?.error || e?.message || 'Something went wrong. Try again.';
  } finally {
    loading.value = false;
  }
}

function goList() {
  router.push({ name: 'admin-students' });
}
</script>

<template>
  <div class="min-h-screen bg-neutral-50">
    <TopBar />

    <main class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-semibold">New Student</h1>
        <button class="text-sm text-cyan-700 hover:underline" @click="goList">← Back to list</button>
      </div>

      <section class="bg-white border rounded-2xl p-5 space-y-4">
        <div v-if="errorMsg" class="rounded-lg border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">
          {{ errorMsg }}
        </div>
        <div v-if="successMsg" class="rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 px-3 py-2 text-sm">
          {{ successMsg }}
        </div>
        <div v-if="credsInfo" class="rounded-lg border border-amber-200 bg-amber-50 text-amber-800 px-3 py-2 text-xs">
          {{ credsInfo }}
        </div>

        <!-- Row 1 -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-neutral-700">
              Admission No. <span class="text-red-600">*</span>
            </label>
            <input v-model="admission_no" type="text" placeholder="GLC/24/0001"
                   class="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
          </div>

          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-neutral-700">
              Full Name <span class="text-red-600">*</span>
            </label>
            <input v-model="full_name" type="text" placeholder="Surname Firstname Middlename"
                   class="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
          </div>
        </div>

        <!-- Row 2 -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-neutral-700">
              Class <span class="text-red-600">*</span>
            </label>
            <select v-model="class_id" class="mt-1 w-full rounded-lg border px-3 py-2 text-sm">
              <option value="" disabled>
                {{ loadingClasses ? 'Loading…' : 'Choose class…' }}
              </option>
              <option v-for="c in classes" :key="c.id" :value="String(c.id)">{{ c.name }}</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-neutral-700">
              Gender <span class="text-red-600">*</span>
            </label>
            <select v-model="gender" class="mt-1 w-full rounded-lg border px-3 py-2 text-sm">
              <option value="">Select…</option>
              <option value="M">Male</option>
              <option value="F">Female</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-neutral-700">Phone</label>
            <input v-model="phone" type="tel" placeholder="0703…"
                   class="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
          </div>

          <div>
            <label class="block text-sm font-medium text-neutral-700">Date of Birth</label>
            <input v-model="dob" type="date" class="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
          </div>
        </div>

        <!-- Row 3 -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-neutral-700">Guardian Name</label>
            <input v-model="guardian_name" type="text" class="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
          </div>
          <div>
            <label class="block text-sm font-medium text-neutral-700">Guardian Phone</label>
            <input v-model="guardian_phone" type="tel" class="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
          </div>
        </div>

        <!-- Row 4 -->
        <div>
          <label class="block text-sm font-medium text-neutral-700">Address</label>
          <textarea v-model="address" rows="3"
                    class="mt-1 w-full rounded-lg border px-3 py-2 text-sm"></textarea>
        </div>

        <!-- Portal account toggle + fields -->
        <div class="pt-2 border-t mt-2">
          <label class="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" v-model="createAccount" class="rounded border" />
            Also create a portal login for this student
          </label>

          <div v-if="createAccount" class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="md:col-span-1">
              <label class="block text-sm font-medium text-neutral-700">
                Username <span class="text-red-600">*</span>
              </label>
              <input v-model="username" type="text" placeholder="Defaults to admission no."
                     class="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
              <p class="text-xs text-neutral-500 mt-1">Letters, numbers, dot, underscore, hyphen</p>
              <p v-if="username && !usernameOk" class="text-xs text-red-600 mt-1">
                Username must be at least 3 characters and valid.
              </p>
            </div>

            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-neutral-700">
                Password <span class="text-red-600">*</span>
              </label>
              <div class="mt-1 flex gap-2">
                <input :type="showPwd ? 'text' : 'password'" v-model="password"
                       class="flex-1 rounded-lg border px-3 py-2 text-sm" placeholder="At least 6 characters" />
                <button type="button" class="rounded-lg border px-3 py-2 text-sm"
                        @click="showPwd = !showPwd">{{ showPwd ? 'Hide' : 'Show' }}</button>
                <button type="button" class="rounded-lg border px-3 py-2 text-sm"
                        @click="generatePassword()">Generate</button>
              </div>
              <p v-if="password && !passwordOk" class="text-xs text-red-600 mt-1">Password must be ≥ 6 characters.</p>
            </div>
          </div>
        </div>

        <div class="pt-4 flex gap-2">
          <button :disabled="loading || !canSubmit" @click="onSubmit"
                  class="rounded-lg bg-cyan-700 text-white px-4 py-2 text-sm font-medium disabled:opacity-60">
            <span v-if="!loading">Create Student</span>
            <span v-else>Saving…</span>
          </button>

          <button type="button" class="rounded-lg border px-4 py-2 text-sm" @click="goList">
            Back to list
          </button>
        </div>
      </section>
    </main>
  </div>
</template>
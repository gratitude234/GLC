<!-- src/pages/Signup.vue (Admin setup only) -->
<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { signupApi } from '@/lib/api';
import { useAuth } from '@/lib/auth';

const router = useRouter();
const { setSession } = useAuth();

const full_name = ref('');
const username  = ref('');
const password  = ref('');
const confirm   = ref('');
const showPwd   = ref(false);
const loading   = ref(false);
const errorMsg  = ref('');

const canSubmit = computed(() =>
  username.value.trim().length >= 3 &&
  password.value.length >= 6 &&
  password.value === confirm.value
);

async function onSubmit() {
  errorMsg.value = '';
  if (!canSubmit.value) {
    errorMsg.value = 'Fill all fields correctly (password ≥ 6; both passwords match).';
    return;
  }
  try {
    loading.value = true;
    const { token, user } = await signupApi({
      full_name: full_name.value.trim(),
      username : username.value.trim(),
      password : password.value
    });
    setSession(token, user);
    router.replace({ name: 'admin-dashboard' });
  } catch (err) {
    const msg = err?.message || 'Signup failed. Try again.';
    errorMsg.value = msg;
    // If admin already exists, guide user to login
    if (msg.toLowerCase().includes('already set up')) {
      setTimeout(() => router.replace({ name: 'login' }), 1200);
    }
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-6">
        <div class="mx-auto h-12 w-12 rounded-lg bg-cyan-700"></div>
        <h1 class="mt-3 text-2xl font-semibold">Admin setup</h1>
        <p class="text-sm text-neutral-600">Create the first portal admin account</p>
      </div>

      <form @submit.prevent="onSubmit" class="bg-white border rounded-2xl p-5 shadow-sm space-y-4">
        <div v-if="errorMsg" class="rounded-lg border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">
          {{ errorMsg }}
        </div>

        <div>
          <label class="block text-sm font-medium">Full name (optional)</label>
          <input v-model="full_name" type="text" class="mt-1 w-full rounded-lg border px-3 py-2"
                 placeholder="e.g. Portal Administrator" />
        </div>

        <div>
          <label class="block text-sm font-medium">Username</label>
          <input v-model="username" type="text" autocomplete="username"
                 class="mt-1 w-full rounded-lg border px-3 py-2" placeholder="e.g. admin" />
        </div>

        <div>
          <label class="block text-sm font-medium">Password</label>
          <div class="mt-1 relative">
            <input :type="showPwd ? 'text' : 'password'" v-model="password"
                   class="w-full rounded-lg border px-3 py-2 pr-12" placeholder="At least 6 characters" />
            <button type="button" class="absolute inset-y-0 right-2 my-auto text-sm text-neutral-600"
                    @click="showPwd = !showPwd">{{ showPwd ? 'Hide' : 'Show' }}</button>
          </div>
        </div>

        <div>
          <label class="block text-sm font-medium">Confirm password</label>
          <input :type="showPwd ? 'text' : 'password'" v-model="confirm"
                 class="mt-1 w-full rounded-lg border px-3 py-2" placeholder="Re-enter password" />
          <p v-if="confirm && password !== confirm" class="mt-1 text-xs text-red-600">Passwords don’t match</p>
        </div>

        <button :disabled="loading || !canSubmit"
                class="w-full rounded-lg bg-cyan-700 text-white py-2.5 font-medium disabled:opacity-60">
          <span v-if="!loading">Create admin</span>
          <span v-else>Creating…</span>
        </button>

        <p class="text-xs text-neutral-600 text-center">
          Admin already set up?
          <router-link to="/login" class="text-cyan-700 hover:underline">Sign in</router-link>
        </p>
      </form>

      <p class="mt-6 text-center text-xs text-neutral-500">
        © {{ new Date().getFullYear() }} Great Landmark College
      </p>
    </div>
  </div>
</template>
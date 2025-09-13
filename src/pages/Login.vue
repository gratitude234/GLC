<!-- src/pages/Login.vue -->
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { loginApi } from '@/lib/api';
import { useAuth } from '@/lib/auth';

const router = useRouter();
const { setSession } = useAuth();

const username = ref('');
const password = ref('');
const showPwd  = ref(false);
const remember = ref(true);
const loading  = ref(false);
const errorMsg = ref('');

async function onSubmit() {
  errorMsg.value = '';
  if (!username.value || !password.value) {
    errorMsg.value = 'Enter your username and password.';
    return;
  }
  try {
    loading.value = true;
    const { token, user } = await loginApi({ username: username.value.trim(), password: password.value });
    setSession(token, user);

    if (!remember.value) {
      // Clear stored data if not remembering (keeps session in-memory)
      sessionStorage.setItem('sp_ephemeral', '1');
      localStorage.removeItem('sp_token');
      localStorage.removeItem('sp_user');
    }

    // Route by role
    if (user.role === 'admin') {
      router.replace({ name: 'admin-dashboard' });
    } else {
      router.replace({ name: 'dashboard' });
    }
  } catch (err) {
    errorMsg.value = err?.message || 'Login failed. Try again.';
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
        <h1 class="mt-3 text-2xl font-semibold">GLC School Portal</h1>
        <p class="text-sm text-neutral-600">Sign in to continue</p>
      </div>

      <form @submit.prevent="onSubmit" class="bg-white border rounded-2xl p-5 shadow-sm">
        <div v-if="errorMsg" class="mb-3 rounded-lg border border-red-200 bg-red-50 text-red-700 px-3 py-2 text-sm">
          {{ errorMsg }}
        </div>

        <label class="block text-sm font-medium text-neutral-700">Username</label>
        <input
          v-model="username"
          type="text"
          autocomplete="username"
          class="mt-1 w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-cyan-700"
          placeholder="e.g. admin or student"
        />

        <div class="mt-4">
          <label class="block text-sm font-medium text-neutral-700">Password</label>
          <div class="mt-1 relative">
            <input
              :type="showPwd ? 'text' : 'password'"
              v-model="password"
              autocomplete="current-password"
              class="w-full rounded-lg border px-3 py-2 pr-10 outline-none focus:ring-2 focus:ring-cyan-700"
              placeholder="••••••••"
            />
            <button type="button"
              class="absolute inset-y-0 right-2 my-auto text-sm text-neutral-600 hover:text-neutral-900"
              @click="showPwd = !showPwd">
              {{ showPwd ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>

        <div class="mt-4 flex items-center justify-between">
          <label class="inline-flex items-center gap-2 text-sm text-neutral-700">
            <input type="checkbox" v-model="remember" class="rounded" />
            Remember me
          </label>
          <a class="text-sm text-cyan-700 hover:underline" href="#">Forgot password?</a>
        </div>

        <button
          :disabled="loading"
          class="mt-5 w-full rounded-lg bg-cyan-700 text-white py-2.5 font-medium disabled:opacity-60">
          <span v-if="!loading">Sign in</span>
          <span v-else>Signing in…</span>
        </button>

        <p class="mt-3 text-xs text-neutral-500">
          Tip (mock mode): try <strong>admin / admin123</strong> or <strong>student / student123</strong>.
        </p>
      </form>

      <p class="mt-6 text-center text-xs text-neutral-500">
        © {{ new Date().getFullYear() }} Great Landmark College
      </p>
    </div>
  </div>
</template>

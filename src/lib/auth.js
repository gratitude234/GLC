import { ref, computed } from 'vue';

const token = ref(localStorage.getItem('sp_token') || null);
const user  = ref(JSON.parse(localStorage.getItem('sp_user') || 'null'));

export function useAuth() {
  const isLoggedIn = computed(() => !!token.value && !!user.value);

  function setSession(nextToken, nextUser) {
    token.value = nextToken;
    user.value  = nextUser;
    localStorage.setItem('sp_token', nextToken);
    localStorage.setItem('sp_user', JSON.stringify(nextUser));
  }

  function clearSession() {
    token.value = null;
    user.value = null;
    localStorage.removeItem('sp_token');
    localStorage.removeItem('sp_user');
  }

  return { token, user, isLoggedIn, setSession, clearSession };
}

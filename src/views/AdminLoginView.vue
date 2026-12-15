
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { LockKeyhole, Mail, Eye, EyeOff } from 'lucide-vue-next'

const router = useRouter()

const email = ref('coeur-accord2018@orange.fr')
const password = ref('')
const showPassword = ref(false)
const loading = ref(false)
const errorMessage = ref('')

async function handleLogin() {
  errorMessage.value = ''

  if (!email.value || !password.value) {
    errorMessage.value = 'Merci de renseigner votre adresse email et votre mot de passe.'
    return
  }

  loading.value = true

  try {
    const response = await fetch('/api/admin/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.value,
        password: password.value,
      }),
    })

    const data = await response.json()

    if (!response.ok || !data.success) {
      errorMessage.value = data.message || 'Identifiants incorrects.'
      return
    }

    password.value = ''
    await router.replace('/admin')
  } catch {
    errorMessage.value = 'Impossible de contacter le serveur. Réessayez.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="min-h-screen flex items-center justify-center bg-[#F8F7F4] px-5 py-12">
    <div class="w-full max-w-md">
      <div class="text-center mb-9">
        <div class="w-16 h-16 rounded-full bg-[#EAF0E9] flex items-center justify-center mx-auto mb-5">
          <LockKeyhole :size="27" class="text-[#315B43]" />
        </div>

        <h1 class="text-2xl font-semibold text-[#315B43]">
          Espace administration
        </h1>

        <p class="text-gray-500 mt-2 text-sm">
          Bienvenue dans votre espace personnel.
        </p>
      </div>

      <form
        @submit.prevent="handleLogin"
        class="bg-white rounded-2xl shadow-sm border border-[#EAE9E4] p-7 sm:p-9"
      >
        <div class="mb-5">
          <label for="email" class="block text-sm font-medium text-gray-700 mb-2">
            Adresse email
          </label>

          <div class="relative">
            <Mail :size="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              id="email"
              v-model="email"
              type="email"
              autocomplete="username"
              required
              class="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-3 outline-none focus:border-[#315B43] focus:ring-2 focus:ring-[#315B43]/10"
              placeholder="Votre adresse email"
            />
          </div>
        </div>

        <div class="mb-6">
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">
            Mot de passe
          </label>

          <div class="relative">
            <LockKeyhole :size="18" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              required
              class="w-full rounded-lg border border-gray-200 py-3 pl-10 pr-11 outline-none focus:border-[#315B43] focus:ring-2 focus:ring-[#315B43]/10"
              placeholder="Votre mot de passe"
            />

            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#315B43]"
              :aria-label="showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'"
            >
              <EyeOff v-if="showPassword" :size="18" />
              <Eye v-else :size="18" />
            </button>
          </div>
        </div>

        <p
          v-if="errorMessage"
          role="alert"
          class="text-sm text-red-600 bg-red-50 rounded-lg p-3 mb-5"
        >
          {{ errorMessage }}
        </p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-lg bg-[#315B43] hover:bg-[#264936] disabled:opacity-60 text-white font-medium py-3 transition-colors"
        >
          {{ loading ? 'Connexion en cours...' : 'Se connecter' }}
        </button>
      </form>

      <p class="text-center text-xs text-gray-400 mt-7">
        Rachel Le Guen · Espace professionnel
      </p>
    </div>
  </main>
</template>

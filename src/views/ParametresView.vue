
<script setup lang="ts">
import { Settings, Clock } from 'lucide-vue-next'
</script>

<template>
  <main class="min-h-screen bg-stone-50 p-6 md:p-8">
    <div class="mx-auto max-w-4xl">

      <header class="mb-8">
        <p class="text-sm font-medium uppercase tracking-widest text-green-700">
          Administration
        </p>

        <h1 class="mt-2 text-3xl font-semibold text-stone-800">
          Paramètres
        </h1>

        <p class="mt-2 text-stone-500">
          Gérez les informations et les préférences de votre espace.
        </p>
      </header>

      <section class="rounded-2xl border border-stone-200 bg-white px-6 py-16 text-center shadow-sm">
        <div class="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF0E9]">
          <Settings class="h-8 w-8 text-[#416A50]" />
        </div>

        <h2 class="font-serif text-2xl text-[#315B43]">
          Votre espace de configuration arrive bientôt
        </h2>

        <p class="mx-auto mt-3 max-w-lg text-sm leading-7 text-stone-500">
          Cette rubrique vous permettra prochainement de gérer votre compte,
          modifier votre mot de passe et mettre à jour les informations
          de votre site internet.
        </p>

        <div class="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F8F7F4] px-4 py-2 text-sm text-stone-500">
          <Clock class="h-4 w-4" />
          Fonctionnalité en préparation
        </div>
      </section>

    </div>
  </main>
</template>

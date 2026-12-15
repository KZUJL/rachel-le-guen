
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getPages, type Page } from '../services/pagesService'
import { Files, FilePenLine, CalendarDays } from 'lucide-vue-next'

const pages = ref<Page[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    pages.value = await getPages()
  } catch (error) {
    console.error('Erreur de chargement des pages :', error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="space-y-8">
    <header>
      <p class="mb-2 text-sm font-medium uppercase tracking-widest text-[#62836B]">
        Bienvenue dans votre espace
      </p>
      <h1 class="font-serif text-3xl text-[#315B43] sm:text-4xl">
        Tableau de bord
      </h1>
      <p class="mt-2 text-sm text-stone-500">
        Gérez simplement le contenu de votre site internet.
      </p>
    </header>

    <section class="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      <article
        v-for="stat in [
          { label: 'Pages du site', value: loading ? '…' : pages.length, icon: Files },
          { label: 'Brouillons', value: loading ? '…' : pages.filter(p => p.draft_version_id !== null).length, icon: FilePenLine },
          { label: 'Événements', value: 'Bientôt', icon: CalendarDays }
        ]"
        :key="stat.label"
        class="rounded-2xl border border-[#E8E5DE] bg-white p-6"
      >
        <div class="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0E9]">
          <component :is="stat.icon" class="h-5 w-5 text-[#416A50]" />
        </div>
        <p class="text-sm text-stone-500">{{ stat.label }}</p>
        <p class="mt-1 text-3xl font-semibold text-[#315B43]">
          {{ stat.value }}
        </p>
      </article>
    </section>

    <section class="rounded-2xl border border-[#E8E5DE] bg-white p-6 sm:p-8">
      <h2 class="font-serif text-xl text-[#315B43]">
        Bienvenue Rachel
      </h2>
      <p class="mt-3 max-w-2xl text-sm leading-7 text-stone-600">
        Depuis cet espace, vous pourrez bientôt modifier les textes de votre site,
        gérer vos formations et vos événements, puis publier vos changements
        en toute autonomie.
      </p>
    </section>
  </div>
</template>

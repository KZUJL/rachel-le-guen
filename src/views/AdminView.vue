<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { getPages, type Page } from '../services/pagesService'
import { ArrowRight, CheckCircle2, Clock, LoaderCircle } from 'lucide-vue-next'

const pages = ref<Page[]>([])
const loading = ref(true)
const error = ref<string | null>(null)

// Ordre d'affichage souhaité dans l'administration
const pageOrder = [
    'accueil',
    'therapie',
    'therapie-groupe',
    'groupe',
    'supervision',
    'formation',
    'a-propos',
    'ressources',
    'contact',
    'mentions-legales',
    'confidentialite',
]

onMounted(async () => {
    try {
        const fetchedPages = await getPages()

        pages.value = [...fetchedPages].sort((a, b) => {
            const indexA = pageOrder.indexOf(a.slug)
            const indexB = pageOrder.indexOf(b.slug)

            // Les pages inconnues restent à la fin
            const orderA = indexA === -1 ? Infinity : indexA
            const orderB = indexB === -1 ? Infinity : indexB

            return orderA - orderB
        })
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : 'Une erreur est survenue.'
    } finally {
        loading.value = false
    }
})

function isEditable(page: Page) {
    return [
        'accueil',
        'therapie',
        'therapie-groupe',
        'groupe',
        'supervision',
        'formation',
        'a-propos',
        'ressources',
        'contact',
        'mentions-legales',
        'confidentialite',
    ].includes(page.slug)
}
</script>

<template>
    <main class="min-h-screen bg-stone-50 p-8">
        <div class="mx-auto max-w-5xl">

            <header class="mb-8">
                <p class="text-sm font-medium uppercase tracking-widest text-green-700">
                    Rachel Le Guen
                </p>

                <h1 class="mt-2 text-3xl font-semibold text-stone-800">
                    Administration
                </h1>

                <p class="mt-2 text-stone-500">
                    Gestion du contenu du site
                </p>
            </header>

            <div v-if="loading" class="flex items-center gap-2 text-stone-500">
                <LoaderCircle :size="18" class="animate-spin" />
                Chargement des pages...
            </div>

            <div v-else-if="error" class="rounded-lg bg-red-50 p-4 text-red-700">
                {{ error }}
            </div>

            <section
                v-else
                class="overflow-hidden rounded-xl border border-stone-200 bg-white"
            >
                <div class="border-b border-stone-200 p-5">
                    <h2 class="font-semibold text-stone-800">
                        Pages du site ({{ pages.length }})
                    </h2>
                    <p class="mt-1 text-sm text-stone-500">
                        Sélectionnez une page pour accéder à son contenu.
                    </p>
                </div>

                <ul class="divide-y divide-stone-100">
                    <li
                        v-for="page in pages"
                        :key="page.id"
                    >
                        <RouterLink
                            v-if="isEditable(page)"
                            :to="`/admin/pages/${page.slug}`"
                            class="group flex items-center justify-between gap-4 p-5 transition hover:bg-green-50/60"
                        >
                            <div>
                                <p class="font-medium text-stone-800 group-hover:text-green-800">
                                    {{ page.title }}
                                </p>
                                <p class="mt-1 text-sm text-stone-400">
                                    /{{ page.slug }}
                                </p>
                            </div>

                            <div class="flex items-center gap-4">
                                <span
                                    v-if="page.published_version_id"
                                    class="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700"
                                >
                                    <CheckCircle2 :size="13" />
                                    Publiée
                                </span>

                                <span
                                    v-else
                                    class="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700"
                                >
                                    <Clock :size="13" />
                                    Non publiée
                                </span>

                                <ArrowRight
                                    :size="18"
                                    class="text-stone-400 transition group-hover:translate-x-1 group-hover:text-green-800"
                                />
                            </div>
                        </RouterLink>

                        <div
                            v-else
                            class="flex items-center justify-between gap-4 p-5"
                        >
                            <div>
                                <p class="font-medium text-stone-700">
                                    {{ page.title }}
                                </p>
                                <p class="mt-1 text-sm text-stone-400">
                                    /{{ page.slug }}
                                </p>
                            </div>

                            <span class="rounded-full bg-stone-100 px-3 py-1 text-xs text-stone-500">
                                Édition bientôt disponible
                            </span>
                        </div>
                    </li>
                </ul>
            </section>
        </div>
    </main>
</template>

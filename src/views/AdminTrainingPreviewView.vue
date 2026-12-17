
<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Pencil } from 'lucide-vue-next'
import TrainingPageContentView from '../components/training/TrainingPageContentView.vue'
import { getTrainingPreview } from '../services/previewService'

const router = useRouter()

const content = computed(() => getTrainingPreview())

function backToEditor() {
    router.push('/admin/pages/formation')
}
</script>

<template>
    <div class="min-h-screen bg-stone-100">

        <!-- BARRE D'APERÇU -->
        <div
            class="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-white px-5 py-3 shadow-sm md:px-8"
        >
            <div class="flex items-center gap-3">
                <button
                    type="button"
                    class="flex items-center gap-2 text-sm font-medium text-stone-600 transition hover:text-stone-900"
                    @click="backToEditor"
                >
                    <ArrowLeft :size="17" />
                    Retour à l'éditeur
                </button>

                <span class="hidden h-5 w-px bg-stone-200 sm:block"></span>

                <div class="hidden sm:block">
                    <p class="text-sm font-semibold text-stone-800">
                        Aperçu de la page Formation
                    </p>
                    <p class="text-xs text-stone-500">
                        Brouillon non publié
                    </p>
                </div>
            </div>

            <button
                type="button"
                class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-900"
                @click="backToEditor"
            >
                <Pencil :size="16" />
                Modifier la page
            </button>
        </div>

        <!-- CONTENU DE L'APERÇU -->
        <div v-if="content">
            <TrainingPageContentView :content="content" />
        </div>

        <!-- ABSENCE DE CONTENU -->
        <div
            v-else
            class="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center"
        >
            <h1 class="text-xl font-semibold text-stone-800">
                Aucun aperçu disponible
            </h1>

            <p class="mt-2 max-w-md text-sm leading-6 text-stone-500">
                Le contenu de prévisualisation n'a pas été trouvé.
                Retournez dans l'éditeur pour charger ou modifier la page.
            </p>

            <button
                type="button"
                class="mt-6 inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 text-sm font-medium text-white transition hover:bg-green-900"
                @click="backToEditor"
            >
                <ArrowLeft :size="17" />
                Retour à l'éditeur
            </button>
        </div>

    </div>
</template>

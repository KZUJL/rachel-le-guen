<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
import SystemicConstellationsPageContentView from '../components/constellations/SystemicConstellationsPageContentView.vue'
import { getSystemicConstellationsPreview } from '../services/previewService'
import type { SystemicConstellationsPageContent } from '../services/pagesService'

const router = useRouter()
const content = ref<SystemicConstellationsPageContent | null>(null)

onMounted(() => {
    content.value = getSystemicConstellationsPreview()
})
</script>

<template>
    <div>
        <div class="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-stone-200 bg-white px-5 py-3 shadow-sm">
            <div>
                <p class="font-semibold text-stone-800">
                    Aperçu de la page Constellations systémiques
                </p>
                <p class="text-xs text-stone-500">
                    Prévisualisation — non publiée
                </p>
            </div>

            <button
                type="button"
                class="flex items-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:bg-stone-50"
                @click="router.push('/admin/pages/groupe')"
            >
                <ArrowLeft :size="16" />
                Retour à l'éditeur
            </button>
        </div>

        <div
            v-if="!content"
            class="flex min-h-[50vh] items-center justify-center bg-stone-50 text-stone-500"
        >
            En attente des données de l'éditeur...
        </div>

        <SystemicConstellationsPageContentView
            v-else
            :content="content"
        />
    </div>
</template>

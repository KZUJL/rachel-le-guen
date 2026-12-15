
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
import HomePageContentView from '../components/home/HomePageContentView.vue'
import { PREVIEW_CHANNEL } from '../services/previewService'
import type { HomePageContent } from '../services/pagesService'

const router = useRouter()
const content = ref<HomePageContent | null>(null)
let channel: BroadcastChannel | null = null

onMounted(() => {
    channel = new BroadcastChannel(PREVIEW_CHANNEL)

    channel.onmessage = (event: MessageEvent) => {
        if (event.data?.type === 'HOME_PREVIEW') {
            content.value = event.data.content as HomePageContent
        }
    }

    channel.postMessage({ type: 'PREVIEW_READY' })
})

onUnmounted(() => {
    channel?.close()
})
</script>

<template>
    <div>
        <div class="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-stone-200 bg-white px-5 py-3 shadow-sm">
            <div>
                <p class="font-semibold text-stone-800">
                    Aperçu de la page d'accueil
                </p>
                <p class="text-xs text-stone-500">
                    Prévisualisation — non publiée
                </p>
            </div>

            <button
                type="button"
                class="flex items-center gap-2 rounded-lg border border-stone-300 px-4 py-2 text-sm text-stone-700 hover:bg-stone-50"
                @click="router.push('/admin/pages/accueil')"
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

        <HomePageContentView
            v-else
            :content="content"
        />
    </div>
</template>


import { ref } from 'vue'
import type { HomePageContent } from './pagesService'

const previewContent = ref<HomePageContent | null>(null)

export function setHomePreview(content: HomePageContent): void {
    previewContent.value = JSON.parse(
        JSON.stringify(content)
    ) as HomePageContent
}

export function getHomePreview(): HomePageContent | null {
    return previewContent.value
}

export function clearHomePreview(): void {
    previewContent.value = null
}

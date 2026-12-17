
import { ref } from 'vue'
import type {
    HomePageContent,
    TherapyPageContent,
} from './pagesService'

// Aperçu Accueil
const homePreviewContent = ref<HomePageContent | null>(null)

// Aperçu Thérapie
const therapyPreviewContent = ref<TherapyPageContent | null>(null)

// -------------------------
// ACCUEIL
// -------------------------

export function setHomePreview(content: HomePageContent): void {
    homePreviewContent.value = JSON.parse(
        JSON.stringify(content)
    ) as HomePageContent
}

export function getHomePreview(): HomePageContent | null {
    return homePreviewContent.value
}

export function clearHomePreview(): void {
    homePreviewContent.value = null
}

// -------------------------
// THÉRAPIE
// -------------------------

export function setTherapyPreview(content: TherapyPageContent): void {
    therapyPreviewContent.value = JSON.parse(
        JSON.stringify(content)
    ) as TherapyPageContent
}

export function getTherapyPreview(): TherapyPageContent | null {
    return therapyPreviewContent.value
}

export function clearTherapyPreview(): void {
    therapyPreviewContent.value = null
}

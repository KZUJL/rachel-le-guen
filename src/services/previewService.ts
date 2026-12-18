
import { ref } from 'vue'
import type {
    HomePageContent,
    TherapyPageContent,
    GroupTherapyPageContent,
    SystemicConstellationsPageContent,
    SupervisionPageContent,
    TrainingPageContent,
    AboutPageContent,
    ResourcesPageContent,
    ContactPageContent,
    LegalPageContent,
} from './pagesService'

// Aperçu Accueil
const homePreviewContent = ref<HomePageContent | null>(null)

// Aperçu Thérapie
const therapyPreviewContent = ref<TherapyPageContent | null>(null)

// Aperçu Thérapie de groupe
const groupTherapyPreviewContent = ref<GroupTherapyPageContent | null>(null)

// Aperçu Constellations systémiques
const systemicConstellationsPreviewContent =
    ref<SystemicConstellationsPageContent | null>(null)

// Aperçu Supervision
const supervisionPreviewContent = ref<SupervisionPageContent | null>(null)

// Aperçu Formation
const trainingPreviewContent = ref<TrainingPageContent | null>(null)

// Aperçu À propos
const aboutPreviewContent = ref<AboutPageContent | null>(null)

// Aperçu Ressources
const resourcesPreviewContent = ref<ResourcesPageContent | null>(null)

// Aperçu Contact
const contactPreviewContent = ref<ContactPageContent | null>(null)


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

// -------------------------
// THÉRAPIE DE GROUPE
// -------------------------

export function setGroupTherapyPreview(content: GroupTherapyPageContent): void {
    groupTherapyPreviewContent.value = JSON.parse(JSON.stringify(content))
}

export function getGroupTherapyPreview(): GroupTherapyPageContent | null {
    return groupTherapyPreviewContent.value
}

export function clearGroupTherapyPreview(): void {
    groupTherapyPreviewContent.value = null
}

// -------------------------
// CONSTELLATIONS SYSTÉMIQUES
// -------------------------

export function setSystemicConstellationsPreview(
    content: SystemicConstellationsPageContent
): void {
    systemicConstellationsPreviewContent.value = JSON.parse(
        JSON.stringify(content)
    ) as SystemicConstellationsPageContent
}

export function getSystemicConstellationsPreview(): SystemicConstellationsPageContent | null {
    return systemicConstellationsPreviewContent.value
}

export function clearSystemicConstellationsPreview(): void {
    systemicConstellationsPreviewContent.value = null
}

// -------------------------
// SUPERVISION
// -------------------------

export function setSupervisionPreview(content: SupervisionPageContent): void {
    supervisionPreviewContent.value = JSON.parse(
        JSON.stringify(content)
    ) as SupervisionPageContent
}

export function getSupervisionPreview(): SupervisionPageContent | null {
    return supervisionPreviewContent.value
}

export function clearSupervisionPreview(): void {
    supervisionPreviewContent.value = null
}

// -------------------------
// FORMATION
// -------------------------

export function setTrainingPreview(content: TrainingPageContent): void {
    trainingPreviewContent.value = JSON.parse(
        JSON.stringify(content)
    ) as TrainingPageContent
}

export function getTrainingPreview(): TrainingPageContent | null {
    return trainingPreviewContent.value
}

export function clearTrainingPreview(): void {
    trainingPreviewContent.value = null
}

// -------------------------
// À PROPOS
// -------------------------

export function setAboutPreview(content: AboutPageContent): void {
    aboutPreviewContent.value = JSON.parse(
        JSON.stringify(content)
    ) as AboutPageContent
}

export function getAboutPreview(): AboutPageContent | null {
    return aboutPreviewContent.value
}

export function clearAboutPreview(): void {
    aboutPreviewContent.value = null
}

// -------------------------
// RESSOURCES
// -------------------------

export function setResourcesPreview(content: ResourcesPageContent): void {
    resourcesPreviewContent.value = JSON.parse(
        JSON.stringify(content)
    ) as ResourcesPageContent
}

export function getResourcesPreview(): ResourcesPageContent | null {
    return resourcesPreviewContent.value
}

export function clearResourcesPreview(): void {
    resourcesPreviewContent.value = null
}

// -------------------------
// CONTACT
// -------------------------

export function setContactPreview(content: ContactPageContent): void {
    contactPreviewContent.value = JSON.parse(
        JSON.stringify(content)
    ) as ContactPageContent
}

export function getContactPreview(): ContactPageContent | null {
    return contactPreviewContent.value
}

export function clearContactPreview(): void {
    contactPreviewContent.value = null
}


// -------------------------
// PAGES LÉGALES
// -------------------------

const legalPreviewContents = ref<Record<string, LegalPageContent>>({})

export function setLegalPreview(
    slug: string,
    content: LegalPageContent
): void {
    legalPreviewContents.value[slug] = JSON.parse(
        JSON.stringify(content)
    ) as LegalPageContent
}

export function getLegalPreview(
    slug: string
): LegalPageContent | null {
    return legalPreviewContents.value[slug] ?? null
}

export function clearLegalPreview(slug: string): void {
    delete legalPreviewContents.value[slug]
}

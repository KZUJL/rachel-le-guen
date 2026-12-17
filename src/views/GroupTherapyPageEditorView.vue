
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
    getPageDraft,
    getPageVersions,
    savePageDraft,
    restorePageVersion,
    publishPageDraft,
    type GroupTherapyPageContent,
    type PageVersion,
} from '../services/pagesService'
import {
    ArrowLeft,
    Save,
    LoaderCircle,
    CheckCircle2,
    Eye,
    Plus,
    Trash2,
} from 'lucide-vue-next'
import {
    getGroupTherapyPreview,
    setGroupTherapyPreview,
} from '../services/previewService'

const router = useRouter()

const content = ref<GroupTherapyPageContent | null>(null)
const loading = ref(true)
const saving = ref(false)
const publishing = ref(false)
const error = ref<string | null>(null)
const success = ref(false)
const successMessage = ref('')
const versions = ref<PageVersion[]>([])
const loadingVersions = ref(false)
const showAllVersions = ref(false)
const restoringVersionId = ref<number | null>(null)
const showPublishConfirmation = ref(false)

onMounted(async () => {
    try {
        const savedPreview = getGroupTherapyPreview()

        content.value =
            savedPreview ??
            await getPageDraft<GroupTherapyPageContent>('therapie-groupe')

        await loadVersions()
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : 'Impossible de charger le brouillon.'
    } finally {
        loading.value = false
    }
})

async function loadVersions() {
    loadingVersions.value = true

    try {
        versions.value = await getPageVersions('therapie-groupe')
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : "Impossible de charger l'historique."
    } finally {
        loadingVersions.value = false
    }
}

async function saveDraft() {
    if (!content.value || saving.value || publishing.value) return

    saving.value = true
    error.value = null
    success.value = false

    try {
        await savePageDraft('therapie-groupe', content.value)
        await loadVersions()

        successMessage.value = 'Brouillon enregistré avec succès.'
        success.value = true
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : 'Une erreur est survenue pendant la sauvegarde.'
    } finally {
        saving.value = false
    }
}

async function publishDraft() {
    if (!content.value || publishing.value || saving.value) return

    publishing.value = true
    error.value = null
    success.value = false

    try {
        await savePageDraft('therapie-groupe', content.value)
        await publishPageDraft('therapie-groupe')
        await loadVersions()

        successMessage.value = 'Page Thérapie de groupe publiée avec succès !'
        success.value = true
        showPublishConfirmation.value = false
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : 'Impossible de publier la page.'
    } finally {
        publishing.value = false
    }
}

async function restoreVersion(version: PageVersion) {
    if (version.is_draft || restoringVersionId.value !== null) return

    const confirmed = window.confirm(
        `Restaurer la version ${version.version_number} ?\n\nLe contenu actuel sera remplacé et une nouvelle version sera créée.`,
    )

    if (!confirmed) return

    restoringVersionId.value = version.id
    error.value = null
    success.value = false

    try {
        await restorePageVersion('therapie-groupe', version.id)

        content.value = await getPageDraft<GroupTherapyPageContent>(
            'therapie-groupe',
        )

        await loadVersions()

        successMessage.value =
            `Version ${version.version_number} restaurée dans un nouveau brouillon.`
        success.value = true
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : 'Impossible de restaurer cette version.'
    } finally {
        restoringVersionId.value = null
    }
}

function previewDraft() {
    if (!content.value) return

    setGroupTherapyPreview(content.value)
    router.push('/admin/pages/therapie-groupe/apercu')
}

function formatDate(date: string) {
    return new Intl.DateTimeFormat('fr-FR', {
        dateStyle: 'short',
        timeStyle: 'short',
    }).format(new Date(date))
}

function addString(items: string[]) {
    items.push('')
}

function removeString(items: string[], index: number) {
    items.splice(index, 1)
}

function addBenefit() {
    content.value?.benefits.items.push({
        number: String(content.value.benefits.items.length + 1).padStart(2, '0'),
        title: '',
        text: '',
    })
}

function addSafeguard() {
    content.value?.safeguards.items.push({
        title: '',
        text: '',
    })
}

function addStep() {
    content.value?.functioning.steps.push({
        number: String(content.value.functioning.steps.length + 1),
        title: '',
        duration: '',
        text: '',
    })
}

function addFaq() {
    content.value?.faq.items.push({
        question: '',
        answer: '',
    })
}
</script>

<template>
    <main class="min-h-screen bg-stone-50 p-6 md:p-8">
        <div class="mx-auto max-w-4xl">

            <button
                type="button"
                class="mb-6 flex items-center gap-2 text-sm text-stone-500 transition hover:text-stone-800"
                @click="router.push('/admin/pages')"
            >
                <ArrowLeft :size="17" />
                Retour aux pages
            </button>

            <header class="mb-8">
                <p class="text-sm font-medium uppercase tracking-widest text-green-700">
                    Administration
                </p>
                <h1 class="mt-2 text-3xl font-semibold text-stone-800">
                    Modifier la page Thérapie de groupe
                </h1>
                <p class="mt-2 text-stone-500">
                    Les modifications sont enregistrées en brouillon jusqu'à leur publication.
                </p>
            </header>

            <!-- HISTORIQUE -->
            <section class="mb-8 rounded-xl border border-stone-200 bg-white p-6">
                <div class="mb-5">
                    <h2 class="text-xl font-semibold text-stone-800">
                        Historique des versions
                    </h2>
                    <p class="mt-1 text-sm text-stone-500">
                        Retrouvez les différentes sauvegardes de cette page.
                    </p>
                </div>

                <div v-if="loadingVersions" class="text-sm text-stone-500">
                    Chargement de l'historique...
                </div>

                <div v-else-if="versions.length" class="divide-y divide-stone-100">
                    <div
                        v-for="version in (showAllVersions ? versions : versions.slice(0, 2))"
                        :key="version.id"
                        class="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                    >
                        <div>
                            <p class="font-medium text-stone-800">
                                Version {{ version.version_number }}
                            </p>
                            <p class="mt-1 text-sm text-stone-500">
                                {{ formatDate(version.created_at) }}
                            </p>
                        </div>

                        <div class="flex flex-wrap items-center gap-2">
                            <span
                                v-if="version.is_draft"
                                class="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800"
                            >
                                Brouillon actuel
                            </span>

                            <span
                                v-if="version.is_published"
                                class="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800"
                            >
                                Publiée
                            </span>

                            <span
                                v-if="!version.is_draft && !version.is_published"
                                class="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
                            >
                                Ancienne version
                            </span>

                            <button
                                v-if="!version.is_draft"
                                type="button"
                                :disabled="restoringVersionId !== null"
                                @click="restoreVersion(version)"
                                class="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50"
                            >
                                {{ restoringVersionId === version.id ? 'Restauration...' : 'Restaurer' }}
                            </button>
                        </div>
                    </div>
                </div>

                <p v-else class="text-sm text-stone-500">
                    Aucune version enregistrée.
                </p>

                <div v-if="versions.length > 2" class="mt-5 border-t border-stone-100 pt-4">
                    <button
                        type="button"
                        @click="showAllVersions = !showAllVersions"
                        class="text-sm font-medium text-green-800 hover:text-green-950"
                    >
                        {{ showAllVersions ? 'Voir moins' : `Voir les ${versions.length - 2} anciennes versions` }}
                    </button>
                </div>
            </section>

            <div v-if="loading" class="flex items-center gap-2 text-stone-500">
                <LoaderCircle :size="18" class="animate-spin" />
                Chargement du contenu...
            </div>

            <div v-else-if="error && !content" class="rounded-lg bg-red-50 p-4 text-red-700">
                {{ error }}
            </div>

            <form
                v-else-if="content"
                class="space-y-8"
                @submit.prevent="saveDraft"
            >

                <!-- HERO -->
                <section class="editor-section">
                    <div>
                        <h2 class="section-title">Bannière principale</h2>
                        <p class="section-description">Le premier contenu visible sur la page.</p>
                    </div>

                    <div>
                        <label class="field-label">Accroche</label>
                        <input v-model="content.hero.eyebrow" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Titre principal</label>
                        <input v-model="content.hero.title" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Titre mis en évidence</label>
                        <input v-model="content.hero.titleHighlight" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Description</label>
                        <textarea v-model="content.hero.description" rows="4" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Texte du bouton</label>
                        <input v-model="content.hero.buttonLabel" class="field-input" />
                    </div>
                </section>

                <!-- INTRODUCTION -->
                <section class="editor-section">
                    <div>
                        <h2 class="section-title">Introduction</h2>
                        <p class="section-description">Présentation de la thérapie de groupe.</p>
                    </div>

                    <div>
                        <label class="field-label">Accroche</label>
                        <input v-model="content.introduction.eyebrow" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Titre</label>
                        <input v-model="content.introduction.title" class="field-input" />
                    </div>

                    <div
                        v-for="(_, index) in content.introduction.paragraphs"
                        :key="`intro-${index}`"
                    >
                        <div class="mb-2 flex items-center justify-between">
                            <label class="field-label">Paragraphe {{ index + 1 }}</label>
                            <button
                                type="button"
                                class="text-xs text-red-600"
                                @click="removeString(content.introduction.paragraphs, index)"
                            >
                                Supprimer
                            </button>
                        </div>
                        <textarea
                            v-model="content.introduction.paragraphs[index]"
                            rows="4"
                            class="field-input"
                        />
                    </div>

                    <button
                        type="button"
                        class="add-button"
                        @click="addString(content.introduction.paragraphs)"
                    >
                        <Plus :size="15" /> Ajouter un paragraphe
                    </button>

                    <div>
                        <label class="field-label">Citation mise en avant</label>
                        <textarea v-model="content.introduction.quote" rows="3" class="field-input" />
                    </div>
                </section>

                <!-- BENEFICES -->
                <section class="editor-section">
                    <div>
                        <h2 class="section-title">Les bénéfices</h2>
                        <p class="section-description">Les bénéfices de l'accompagnement collectif.</p>
                    </div>

                    <div>
                        <label class="field-label">Accroche</label>
                        <input v-model="content.benefits.eyebrow" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Titre</label>
                        <input v-model="content.benefits.title" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Description</label>
                        <textarea v-model="content.benefits.description" rows="3" class="field-input" />
                    </div>

                    <div
                        v-for="(item, index) in content.benefits.items"
                        :key="`benefit-${index}`"
                        class="item-card"
                    >
                        <div class="flex items-center justify-between">
                            <h3 class="font-medium text-stone-700">Bénéfice {{ index + 1 }}</h3>
                            <button
                                type="button"
                                class="text-xs text-red-600"
                                @click="content.benefits.items.splice(index, 1)"
                            >
                                Supprimer
                            </button>
                        </div>

                        <div>
                            <label class="field-label">Numéro</label>
                            <input v-model="item.number" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Titre</label>
                            <input v-model="item.title" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Description</label>
                            <textarea v-model="item.text" rows="3" class="field-input" />
                        </div>
                    </div>

                    <button type="button" class="add-button" @click="addBenefit">
                        <Plus :size="15" /> Ajouter un bénéfice
                    </button>
                </section>

                <!-- CADRE SECURISANT -->
                <section class="editor-section">
                    <div>
                        <h2 class="section-title">Un cadre sécurisant</h2>
                        <p class="section-description">Les éléments qui garantissent un cadre de confiance.</p>
                    </div>

                    <div>
                        <label class="field-label">Accroche</label>
                        <input v-model="content.safeguards.eyebrow" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Titre</label>
                        <input v-model="content.safeguards.title" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Description</label>
                        <textarea v-model="content.safeguards.description" rows="3" class="field-input" />
                    </div>

                    <div
                        v-for="(item, index) in content.safeguards.items"
                        :key="`safeguard-${index}`"
                        class="item-card"
                    >
                        <div class="flex items-center justify-between">
                            <h3 class="font-medium text-stone-700">Élément {{ index + 1 }}</h3>
                            <button
                                type="button"
                                class="text-xs text-red-600"
                                @click="content.safeguards.items.splice(index, 1)"
                            >
                                Supprimer
                            </button>
                        </div>

                        <div>
                            <label class="field-label">Titre</label>
                            <input v-model="item.title" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Description</label>
                            <textarea v-model="item.text" rows="3" class="field-input" />
                        </div>
                    </div>

                    <button type="button" class="add-button" @click="addSafeguard">
                        <Plus :size="15" /> Ajouter un élément
                    </button>
                </section>

                <!-- FONCTIONNEMENT -->
                <section class="editor-section">
                    <div>
                        <h2 class="section-title">Fonctionnement</h2>
                        <p class="section-description">Les étapes et les formats proposés.</p>
                    </div>

                    <div>
                        <label class="field-label">Accroche</label>
                        <input v-model="content.functioning.eyebrow" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Titre</label>
                        <input v-model="content.functioning.title" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Description</label>
                        <textarea v-model="content.functioning.description" rows="3" class="field-input" />
                    </div>

                    <div
                        v-for="(step, index) in content.functioning.steps"
                        :key="`step-${index}`"
                        class="item-card"
                    >
                        <div class="flex items-center justify-between">
                            <h3 class="font-medium text-stone-700">Étape {{ index + 1 }}</h3>
                            <button
                                type="button"
                                class="text-xs text-red-600"
                                @click="content.functioning.steps.splice(index, 1)"
                            >
                                Supprimer
                            </button>
                        </div>

                        <div>
                            <label class="field-label">Numéro</label>
                            <input v-model="step.number" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Titre</label>
                            <input v-model="step.title" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Durée</label>
                            <input v-model="step.duration" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Description</label>
                            <textarea v-model="step.text" rows="3" class="field-input" />
                        </div>
                    </div>

                    <button type="button" class="add-button" @click="addStep">
                        <Plus :size="15" /> Ajouter une étape
                    </button>

                    <div class="space-y-4 rounded-lg bg-rose-50/70 p-5">
                        <h3 class="font-semibold text-stone-800">À distance</h3>

                        <div>
                            <label class="field-label">Libellé</label>
                            <input v-model="content.functioning.remote.label" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Titre</label>
                            <input v-model="content.functioning.remote.title" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Description</label>
                            <textarea v-model="content.functioning.remote.description" rows="3" class="field-input" />
                        </div>
                    </div>

                    <div class="space-y-4 rounded-lg bg-sage/40 p-5">
                        <h3 class="font-semibold text-stone-800">En présentiel</h3>

                        <div>
                            <label class="field-label">Libellé</label>
                            <input v-model="content.functioning.inPerson.label" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Titre</label>
                            <input v-model="content.functioning.inPerson.title" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Description</label>
                            <textarea v-model="content.functioning.inPerson.description" rows="3" class="field-input" />
                        </div>
                    </div>
                </section>

                <!-- POUR QUI -->
                <section class="editor-section">
                    <div>
                        <h2 class="section-title">Pour qui ?</h2>
                        <p class="section-description">Les personnes auxquelles s'adresse cet accompagnement.</p>
                    </div>

                    <div>
                        <label class="field-label">Accroche</label>
                        <input v-model="content.audience.eyebrow" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Titre</label>
                        <input v-model="content.audience.title" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Description</label>
                        <textarea v-model="content.audience.description" rows="3" class="field-input" />
                    </div>

                    <div
                        v-for="(_, index) in content.audience.items"
                        :key="`audience-${index}`"
                        class="flex gap-2"
                    >
                        <input
                            v-model="content.audience.items[index]"
                            class="field-input"
                            :aria-label="`Public concerné ${index + 1}`"
                        />
                        <button
                            type="button"
                            class="icon-delete"
                            aria-label="Supprimer cet élément"
                            @click="removeString(content.audience.items, index)"
                        >
                            <Trash2 :size="16" />
                        </button>
                    </div>

                    <button
                        type="button"
                        class="add-button"
                        @click="addString(content.audience.items)"
                    >
                        <Plus :size="15" /> Ajouter un élément
                    </button>

                    <div class="space-y-4 rounded-lg bg-stone-50 p-5">
                        <h3 class="font-semibold text-stone-800">Limites de l'accompagnement</h3>

                        <div>
                            <label class="field-label">Titre</label>
                            <input v-model="content.audience.limitations.title" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Description</label>
                            <textarea v-model="content.audience.limitations.description" rows="3" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Texte du bouton</label>
                            <input v-model="content.audience.limitations.buttonLabel" class="field-input" />
                        </div>
                    </div>
                </section>

                <!-- FAQ -->
                <section class="editor-section">
                    <div>
                        <h2 class="section-title">Questions fréquentes</h2>
                        <p class="section-description">Gérez les questions et leurs réponses.</p>
                    </div>

                    <div>
                        <label class="field-label">Accroche</label>
                        <input v-model="content.faq.eyebrow" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Titre</label>
                        <input v-model="content.faq.title" class="field-input" />
                    </div>

                    <div
                        v-for="(item, index) in content.faq.items"
                        :key="`faq-${index}`"
                        class="item-card"
                    >
                        <div class="flex items-center justify-between">
                            <h3 class="font-medium text-stone-700">Question {{ index + 1 }}</h3>
                            <button
                                type="button"
                                class="text-xs text-red-600"
                                @click="content.faq.items.splice(index, 1)"
                            >
                                Supprimer
                            </button>
                        </div>

                        <div>
                            <label class="field-label">Question</label>
                            <input v-model="item.question" class="field-input" />
                        </div>

                        <div>
                            <label class="field-label">Réponse</label>
                            <textarea v-model="item.answer" rows="4" class="field-input" />
                        </div>
                    </div>

                    <button type="button" class="add-button" @click="addFaq">
                        <Plus :size="15" /> Ajouter une question
                    </button>
                </section>

                <!-- CONTACT -->
                <section class="editor-section">
                    <div>
                        <h2 class="section-title">Bloc de contact</h2>
                        <p class="section-description">Le dernier appel à l'action de la page.</p>
                    </div>

                    <div>
                        <label class="field-label">Accroche</label>
                        <input v-model="content.contact.eyebrow" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Titre</label>
                        <input v-model="content.contact.title" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Description</label>
                        <textarea v-model="content.contact.description" rows="3" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Texte du bouton principal</label>
                        <input v-model="content.contact.primaryButtonLabel" class="field-input" />
                    </div>

                    <div>
                        <label class="field-label">Texte du bouton secondaire</label>
                        <input v-model="content.contact.secondaryButtonLabel" class="field-input" />
                    </div>
                </section>

                <div v-if="error" class="rounded-lg bg-red-50 p-4 text-red-700">
                    {{ error }}
                </div>

                <div
                    v-if="success"
                    class="flex items-center gap-2 rounded-lg bg-green-50 p-4 text-green-700"
                >
                    <CheckCircle2 :size="18" />
                    {{ successMessage }}
                </div>

                <div class="flex flex-wrap justify-end gap-3">
                    <button
                        type="button"
                        @click="previewDraft"
                        class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 font-medium text-stone-700 hover:bg-stone-50"
                    >
                        <Eye :size="18" />
                        Prévisualiser
                    </button>

                    <button
                        type="button"
                        :disabled="publishing || saving"
                        @click="showPublishConfirmation = true"
                        class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:opacity-50"
                    >
                        <CheckCircle2 :size="18" />
                        Publier les modifications
                    </button>

                    <button
                        type="submit"
                        :disabled="saving || publishing"
                        class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:opacity-50"
                    >
                        <LoaderCircle v-if="saving" class="animate-spin" :size="18" />
                        <Save v-else :size="18" />
                        {{ saving ? 'Enregistrement...' : 'Enregistrer le brouillon' }}
                    </button>
                </div>
            </form>
        </div>
    </main>

    <!-- CONFIRMATION PUBLICATION -->
    <Teleport to="body">
        <div
            v-if="showPublishConfirmation"
            class="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-4 backdrop-blur-sm"
            @click.self="showPublishConfirmation = false"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="publish-title"
                class="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl"
            >
                <div class="mb-5 flex size-12 items-center justify-center rounded-full bg-green-50 text-green-800">
                    <CheckCircle2 :size="25" />
                </div>

                <h2 id="publish-title" class="text-xl font-semibold text-stone-800">
                    Publier la page Thérapie de groupe ?
                </h2>

                <p class="mt-3 text-sm leading-6 text-stone-600">
                    Les modifications en cours seront automatiquement enregistrées, puis publiées sur le site.
                </p>

                <p class="mt-2 text-sm text-stone-500">
                    Le contenu actuellement visible sera remplacé par cette nouvelle version.
                </p>

                <div class="mt-7 flex flex-wrap justify-end gap-3">
                    <button
                        type="button"
                        :disabled="publishing"
                        @click="showPublishConfirmation = false"
                        class="rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
                    >
                        Annuler
                    </button>

                    <button
                        type="button"
                        :disabled="publishing || saving"
                        @click="publishDraft"
                        class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-900 disabled:opacity-50"
                    >
                        <LoaderCircle v-if="publishing" class="animate-spin" :size="17" />
                        <CheckCircle2 v-else :size="17" />
                        {{ publishing ? 'Publication...' : 'Confirmer la publication' }}
                    </button>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<style scoped>
.editor-section {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    border: 1px solid #e7e5e4;
    border-radius: 0.75rem;
    background: white;
    padding: 1.5rem;
}

.section-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #292524;
}

.section-description {
    margin-top: 0.25rem;
    font-size: 0.875rem;
    color: #78716c;
}

.field-label {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: #44403c;
}

.field-input {
    width: 100%;
    border: 1px solid #d6d3d1;
    border-radius: 0.5rem;
    background: white;
    padding: 0.5rem 0.75rem;
    color: #292524;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
}

.field-input:focus {
    border-color: #15803d;
    box-shadow: 0 0 0 2px rgb(21 128 61 / 10%);
}

.add-button {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    border: 1px dashed #d6d3d1;
    border-radius: 0.5rem;
    padding: 0.5rem 0.75rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: #57534e;
    transition: border-color 0.2s, color 0.2s;
}

.add-button:hover {
    border-color: #15803d;
    color: #166534;
}

.item-card {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    border-radius: 0.5rem;
    background: #fafaf9;
    padding: 1rem;
}

.icon-delete {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border: 1px solid #e7e5e4;
    border-radius: 0.5rem;
    padding: 0 0.75rem;
    color: #78716c;
    transition: all 0.2s;
}

.icon-delete:hover {
    border-color: #fecaca;
    background: #fef2f2;
    color: #dc2626;
}
</style>


<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
    getPageDraft,
    getPageVersions,
    savePageDraft,
    restorePageVersion,
    publishPageDraft,
    type LegalPageContent,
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
    getLegalPreview,
    setLegalPreview,
} from '../services/previewService'

const router = useRouter()

const emptyContent: LegalPageContent = {
    hero: {
        eyebrow: '',
        title: '',
        description: '',
    },
    sections: [],
}

const content = ref<LegalPageContent | null>(null)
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

const pageSlug = 'confidentialite'

onMounted(async () => {
    try {
        const savedPreview = getLegalPreview(pageSlug)

        if (savedPreview) {
            content.value = savedPreview
        } else {
            try {
                content.value =
                    await getPageDraft<LegalPageContent>(pageSlug)
            } catch (err) {
                if (
                    err instanceof Error &&
                    err.message.includes('Aucun contenu disponible')
                ) {
                    content.value = JSON.parse(
                        JSON.stringify(emptyContent)
                    ) as LegalPageContent
                } else {
                    throw err
                }
            }
        }

        await loadVersions()
    } catch (err) {
        error.value =
            err instanceof Error
                ? err.message
                : 'Impossible de charger le brouillon.'
    } finally {
        loading.value = false
    }
})

async function loadVersions() {
    loadingVersions.value = true

    try {
        versions.value = await getPageVersions(pageSlug)
    } catch (err) {
        error.value =
            err instanceof Error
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
        await savePageDraft(pageSlug, content.value)
        await loadVersions()

        successMessage.value = 'Brouillon enregistré avec succès.'
        success.value = true
    } catch (err) {
        error.value =
            err instanceof Error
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
        await savePageDraft(pageSlug, content.value)
        await publishPageDraft(pageSlug)
        await loadVersions()

        successMessage.value =
            'Politique de confidentialité publiée avec succès !'
        success.value = true
        showPublishConfirmation.value = false
    } catch (err) {
        error.value =
            err instanceof Error
                ? err.message
                : 'Impossible de publier la page.'
    } finally {
        publishing.value = false
    }
}

async function restoreVersion(version: PageVersion) {
    if (version.is_draft || restoringVersionId.value !== null) return

    const confirmed = window.confirm(
        `Restaurer la version ${version.version_number} ?\n\nLe contenu actuel sera remplacé et une nouvelle version sera créée.`
    )

    if (!confirmed) return

    restoringVersionId.value = version.id
    error.value = null
    success.value = false

    try {
        await restorePageVersion(pageSlug, version.id)

        content.value =
            await getPageDraft<LegalPageContent>(pageSlug)

        await loadVersions()

        successMessage.value =
            `Version ${version.version_number} restaurée dans un nouveau brouillon.`

        success.value = true
    } catch (err) {
        error.value =
            err instanceof Error
                ? err.message
                : 'Impossible de restaurer cette version.'
    } finally {
        restoringVersionId.value = null
    }
}

function previewDraft() {
    if (!content.value) return

    setLegalPreview(pageSlug, content.value)
    router.push('/admin/pages/confidentialite/apercu')
}

function formatDate(date: string) {
    return new Intl.DateTimeFormat('fr-FR', {
        dateStyle: 'short',
        timeStyle: 'short',
    }).format(new Date(date))
}

function addSection() {
    content.value?.sections.push({
        title: '',
        paragraphs: [''],
    })
}

function removeSection(index: number) {
    content.value?.sections.splice(index, 1)
}

function addParagraph(sectionIndex: number) {
    content.value?.sections[sectionIndex]?.paragraphs.push('')
}

function removeParagraph(sectionIndex: number, paragraphIndex: number) {
    content.value?.sections[sectionIndex]?.paragraphs.splice(
        paragraphIndex,
        1
    )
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
                    Modifier la politique de confidentialité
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

                <div
                    v-if="loadingVersions"
                    class="text-sm text-stone-500"
                >
                    Chargement de l'historique...
                </div>

                <div
                    v-else-if="versions.length"
                    class="divide-y divide-stone-100"
                >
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
                                {{
                                    restoringVersionId === version.id
                                        ? 'Restauration...'
                                        : 'Restaurer'
                                }}
                            </button>
                        </div>
                    </div>
                </div>

                <p
                    v-else
                    class="text-sm text-stone-500"
                >
                    Aucune version enregistrée.
                </p>

                <div
                    v-if="versions.length > 2"
                    class="mt-5 border-t border-stone-100 pt-4"
                >
                    <button
                        type="button"
                        @click="showAllVersions = !showAllVersions"
                        class="text-sm font-medium text-green-800 hover:text-green-950"
                    >
                        {{
                            showAllVersions
                                ? 'Voir moins'
                                : `Voir les ${versions.length - 2} anciennes versions`
                        }}
                    </button>
                </div>
            </section>

            <div
                v-if="loading"
                class="flex items-center gap-2 text-stone-500"
            >
                <LoaderCircle :size="18" class="animate-spin" />
                Chargement du contenu...
            </div>

            <div
                v-else-if="error && !content"
                class="rounded-lg bg-red-50 p-4 text-red-700"
            >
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
                        <p class="section-description">
                            Le premier contenu visible sur la page.
                        </p>
                    </div>

                    <div>
                        <label class="field-label">Accroche</label>
                        <input
                            v-model="content.hero.eyebrow"
                            class="field-input"
                        />
                    </div>

                    <div>
                        <label class="field-label">Titre principal</label>
                        <input
                            v-model="content.hero.title"
                            class="field-input"
                        />
                    </div>

                    <div>
                        <label class="field-label">Description</label>
                        <textarea
                            v-model="content.hero.description"
                            rows="4"
                            class="field-input"
                        />
                    </div>
                </section>

                <!-- SECTIONS -->
                <section class="editor-section">
                    <div>
                        <h2 class="section-title">
                            Contenu de la politique de confidentialité
                        </h2>
                        <p class="section-description">
                            Organisez les informations en sections et paragraphes.
                            Vérifiez les informations relatives à la collecte et au
                            traitement des données avant publication.
                        </p>
                    </div>

                    <div
                        v-for="(section, sectionIndex) in content.sections"
                        :key="sectionIndex"
                        class="space-y-5 rounded-lg border border-stone-200 bg-stone-50 p-5"
                    >
                        <div class="flex items-center justify-between gap-3">
                            <h3 class="font-semibold text-stone-800">
                                Section {{ sectionIndex + 1 }}
                            </h3>

                            <button
                                type="button"
                                class="icon-delete"
                                aria-label="Supprimer cette section"
                                @click="removeSection(sectionIndex)"
                            >
                                <Trash2 :size="16" />
                            </button>
                        </div>

                        <div>
                            <label class="field-label">Titre de la section</label>
                            <input
                                v-model="section.title"
                                class="field-input"
                                :aria-label="`Titre de la section ${sectionIndex + 1}`"
                            />
                        </div>

                        <div
                            v-for="(_, paragraphIndex) in section.paragraphs"
                            :key="paragraphIndex"
                            class="rounded-lg border border-stone-200 bg-white p-4"
                        >
                            <div class="mb-2 flex items-center justify-between gap-3">
                                <label class="field-label mb-0">
                                    Paragraphe {{ paragraphIndex + 1 }}
                                </label>

                                <button
                                    type="button"
                                    class="icon-delete"
                                    aria-label="Supprimer ce paragraphe"
                                    @click="removeParagraph(sectionIndex, paragraphIndex)"
                                >
                                    <Trash2 :size="15" />
                                </button>
                            </div>

                            <textarea
                                v-model="section.paragraphs[paragraphIndex]"
                                rows="4"
                                class="field-input"
                                :aria-label="`Paragraphe ${paragraphIndex + 1} de la section ${sectionIndex + 1}`"
                            />
                        </div>

                        <button
                            type="button"
                            class="add-button"
                            @click="addParagraph(sectionIndex)"
                        >
                            <Plus :size="15" />
                            Ajouter un paragraphe
                        </button>
                    </div>

                    <button
                        type="button"
                        class="add-button"
                        @click="addSection"
                    >
                        <Plus :size="15" />
                        Ajouter une section
                    </button>
                </section>

                <!-- MESSAGES -->
                <div
                    v-if="error"
                    class="rounded-lg bg-red-50 p-4 text-red-700"
                >
                    {{ error }}
                </div>

                <div
                    v-if="success"
                    class="flex items-center gap-2 rounded-lg bg-green-50 p-4 text-green-700"
                >
                    <CheckCircle2 :size="18" />
                    {{ successMessage }}
                </div>

                <!-- ACTIONS -->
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
                        <LoaderCircle
                            v-if="saving"
                            class="animate-spin"
                            :size="18"
                        />
                        <Save v-else :size="18" />

                        {{
                            saving
                                ? 'Enregistrement...'
                                : 'Enregistrer le brouillon'
                        }}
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

                <h2
                    id="publish-title"
                    class="text-xl font-semibold text-stone-800"
                >
                    Publier la politique de confidentialité ?
                </h2>

                <p class="mt-3 text-sm leading-6 text-stone-600">
                    Les modifications en cours seront automatiquement enregistrées,
                    puis publiées sur le site.
                </p>

                <p class="mt-2 text-sm text-stone-500">
                    Le contenu actuellement visible sera remplacé par cette nouvelle version.
                    Vérifie les informations relatives à la confidentialité avant de confirmer.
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
                        <LoaderCircle
                            v-if="publishing"
                            class="animate-spin"
                            :size="17"
                        />
                        <CheckCircle2 v-else :size="17" />

                        {{
                            publishing
                                ? 'Publication...'
                                : 'Confirmer la publication'
                        }}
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

.icon-delete {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    border: 1px solid #e7e5e4;
    border-radius: 0.5rem;
    padding: 0.5rem 0.75rem;
    color: #78716c;
    transition: all 0.2s;
}

.icon-delete:hover {
    border-color: #fecaca;
    background: #fef2f2;
    color: #dc2626;
}
</style>

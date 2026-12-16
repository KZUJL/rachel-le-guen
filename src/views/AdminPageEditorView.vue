

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
    getPageDraft,
    getPageVersions,
    savePageDraft,
    restorePageVersion,
    publishPageDraft,
    type HomePageContent,
    type PageVersion,
} from '../services/pagesService'
import {
    ArrowLeft,
    Save,
    LoaderCircle,
    CheckCircle2,
    Eye,
} from 'lucide-vue-next'
import { getHomePreview, setHomePreview } from '../services/previewService'
import { uploadImage } from '../services/imagesService'

const router = useRouter()

const content = ref<HomePageContent | null>(null)
const loading = ref(true)
const saving = ref(false)
const error = ref<string | null>(null)
const success = ref(false)
const successMessage = ref('')

const versions = ref<PageVersion[]>([])
const showAllVersions = ref(false)
const loadingVersions = ref(false)
const restoringVersionId = ref<number | null>(null)

const publishing = ref(false)
const showPublishConfirmation = ref(false)

const uploadingImage = ref(false)
const imageUploadError = ref<string | null>(null)
const imageUploadSuccess = ref(false)

async function handleHeroImageUpload(event: Event) {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]

    if (!file || !content.value) return

    imageUploadError.value = null
    imageUploadSuccess.value = false

    const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/webp',
    ]

    if (!allowedTypes.includes(file.type)) {
        imageUploadError.value =
            'Format non accepté. Choisissez une image JPEG, PNG ou WebP.'
        input.value = ''
        return
    }

    if (file.size > 5 * 1024 * 1024) {
        imageUploadError.value =
            'Votre image ne doit pas dépasser 5 Mo.'
        input.value = ''
        return
    }

    uploadingImage.value = true

    try {
        const imageUrl = await uploadImage(file)

        content.value.hero.image = imageUrl
        imageUploadSuccess.value = true
    } catch (err) {
        imageUploadError.value = err instanceof Error
            ? err.message
            : "Impossible d'envoyer l'image."
    } finally {
        uploadingImage.value = false
        input.value = ''
    }
}

onMounted(async () => {
    try {
        const savedPreview = getHomePreview()

        if (savedPreview) {
            // On revient de la prévisualisation :
            // on restaure les modifications en mémoire.
            content.value = savedPreview
        } else {
            // Première ouverture de l'éditeur :
            // on charge le brouillon depuis D1.
            content.value = await getPageDraft('accueil')
        }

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
        versions.value = await getPageVersions('accueil')
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : "Impossible de charger l'historique."
    } finally {
        loadingVersions.value = false
    }
}

async function restoreVersion(version: PageVersion) {
    if (version.is_draft || restoringVersionId.value !== null) return

    const confirmed = window.confirm(
        `Restaurer la version ${version.version_number} ?\n\n` +
        "Le contenu actuel de l'éditeur sera remplacé et une nouvelle version sera créée."
    )

    if (!confirmed) return

    restoringVersionId.value = version.id
    error.value = null
    success.value = false

    try {
        await restorePageVersion('accueil', version.id)

        content.value = await getPageDraft('accueil')
        await loadVersions()

        successMessage.value = `Version ${version.version_number} restaurée dans un nouveau brouillon.`
        success.value = true
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : "Impossible de restaurer cette version."
    } finally {
        restoringVersionId.value = null
    }
}

async function publishDraft() {
    if (publishing.value || saving.value || !content.value) return

    publishing.value = true
    error.value = null
    success.value = false

    try {
        // Enregistrer les modifications en cours
        await savePageDraft('accueil', content.value)

        // Publier la nouvelle version
        await publishPageDraft('accueil')

        // Actualiser l'historique
        await loadVersions()

        successMessage.value = 'Page publiée avec succès ! Les modifications sont maintenant visibles sur le site.'
        success.value = true

        // Fermer la modale après publication réussie
        showPublishConfirmation.value = false
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : "Impossible de publier la page."
    } finally {
        publishing.value = false
    }
}

function formatDate(date: string) {
    return new Intl.DateTimeFormat('fr-FR', {
        dateStyle: 'short',
        timeStyle: 'short',
    }).format(new Date(date))
}

async function saveDraft() {
    if (!content.value || saving.value || publishing.value) return

    saving.value = true
    error.value = null
    success.value = false

    try {
        await savePageDraft('accueil', content.value)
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

function previewDraft() {
    if (!content.value) return

    try {
        setHomePreview(content.value)
        router.push('/admin/pages/accueil/apercu')
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : "Impossible d'ouvrir l'aperçu."
    }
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
                    Modifier la page d'accueil
                </h1>
                <p class="mt-2 text-stone-500">
                    Les modifications sont enregistrées en brouillon.
                </p>
            </header>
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
                class="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 transition hover:bg-stone-50 disabled:opacity-50"
            >
                {{ restoringVersionId === version.id ? 'Restauration...' : 'Restaurer' }}
            </button>
</div>
        </div>
    </div>
    <div
        v-if="versions.length > 2"
        class="mt-5 border-t border-stone-100 pt-4"
    >
        <button
            type="button"
            @click="showAllVersions = !showAllVersions"
            class="text-sm font-medium text-green-800 transition hover:text-green-950"
        >
            {{ showAllVersions
                ? 'Voir moins'
                : `Voir les ${versions.length - 2} anciennes versions`
            }}
        </button>
    </div>
    <p v-else class="text-sm text-stone-500">
        Aucune version enregistrée.
    </p>
</section>
            <div v-if="loading" class="flex items-center gap-2 text-stone-500">
                <LoaderCircle class="animate-spin" :size="18" />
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
                <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
                    <div>
                        <h2 class="text-xl font-semibold text-stone-800">Bannière principale</h2>
                        <p class="mt-1 text-sm text-stone-500">Le premier contenu visible sur la page.</p>
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Accroche</label>
                        <input v-model="content.hero.eyebrow" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Titre principal</label>
                        <input v-model="content.hero.title" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Titre mis en évidence</label>
                        <input v-model="content.hero.titleHighlight" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Description</label>
                        <textarea v-model="content.hero.description" rows="3" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Signature</label>
                        <input v-model="content.hero.signature" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div class="space-y-3">
                        <label class="block text-sm font-medium text-stone-700">
                            Image de la bannière
                        </label>

                        <div
                            v-if="content.hero.image"
                            class="overflow-hidden rounded-xl border border-stone-200 bg-stone-50"
                        >
                            <img
                                :src="content.hero.image"
                                :alt="content.hero.imageAlt"
                                class="h-56 w-full object-cover"
                            />
                        </div>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            :disabled="uploadingImage"
                            @change="handleHeroImageUpload"
                            class="block w-full text-sm text-stone-600
                                file:mr-4 file:rounded-lg file:border-0
                                file:bg-green-800 file:px-4 file:py-2
                                file:font-medium file:text-white
                                hover:file:bg-green-900
                                disabled:opacity-50"
                        />

                        <p class="text-xs text-stone-500">
                            Formats acceptés : JPEG, PNG et WebP. Taille maximale : 5 Mo.
                        </p>

                        <div
                            v-if="uploadingImage"
                            class="flex items-center gap-2 text-sm text-stone-500"
                        >
                            <LoaderCircle :size="16" class="animate-spin" />
                            Envoi de l'image en cours...
                        </div>

                        <p
                            v-if="imageUploadError"
                            class="text-sm text-red-600"
                        >
                            {{ imageUploadError }}
                        </p>

                        <p
                            v-if="imageUploadSuccess"
                            class="text-sm text-green-700"
                        >
                            Image envoyée avec succès !
                            Pensez à enregistrer votre brouillon.
                        </p>
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Texte alternatif de l'image</label>
                        <input v-model="content.hero.imageAlt" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Citation</label>
                        <textarea v-model="content.hero.quote" rows="3" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Auteur de la citation</label>
                        <input v-model="content.hero.quoteAuthor" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>
                </section>

                <!-- PRESENTATION -->
                <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
                    <h2 class="text-xl font-semibold text-stone-800">Présentation</h2>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Accroche</label>
                        <input v-model="content.presentation.eyebrow" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Titre</label>
                        <input v-model="content.presentation.title" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div v-for="(_, index) in content.presentation.paragraphs" :key="index">
                        <label class="mb-2 block text-sm font-medium text-stone-700">
                            Paragraphe {{ index + 1 }}
                        </label>
                        <textarea
                            v-model="content.presentation.paragraphs[index]"
                            rows="4"
                            class="w-full rounded-lg border border-stone-300 px-3 py-2"
                        />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Texte du bouton</label>
                        <input v-model="content.presentation.button.label" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>
                </section>

                <!-- ACTIVITES -->
                <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
                    <h2 class="text-xl font-semibold text-stone-800">Mes activités</h2>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Accroche</label>
                        <input v-model="content.activities.eyebrow" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Titre</label>
                        <input v-model="content.activities.title" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div
                        v-for="(activity, index) in content.activities.items"
                        :key="index"
                        class="space-y-3 rounded-lg bg-stone-50 p-4"
                    >
                        <h3 class="font-medium text-stone-700">Activité {{ index + 1 }}</h3>

                        <div>
                            <label class="mb-1 block text-sm text-stone-600">Titre</label>
                            <input v-model="activity.title" type="text" class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2" />
                        </div>

                        <div>
                            <label class="mb-1 block text-sm text-stone-600">Description</label>
                            <textarea v-model="activity.description" rows="2" class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2" />
                        </div>

                        <!-- <div>
                            <label class="mb-1 block text-sm text-stone-600">Lien</label>
                            <input v-model="activity.link" type="text" class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2" />
                        </div> -->

                        <div>
                            <label class="mb-1 block text-sm text-stone-600">Texte du lien</label>
                            <input v-model="activity.linkLabel" type="text" class="w-full rounded-lg border border-stone-300 bg-white px-3 py-2" />
                        </div>
                    </div>
                </section>

                <!-- CONTACT -->
                <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
                    <h2 class="text-xl font-semibold text-stone-800">Contact</h2>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Accroche</label>
                        <input v-model="content.contact.eyebrow" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Titre</label>
                        <input v-model="content.contact.title" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Description</label>
                        <textarea v-model="content.contact.description" rows="3" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>

                    <div>
                        <label class="mb-2 block text-sm font-medium text-stone-700">Texte du bouton</label>
                        <input v-model="content.contact.button.label" type="text" class="w-full rounded-lg border border-stone-300 px-3 py-2" />
                    </div>
                </section>

                <div v-if="error" class="rounded-lg bg-red-50 p-4 text-red-700">
                    {{ error }}
                </div>

                <div v-if="success" class="flex items-center gap-2 rounded-lg bg-green-50 p-4 text-green-700">
                    <CheckCircle2 :size="18" />
                    {{ successMessage }}
                </div>

                <div class="flex flex-wrap justify-end gap-3">
                    <button
                        type="button"
                        @click="previewDraft"
                        class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 font-medium text-stone-700 transition hover:bg-stone-50"
                    >
                        <Eye :size="18" />
                        Prévisualiser
                    </button>
                    <button
                        type="button"
                        :disabled="publishing || saving"
                        @click="showPublishConfirmation = true"
                        class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 font-medium text-white transition hover:bg-green-900 disabled:opacity-50"
                    >
                        <LoaderCircle
                            v-if="publishing"
                            class="animate-spin"
                            :size="18"
                        />
                        <CheckCircle2 v-else :size="18" />
                        {{ publishing ? 'Publication...' : 'Publier les modifications' }}
                    </button>
                    <button
                        type="submit"
                        :disabled="saving"
                        class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 font-medium text-white transition hover:bg-green-900 disabled:opacity-50"
                    >
                        <LoaderCircle v-if="saving" class="animate-spin" :size="18" />
                        <Save v-else :size="18" />
                        {{ saving ? 'Enregistrement...' : 'Enregistrer le brouillon' }}
                    </button>
                </div>
            </form>
        </div>
    </main>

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
                Publier cette page ?
            </h2>

            <p class="mt-3 text-sm leading-6 text-stone-600">
                Les modifications en cours seront automatiquement enregistrées,
                puis publiées sur le site.
            </p>

            <p class="mt-2 text-sm text-stone-500">
                Le contenu actuellement visible sera remplacé par cette nouvelle version.
            </p>

            <div class="mt-7 flex flex-wrap justify-end gap-3">
                <button
                    type="button"
                    :disabled="publishing"
                    @click="showPublishConfirmation = false"
                    class="rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-stone-50 disabled:opacity-50"
                >
                    Annuler
                </button>

                <button
                    type="button"
                    :disabled="publishing || saving"
                    @click="publishDraft"
                    class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-green-900 disabled:opacity-50"
                >
                    <LoaderCircle
                        v-if="publishing"
                        class="animate-spin"
                        :size="17"
                    />
                    <CheckCircle2 v-else :size="17" />
                    {{ publishing ? 'Publication...' : 'Confirmer la publication' }}
                </button>
            </div>
        </div>
    </div>
</Teleport>

</template>

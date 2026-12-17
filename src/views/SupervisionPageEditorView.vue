
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  getPageDraft,
  getPageVersions,
  savePageDraft,
  restorePageVersion,
  publishPageDraft,
  type SupervisionPageContent,
  type PageVersion,
} from '../services/pagesService'
import {
  ArrowLeft,
  Save,
  LoaderCircle,
  CheckCircle2,
  Eye,
  Plus,
} from 'lucide-vue-next'
import {
  getSupervisionPreview,
  setSupervisionPreview,
} from '../services/previewService'

const router = useRouter()

const fallbackContent: SupervisionPageContent = {
  hero: {
    eyebrow: 'Prendre soin du lien',
    title: 'La supervision',
    titleHighlight: 'professionnelle.',
    description: 'S’offrir un espace de supervision.',
    buttonLabel: 'Prendre contact',
  },

  introduction: {
    eyebrow: 'Un levier éthique et un espace de soutien nécessaire',
    title: "Pourquoi s'offrir un espace de supervision ?",
    paragraphs: [
      "Être dans une fonction d'accompagnant, de thérapeute ou d’encadrant implique une responsabilité humaine constante qui peut être éprouvante. Celui qui soutient, décide ou guide se retrouve très souvent seul face à la complexité de ses pratiques.",
      "Dans ce contexte, le recours à la supervision n'est ni un luxe ni un aveu de faiblesse : c'est une double nécessité, à la fois éthique et vitale.",
    ],
  },

  dimensions: {
    eyebrow: 'Deux nécessités fondamentales',
    title: 'Prendre soin de sa pratique et de soi',

    ethical: {
      title: "Une exigence éthique : l'œil extérieur qui éclaire nos angles morts",
      paragraphs: [
        "Lorsqu'on est plongé dans l'action ou dans une relation d'aide, l'implication émotionnelle et la routine professionnelle finissent inévitablement par créer des biais.",
        "Même avec la meilleure volonté du monde, tout professionnel possède ses propres « angles morts » : des réactions automatiques, des projections personnelles ou des schémas relationnels qu'il ne perçoit plus.",
        "La supervision offre cet œil extérieur, neutre et bienveillant, indispensable pour prendre de la hauteur. Elle permet d'interroger sa posture, de questionner ses décisions et d'éviter les dérives inconscientes.",
        "Sur le plan déontologique, c'est un garde-fou essentiel : se faire accompagner, c'est garantir aux personnes que l'on accompagne ou que l'on dirige un cadre juste, sécurisé et respectueux de leur intégrité.",
      ],
    },

    personal: {
      title: 'Une nécessité de santé personnelle : rompre la solitude du rôle',
      paragraphs: [
        "Au-delà de la rigueur professionnelle, la supervision est avant tout un espace de préservation de soi.",
        "Qu'il s'agisse de porter le secret professionnel, d'absorber la souffrance d'autrui ou d'assumer le poids des décisions stratégiques, l'isolement du praticien ou du chef est une réalité pesante.",
        "Cette solitude, lorsqu'elle n'est pas exprimée, devient un facteur majeur d'épuisement professionnel et de perte de sens.",
        "La supervision constitue un sas de décompression sécurisé. C'est un lieu privilégié où le professionnel a enfin le droit de déposer sa charge mentale, d'exprimer ses doutes, ses vulnérabilités et ses limites sans crainte d'être jugé.",
        "Cet espace d'écoute active et de validation permet de légitimer ce qui est vécu, de restaurer son énergie psychique et de retrouver de la clarté.",
      ],
    },
  },

  summary: {
    eyebrow: 'En quelques mots',
    title: "Prendre soin de soi pour prendre soin de l'autre",
    paragraphs: [
      "Quand son activité professionnelle est de prendre soin d’un autre ou de porter la responsabilité d'un collectif, prendre soin de soi est une condition sine qua non de la pérennité de son engagement.",
      "La supervision permet de conjuguer une vigilance éthique, une hygiène psychique et de sortir des effets délétères de la « solitude du rôle » pour vivre une pratique réflexive, plus vivante et durable.",
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Échanger autour de la supervision.',
    description: 'Pour toute demande de renseignements concernant la supervision professionnelle, vous pouvez utiliser le formulaire de contact.',
    buttonLabel: 'Me contacter',
  },
}

const content = ref<SupervisionPageContent | null>(null)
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
    const savedPreview = getSupervisionPreview()

    if (savedPreview) {
      content.value = savedPreview
    } else {
      try {
        content.value = await getPageDraft<SupervisionPageContent>('supervision')
      } catch {
        // Première ouverture : aucune version n'existe encore.
        // On utilise le contenu initial pour permettre la première sauvegarde.
        content.value = JSON.parse(JSON.stringify(fallbackContent))
      }
    }

    await loadVersions()
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : "Impossible de charger l'éditeur."
  } finally {
    loading.value = false
  }
})

async function loadVersions() {
  loadingVersions.value = true

  try {
    versions.value = await getPageVersions('supervision')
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
    await savePageDraft('supervision', content.value)
    await loadVersions()

    successMessage.value = 'Brouillon enregistré avec succès.'
    success.value = true
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : "Une erreur est survenue pendant la sauvegarde."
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
    await savePageDraft('supervision', content.value)
    await publishPageDraft('supervision')
    await loadVersions()

    successMessage.value = 'Page Supervision publiée avec succès !'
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
    `Restaurer la version ${version.version_number} ?\n\nLe contenu actuel sera remplacé et une nouvelle version sera créée.`
  )

  if (!confirmed) return

  restoringVersionId.value = version.id
  error.value = null
  success.value = false

  try {
    await restorePageVersion('supervision', version.id)

    content.value = await getPageDraft<SupervisionPageContent>('supervision')

    await loadVersions()

    successMessage.value = `Version ${version.version_number} restaurée dans un nouveau brouillon.`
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

  setSupervisionPreview(content.value)
  router.push('/admin/pages/supervision/apercu')
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(date))
}

function addParagraph(items: string[]) {
  items.push('')
}

function removeParagraph(items: string[], index: number) {
  items.splice(index, 1)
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
          Modifier la page Supervision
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
                class="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50"
                @click="restoreVersion(version)"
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
            class="text-sm font-medium text-green-800 hover:text-green-950"
            @click="showAllVersions = !showAllVersions"
          >
            {{ showAllVersions ? 'Voir moins' : `Voir les ${versions.length - 2} anciennes versions` }}
          </button>
        </div>
      </section>

      <div v-if="loading" class="flex items-center gap-2 text-stone-500">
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
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <h2 class="text-xl font-semibold text-stone-800">
              Bannière principale
            </h2>
            <p class="mt-1 text-sm text-stone-500">
              Le premier contenu visible sur la page.
            </p>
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
            <textarea v-model="content.hero.description" rows="3" class="field-input" />
          </div>

          <div>
            <label class="field-label">Texte du bouton</label>
            <input v-model="content.hero.buttonLabel" class="field-input" />
          </div>
        </section>

        <!-- INTRODUCTION -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <h2 class="text-xl font-semibold text-stone-800">Introduction</h2>
            <p class="mt-1 text-sm text-stone-500">
              Présentation de l'intérêt de la supervision.
            </p>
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
                @click="removeParagraph(content.introduction.paragraphs, index)"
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
            @click="addParagraph(content.introduction.paragraphs)"
          >
            <Plus :size="15" />
            Ajouter un paragraphe
          </button>
        </section>

        <!-- DIMENSIONS -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <h2 class="text-xl font-semibold text-stone-800">
              Les deux dimensions
            </h2>
            <p class="mt-1 text-sm text-stone-500">
              Les deux aspects complémentaires de la supervision.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche de section</label>
            <input v-model="content.dimensions.eyebrow" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre de section</label>
            <input v-model="content.dimensions.title" class="field-input" />
          </div>

          <!-- DIMENSION ÉTHIQUE -->
          <div class="space-y-4 rounded-lg bg-rose-50/70 p-5">
            <h3 class="font-semibold text-stone-800">
              Exigence éthique
            </h3>

            <div>
              <label class="field-label">Titre</label>
              <input v-model="content.dimensions.ethical.title" class="field-input" />
            </div>

            <div
              v-for="(_, index) in content.dimensions.ethical.paragraphs"
              :key="`ethical-${index}`"
            >
              <div class="mb-2 flex items-center justify-between">
                <label class="field-label">Paragraphe {{ index + 1 }}</label>
                <button
                  type="button"
                  class="text-xs text-red-600"
                  @click="removeParagraph(content.dimensions.ethical.paragraphs, index)"
                >
                  Supprimer
                </button>
              </div>

              <textarea
                v-model="content.dimensions.ethical.paragraphs[index]"
                rows="4"
                class="field-input"
              />
            </div>

            <button
              type="button"
              class="add-button"
              @click="addParagraph(content.dimensions.ethical.paragraphs)"
            >
              <Plus :size="15" />
              Ajouter un paragraphe
            </button>
          </div>

          <!-- DIMENSION PERSONNELLE -->
          <div class="space-y-4 rounded-lg bg-sage/40 p-5">
            <h3 class="font-semibold text-stone-800">
              Santé personnelle
            </h3>

            <div>
              <label class="field-label">Titre</label>
              <input v-model="content.dimensions.personal.title" class="field-input" />
            </div>

            <div
              v-for="(_, index) in content.dimensions.personal.paragraphs"
              :key="`personal-${index}`"
            >
              <div class="mb-2 flex items-center justify-between">
                <label class="field-label">Paragraphe {{ index + 1 }}</label>
                <button
                  type="button"
                  class="text-xs text-red-600"
                  @click="removeParagraph(content.dimensions.personal.paragraphs, index)"
                >
                  Supprimer
                </button>
              </div>

              <textarea
                v-model="content.dimensions.personal.paragraphs[index]"
                rows="4"
                class="field-input"
              />
            </div>

            <button
              type="button"
              class="add-button"
              @click="addParagraph(content.dimensions.personal.paragraphs)"
            >
              <Plus :size="15" />
              Ajouter un paragraphe
            </button>
          </div>
        </section>

        <!-- SYNTHÈSE -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <h2 class="text-xl font-semibold text-stone-800">
              En quelques mots
            </h2>
            <p class="mt-1 text-sm text-stone-500">
              Le message de synthèse avant le bloc de contact.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input v-model="content.summary.eyebrow" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input v-model="content.summary.title" class="field-input" />
          </div>

          <div
            v-for="(_, index) in content.summary.paragraphs"
            :key="`summary-${index}`"
          >
            <div class="mb-2 flex items-center justify-between">
              <label class="field-label">Paragraphe {{ index + 1 }}</label>
              <button
                type="button"
                class="text-xs text-red-600"
                @click="removeParagraph(content.summary.paragraphs, index)"
              >
                Supprimer
              </button>
            </div>

            <textarea
              v-model="content.summary.paragraphs[index]"
              rows="4"
              class="field-input"
            />
          </div>

          <button
            type="button"
            class="add-button"
            @click="addParagraph(content.summary.paragraphs)"
          >
            <Plus :size="15" />
            Ajouter un paragraphe
          </button>
        </section>

        <!-- CONTACT -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <h2 class="text-xl font-semibold text-stone-800">
              Bloc de contact
            </h2>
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
            <label class="field-label">Texte du bouton</label>
            <input v-model="content.contact.buttonLabel" class="field-input" />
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
            class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 font-medium text-stone-700 hover:bg-stone-50"
            @click="previewDraft"
          >
            <Eye :size="18" />
            Prévisualiser
          </button>

          <button
            type="button"
            :disabled="publishing || saving"
            class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:opacity-50"
            @click="showPublishConfirmation = true"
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

  <!-- CONFIRMATION DE PUBLICATION -->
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
          Publier la page Supervision ?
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
            class="rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
            @click="showPublishConfirmation = false"
          >
            Annuler
          </button>

          <button
            type="button"
            :disabled="publishing || saving"
            class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-900 disabled:opacity-50"
            @click="publishDraft"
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
</style>

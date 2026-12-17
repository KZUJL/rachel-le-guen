
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  getPageDraft,
  getPageVersions,
  savePageDraft,
  restorePageVersion,
  publishPageDraft,
  type TrainingPageContent,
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
  getTrainingPreview,
  setTrainingPreview,
} from '../services/previewService'

const router = useRouter()
const slug = 'formation'

const fallbackContent: TrainingPageContent = {
  hero: {
    eyebrow: 'Transmettre et partager',
    title: 'Formations',
    titleHighlight: 'et transmission.',
    description:
      "J'interviens comme formatrice en constellations familiales systémiques à l'Institut Cassiopée et en Neuro Constellations d'Attachement.",
    calendarButtonLabel: 'Voir le calendrier',
    formationsButtonLabel: 'Découvrir les formations',
  },

  presentation: {
    eyebrow: 'La transmission',
    title: 'Les constellations familiales systémiques',
    paragraphs: [
      "Les formations que j'anime au sein de l'Institut Cassiopée abordent les constellations familiales systémiques, la psychogénéalogie et les dynamiques relationnelles.",
      "Plusieurs parcours permettent de découvrir cette approche, d'approfondir les compétences acquises et de développer sa pratique en groupe ou en individuel.",
    ],
    buttonLabel: "Découvrir l'Institut Cassiopée",
    buttonLink: 'https://www.cassiopee-formation.com/',
    highlight:
      "Un parcours de formation autour des constellations familiales, de la pratique en groupe à l'accompagnement individuel.",
    highlightSignature: 'Institut Cassiopée',
  },

  formations: {
    eyebrow: 'Les parcours',
    title: 'Les formations',
    description:
      "Découvrez les différents niveaux de formation que j'anime au sein de l'Institut Cassiopée.",
    items: [
      {
        number: '01',
        title: 'Constellations familiales en groupe',
        subtitle: 'Formation initiale',
        description:
          'Une formation consacrée à l’approche systémique des constellations familiales. Le programme aborde notamment le génosociogramme, la conduite de l’entretien, le choix des thématiques et les dynamiques familiales.',
        details: [
          'Stage CF1 : 4 jours',
          'Stage CF2 : 3 jours',
          'Pré-requis : baccalauréat ou équivalent',
        ],
        url: 'https://www.cassiopee-formation.com/formation-psychogenealogie/formation-constellation-familiale-systemique.php',
      },
      {
        number: '02',
        title: 'Perfectionnement en constellations familiales',
        subtitle: 'Approfondir sa pratique',
        description:
          'Un perfectionnement pour approfondir les compétences acquises en constellation familiale et élargir son champ de connaissances aux différents champs concentriques : familial, social, culturel et archétypal.',
        details: [
          'Formation de 3 jours',
          'Approfondissement des dynamiques relationnelles',
          'Pré-requis : avoir suivi la formation en constellations familiales en groupe',
        ],
        url: 'https://www.cassiopee-formation.com/formation-psychogenealogie/formation-perfectionnement-constellation-familiale.php',
      },
      {
        number: '03',
        title: 'Constellations familiales en individuel',
        subtitle: 'Développer sa pratique en relation duelle',
        description:
          'Cette formation permet de développer sa pratique en constellation individuelle à partir des acquis en constellation de groupe. Elle est centrée sur la posture phénoménologique, sans interprétation ni projection.',
        details: [
          'Formation de 2 jours',
          'Travail sans représentants',
          'Pré-requis : avoir suivi la formation en constellations familiales et le perfectionnement',
        ],
        url: 'https://www.cassiopee-formation.com/formation-psychogenealogie/formation-constellation-familiale-individuel.php',
      },
    ],
  },

  neuroConstellations: {
    eyebrow: 'Autre formation',
    title: 'Constellations systémiques',
    description:
      "Je propose également des formations en Neuro Constellations d'Attachement.",
    details: 'Dates et modalités à préciser.',
    buttonLabel: 'Demander des renseignements',
    buttonLink: '/contact',
  },

  agenda: {
    eyebrow: 'Agenda des formations',
    title: 'Prochaines dates',
    description:
      'Les prochaines dates de formation seront communiquées prochainement.',
    emptyTitle: 'Aucune formation planifiée pour le moment',
    emptyDescription:
      'Le calendrier sera mis à jour dès que de nouvelles dates seront programmées. Pour toute question ou pour obtenir des renseignements sur les formations, vous pouvez me contacter.',
    buttonLabel: 'Me contacter',
    buttonLink: '/contact',
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Une question sur une formation ?',
    description:
      "Pour toute demande concernant les formations, les Neuro Constellations d'Attachement ou les modalités d'accompagnement, vous pouvez me contacter.",
    buttonLabel: 'Me contacter',
    buttonLink: '/contact',
  },
}

const content = ref<TrainingPageContent | null>(null)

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
    const savedPreview = getTrainingPreview()

    if (savedPreview) {
      content.value = savedPreview
    } else {
      try {
        content.value =
          await getPageDraft<TrainingPageContent>(slug)
      } catch {
        // Première initialisation : aucun brouillon n'existe encore.
        content.value = structuredClone(fallbackContent)
      }
    }

    await loadVersions()
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : 'Impossible de charger le contenu.'
  } finally {
    loading.value = false
  }
})

async function loadVersions() {
  loadingVersions.value = true

  try {
    versions.value = await getPageVersions(slug)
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
    await savePageDraft(slug, content.value)
    await loadVersions()

    successMessage.value = 'Brouillon enregistré avec succès.'
    success.value = true
  } catch (err) {
    error.value = err instanceof Error
      ? err.message
      : "Une erreur est survenue pendant l'enregistrement."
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
    await savePageDraft(slug, content.value)
    await publishPageDraft(slug)
    await loadVersions()

    successMessage.value = 'Page Formation publiée avec succès !'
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
    await restorePageVersion(slug, version.id)
    content.value = await getPageDraft<TrainingPageContent>(slug)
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

  setTrainingPreview(content.value)
  router.push('/admin/pages/formation/apercu')
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(date))
}

function addFormation() {
  content.value?.formations.items.push({
    number: String(
      (content.value.formations.items.length + 1).toString().padStart(2, '0'),
    ),
    title: '',
    subtitle: '',
    description: '',
    details: [],
    url: '',
  })
}

function removeFormation(index: number) {
  content.value?.formations.items.splice(index, 1)
}

function addFormationDetail(index: number) {
  content.value?.formations.items[index]?.details.push('')
}

function removeFormationDetail(
  formationIndex: number,
  detailIndex: number,
) {
  content.value?.formations.items[formationIndex]?.details.splice(
    detailIndex,
    1,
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
          Modifier la page Formation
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
            <textarea v-model="content.hero.description" rows="4" class="field-input" />
          </div>

          <div>
            <label class="field-label">Texte du bouton calendrier</label>
            <input v-model="content.hero.calendarButtonLabel" class="field-input" />
          </div>

          <div>
            <label class="field-label">Texte du bouton formations</label>
            <input v-model="content.hero.formationsButtonLabel" class="field-input" />
          </div>
        </section>

        <!-- PRESENTATION -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <h2 class="text-xl font-semibold text-stone-800">
              Présentation
            </h2>
            <p class="mt-1 text-sm text-stone-500">
              Présentation de la transmission et de l'Institut Cassiopée.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input v-model="content.presentation.eyebrow" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input v-model="content.presentation.title" class="field-input" />
          </div>

          <div
            v-for="(_, index) in content.presentation.paragraphs"
            :key="`presentation-${index}`"
          >
            <div class="mb-2 flex items-center justify-between">
              <label class="field-label">Paragraphe {{ index + 1 }}</label>
              <button
                type="button"
                class="text-xs text-red-600"
                @click="content.presentation.paragraphs.splice(index, 1)"
              >
                Supprimer
              </button>
            </div>

            <textarea
              v-model="content.presentation.paragraphs[index]"
              rows="3"
              class="field-input"
            />
          </div>

          <button
            type="button"
            class="add-button"
            @click="content.presentation.paragraphs.push('')"
          >
            <Plus :size="15" />
            Ajouter un paragraphe
          </button>

          <div>
            <label class="field-label">Texte du lien Institut Cassiopée</label>
            <input v-model="content.presentation.buttonLabel" class="field-input" />
          </div>

          <div>
            <label class="field-label">Lien Institut Cassiopée</label>
            <input v-model="content.presentation.buttonLink" class="field-input" />
          </div>

          <div>
            <label class="field-label">Texte de l'encart</label>
            <textarea v-model="content.presentation.highlight" rows="4" class="field-input" />
          </div>

          <div>
            <label class="field-label">Signature de l'encart</label>
            <input v-model="content.presentation.highlightSignature" class="field-input" />
          </div>
        </section>

        <!-- FORMATIONS -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <h2 class="text-xl font-semibold text-stone-800">
              Les parcours de formation
            </h2>
            <p class="mt-1 text-sm text-stone-500">
              Gérez les formations présentées sur la page.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input v-model="content.formations.eyebrow" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input v-model="content.formations.title" class="field-input" />
          </div>

          <div>
            <label class="field-label">Description</label>
            <textarea v-model="content.formations.description" rows="3" class="field-input" />
          </div>

          <div
            v-for="(formation, index) in content.formations.items"
            :key="`formation-${index}`"
            class="space-y-4 rounded-lg border border-stone-200 bg-stone-50 p-5"
          >
            <div class="flex items-center justify-between gap-3">
              <h3 class="font-semibold text-stone-800">
                Formation {{ index + 1 }}
              </h3>

              <button
                type="button"
                class="text-xs text-red-600"
                @click="removeFormation(index)"
              >
                Supprimer la formation
              </button>
            </div>

            <div>
              <label class="field-label">Numéro</label>
              <input v-model="formation.number" class="field-input" />
            </div>

            <div>
              <label class="field-label">Titre</label>
              <input v-model="formation.title" class="field-input" />
            </div>

            <div>
              <label class="field-label">Sous-titre</label>
              <input v-model="formation.subtitle" class="field-input" />
            </div>

            <div>
              <label class="field-label">Description</label>
              <textarea v-model="formation.description" rows="4" class="field-input" />
            </div>

            <div class="space-y-3">
              <label class="field-label">Détails et prérequis</label>

              <div
                v-for="(_, detailIndex) in formation.details"
                :key="`formation-${index}-detail-${detailIndex}`"
                class="flex gap-2"
              >
                <input
                  v-model="formation.details[detailIndex]"
                  class="field-input"
                  :aria-label="`Détail ${detailIndex + 1}`"
                />

                <button
                  type="button"
                  class="icon-delete"
                  aria-label="Supprimer le détail"
                  @click="removeFormationDetail(index, detailIndex)"
                >
                  <Trash2 :size="16" />
                </button>
              </div>

              <button
                type="button"
                class="add-button"
                @click="addFormationDetail(index)"
              >
                <Plus :size="15" />
                Ajouter un détail
              </button>
            </div>

            <div>
              <label class="field-label">Lien vers le programme et l'inscription</label>
              <input v-model="formation.url" class="field-input" />
            </div>
          </div>

          <button
            type="button"
            class="add-button"
            @click="addFormation"
          >
            <Plus :size="15" />
            Ajouter une formation
          </button>
        </section>

        <!-- NEURO CONSTELLATIONS -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <h2 class="text-xl font-semibold text-stone-800">
              Neuro Constellations
            </h2>
            <p class="mt-1 text-sm text-stone-500">
              Bloc complémentaire consacré aux Neuro Constellations d'Attachement.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input v-model="content.neuroConstellations.eyebrow" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input v-model="content.neuroConstellations.title" class="field-input" />
          </div>

          <div>
            <label class="field-label">Description</label>
            <textarea v-model="content.neuroConstellations.description" rows="3" class="field-input" />
          </div>

          <div>
            <label class="field-label">Informations complémentaires</label>
            <textarea v-model="content.neuroConstellations.details" rows="2" class="field-input" />
          </div>

          <div>
            <label class="field-label">Texte du bouton</label>
            <input v-model="content.neuroConstellations.buttonLabel" class="field-input" />
          </div>

          <!-- <div>
            <label class="field-label">Destination du bouton</label>
            <input v-model="content.neuroConstellations.buttonLink" class="field-input" />
          </div> -->
        </section>

        <!-- AGENDA -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div>
            <h2 class="text-xl font-semibold text-stone-800">
              Calendrier des formations
            </h2>
            <p class="mt-1 text-sm text-stone-500">
              Gérez les textes affichés dans la section calendrier.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input v-model="content.agenda.eyebrow" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input v-model="content.agenda.title" class="field-input" />
          </div>

          <div>
            <label class="field-label">Description</label>
            <textarea v-model="content.agenda.description" rows="3" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre si aucune formation n'est planifiée</label>
            <input v-model="content.agenda.emptyTitle" class="field-input" />
          </div>

          <div>
            <label class="field-label">Message si aucune formation n'est planifiée</label>
            <textarea v-model="content.agenda.emptyDescription" rows="4" class="field-input" />
          </div>

          <div>
            <label class="field-label">Texte du bouton</label>
            <input v-model="content.agenda.buttonLabel" class="field-input" />
          </div>

          <!-- <div>
            <label class="field-label">Destination du bouton</label>
            <input v-model="content.agenda.buttonLink" class="field-input" />
          </div> -->
        </section>

        <!-- CONTACT -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <h2 class="text-xl font-semibold text-stone-800">
            Bloc de contact
          </h2>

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

          <!-- <div>
            <label class="field-label">Destination du bouton</label>
            <input v-model="content.contact.buttonLink" class="field-input" />
          </div> -->
        </section>

        <!-- ACTIONS -->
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
          Publier la page Formation ?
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


<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  getPageDraft,
  getPageVersions,
  savePageDraft,
  restorePageVersion,
  publishPageDraft,
  type AboutPageContent,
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
  getAboutPreview,
  setAboutPreview,
} from '../services/previewService'

const router = useRouter()

const content = ref<AboutPageContent | null>(null)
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
    const savedPreview = getAboutPreview()

    content.value =
      savedPreview ?? await getPageDraft<AboutPageContent>('a-propos')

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
    versions.value = await getPageVersions('a-propos')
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
    await savePageDraft('a-propos', content.value)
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
    await savePageDraft('a-propos', content.value)
    await publishPageDraft('a-propos')
    await loadVersions()

    successMessage.value = 'Page À propos publiée avec succès !'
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
    await restorePageVersion('a-propos', version.id)

    content.value = await getPageDraft<AboutPageContent>('a-propos')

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

  setAboutPreview(content.value)
  router.push('/admin/pages/a-propos/apercu')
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

function addJourneyActivity() {
  content.value?.journey.activities.push({
    title: '',
    paragraphs: [''],
  })
}

function addJourneyParagraph(index: number) {
  content.value?.journey.activities[index]?.paragraphs.push('')
}

function addEthicsItem() {
  content.value?.ethics.items.push({
    title: '',
    description: '',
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
          Modifier la page À propos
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
                {{
                  restoringVersionId === version.id
                    ? 'Restauration...'
                    : 'Restaurer'
                }}
              </button>
            </div>
          </div>
        </div>

        <p v-else class="text-sm text-stone-500">
          Aucune version enregistrée.
        </p>

        <div
          v-if="versions.length > 2"
          class="mt-5 border-t border-stone-100 pt-4"
        >
          <button
            type="button"
            class="text-sm font-medium text-green-800 hover:text-green-950"
            @click="showAllVersions = !showAllVersions"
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
            <textarea
              v-model="content.hero.description"
              rows="4"
              class="field-input"
            />
          </div>
        </section>

        <!-- PRESENTATION -->
        <section class="editor-section">
          <div>
            <h2 class="section-title">Présentation</h2>
            <p class="section-description">
              Présentation personnelle et approche de Rachel.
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
                @click="removeString(content.presentation.paragraphs, index)"
              >
                Supprimer
              </button>
            </div>

            <textarea
              v-model="content.presentation.paragraphs[index]"
              rows="4"
              class="field-input"
            />
          </div>

          <button
            type="button"
            class="add-button"
            @click="addString(content.presentation.paragraphs)"
          >
            <Plus :size="15" />
            Ajouter un paragraphe
          </button>

          <div>
            <label class="field-label">Signature</label>
            <input v-model="content.presentation.signature" class="field-input" />
          </div>

          <div>
            <label class="field-label">Auteur de la signature</label>
            <input
              v-model="content.presentation.signatureAuthor"
              class="field-input"
            />
          </div>
        </section>

        <!-- PARCOURS -->
        <section class="editor-section">
          <div>
            <h2 class="section-title">Parcours et transmission</h2>
            <p class="section-description">
              Les différentes activités et expériences de Rachel.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input v-model="content.journey.eyebrow" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input v-model="content.journey.title" class="field-input" />
          </div>

          <div>
            <label class="field-label">Description</label>
            <textarea
              v-model="content.journey.description"
              rows="3"
              class="field-input"
            />
          </div>

          <div
            v-for="(activity, index) in content.journey.activities"
            :key="`activity-${index}`"
            class="item-card"
          >
            <div class="flex items-center justify-between">
              <h3 class="font-medium text-stone-700">
                Activité {{ index + 1 }}
              </h3>

              <button
                type="button"
                class="text-xs text-red-600"
                @click="content.journey.activities.splice(index, 1)"
              >
                Supprimer
              </button>
            </div>

            <div>
              <label class="field-label">Titre</label>
              <input v-model="activity.title" class="field-input" />
            </div>

            <div
              v-for="(_, paragraphIndex) in activity.paragraphs"
              :key="`activity-${index}-paragraph-${paragraphIndex}`"
            >
              <div class="mb-2 flex items-center justify-between">
                <label class="field-label">
                  Paragraphe {{ paragraphIndex + 1 }}
                </label>

                <button
                  type="button"
                  class="text-xs text-red-600"
                  @click="removeString(activity.paragraphs, paragraphIndex)"
                >
                  Supprimer
                </button>
              </div>

              <textarea
                v-model="activity.paragraphs[paragraphIndex]"
                rows="3"
                class="field-input"
              />
            </div>

            <button
              type="button"
              class="add-button"
              @click="addJourneyParagraph(index)"
            >
              <Plus :size="15" />
              Ajouter un paragraphe
            </button>
          </div>

          <button
            type="button"
            class="add-button"
            @click="addJourneyActivity"
          >
            <Plus :size="15" />
            Ajouter une activité
          </button>
        </section>

        <!-- APPROCHES -->
        <section class="editor-section">
          <div>
            <h2 class="section-title">Les approches</h2>
            <p class="section-description">
              Les différentes approches et méthodes utilisées.
            </p>
          </div>

          <div>
            <label class="field-label">Titre de la section</label>
            <input v-model="content.approaches.title" class="field-input" />
          </div>

          <div
            v-for="(_, index) in content.approaches.items"
            :key="`approach-${index}`"
            class="flex gap-2"
          >
            <input
              v-model="content.approaches.items[index]"
              class="field-input"
              :aria-label="`Approche ${index + 1}`"
            />

            <button
              type="button"
              class="icon-delete"
              aria-label="Supprimer l'approche"
              @click="removeString(content.approaches.items, index)"
            >
              <Trash2 :size="16" />
            </button>
          </div>

          <button
            type="button"
            class="add-button"
            @click="addString(content.approaches.items)"
          >
            <Plus :size="15" />
            Ajouter une approche
          </button>
        </section>

        <!-- SECURITE -->
        <section class="editor-section">
          <div>
            <h2 class="section-title">Une expérience incarnée</h2>
            <p class="section-description">
              Le rapport à la sécurité intérieure.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input v-model="content.security.eyebrow" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input v-model="content.security.title" class="field-input" />
          </div>

          <div
            v-for="(_, index) in content.security.paragraphs"
            :key="`security-${index}`"
          >
            <div class="mb-2 flex items-center justify-between">
              <label class="field-label">Paragraphe {{ index + 1 }}</label>

              <button
                type="button"
                class="text-xs text-red-600"
                @click="removeString(content.security.paragraphs, index)"
              >
                Supprimer
              </button>
            </div>

            <textarea
              v-model="content.security.paragraphs[index]"
              rows="4"
              class="field-input"
            />
          </div>

          <button
            type="button"
            class="add-button"
            @click="addString(content.security.paragraphs)"
          >
            <Plus :size="15" />
            Ajouter un paragraphe
          </button>

          <div>
            <label class="field-label">Citation</label>
            <textarea
              v-model="content.security.quote"
              rows="3"
              class="field-input"
            />
          </div>

          <div>
            <label class="field-label">Légende de la citation</label>
            <input
              v-model="content.security.quoteCaption"
              class="field-input"
            />
          </div>
        </section>

        <!-- ETHIQUE -->
        <section class="editor-section">
          <div>
            <h2 class="section-title">Le cadre de l'accompagnement</h2>
            <p class="section-description">
              Les principes et engagements de l'accompagnement.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input v-model="content.ethics.eyebrow" class="field-input" />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input v-model="content.ethics.title" class="field-input" />
          </div>

          <div>
            <label class="field-label">Description</label>
            <textarea
              v-model="content.ethics.description"
              rows="3"
              class="field-input"
            />
          </div>

          <div
            v-for="(item, index) in content.ethics.items"
            :key="`ethics-${index}`"
            class="item-card"
          >
            <div class="flex items-center justify-between">
              <h3 class="font-medium text-stone-700">
                Principe {{ index + 1 }}
              </h3>

              <button
                type="button"
                class="text-xs text-red-600"
                @click="content.ethics.items.splice(index, 1)"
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
              <textarea
                v-model="item.description"
                rows="3"
                class="field-input"
              />
            </div>
          </div>

          <button
            type="button"
            class="add-button"
            @click="addEthicsItem"
          >
            <Plus :size="15" />
            Ajouter un principe
          </button>

          <div>
            <label class="field-label">Texte de conclusion</label>
            <textarea
              v-model="content.ethics.closing"
              rows="3"
              class="field-input"
            />
          </div>
        </section>

        <!-- CONTACT -->
        <section class="editor-section">
          <div>
            <h2 class="section-title">Bloc de contact</h2>
            <p class="section-description">
              Le dernier appel à l'action de la page.
            </p>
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
            <textarea
              v-model="content.contact.description"
              rows="3"
              class="field-input"
            />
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

        <!-- MESSAGES ET ACTIONS -->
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
          Publier la page À propos ?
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

.item-card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-radius: 0.5rem;
  background: #fafaf9;
  padding: 1.25rem;
}

.add-button {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  align-self: flex-start;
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

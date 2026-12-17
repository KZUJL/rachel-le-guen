
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  getPageDraft,
  getPageVersions,
  savePageDraft,
  restorePageVersion,
  publishPageDraft,
  type ResourcesPageContent,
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
  Star,
} from 'lucide-vue-next'
import {
  getResourcesPreview,
  setResourcesPreview,
} from '../services/previewService'

const router = useRouter()

const content = ref<ResourcesPageContent | null>(null)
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

const categories = ['Livre', 'Article', 'Podcast', 'Vidéo'] as const

const topics = [
  'Systémie',
  'Transgénérationnel',
  'Trauma',
  'Dissociation',
  'Attachement',
] as const

onMounted(async () => {
  try {
    const savedPreview = getResourcesPreview()

    content.value =
      savedPreview ?? await getPageDraft<ResourcesPageContent>('ressources')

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
    versions.value = await getPageVersions('ressources')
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
    await savePageDraft('ressources', content.value)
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
    await savePageDraft('ressources', content.value)
    await publishPageDraft('ressources')
    await loadVersions()

    successMessage.value = 'Page Ressources publiée avec succès !'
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
    await restorePageVersion('ressources', version.id)

    content.value = await getPageDraft<ResourcesPageContent>('ressources')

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

  setResourcesPreview(content.value)
  router.push('/admin/pages/ressources/apercu')
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('fr-FR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(new Date(date))
}

function addResource() {
  if (!content.value) return

  const resources = content.value.library.resources

  const nextId = resources.length
    ? Math.max(...resources.map(resource => resource.id)) + 1
    : 1

  resources.push({
    id: nextId,
    title: '',
    author: '',
    category: 'Livre',
    description: '',
    topics: [],
    link: '',
    image: '',
  })
}

function removeResource(index: number) {
  if (!content.value) return

  const resource = content.value.library.resources[index]

  if (!resource) return

  const confirmed = window.confirm(
    `Supprimer la ressource « ${resource.title || 'Sans titre'} » ?`,
  )

  if (!confirmed) return

  if (content.value.featured.resourceId === resource.id) {
    content.value.featured.resourceId = null
  }

  content.value.library.resources.splice(index, 1)
}

function moveFeaturedResource(resourceId: number | null) {
  if (!content.value) return

  content.value.featured.resourceId = resourceId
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
          Modifier la page Ressources
        </h1>

        <p class="mt-2 text-stone-500">
          Gérez les textes, les ressources et le coup de cœur de Rachel.
          Les modifications restent en brouillon jusqu'à leur publication.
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

        <!-- INTRODUCTION -->
        <section class="editor-section">
          <div>
            <h2 class="section-title">Introduction</h2>
            <p class="section-description">
              Le texte de présentation de la bibliothèque.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input
              v-model="content.introduction.eyebrow"
              class="field-input"
            />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input
              v-model="content.introduction.title"
              class="field-input"
            />
          </div>

          <div>
            <label class="field-label">Description</label>
            <textarea
              v-model="content.introduction.description"
              rows="4"
              class="field-input"
            />
          </div>
        </section>

        <!-- COUP DE COEUR -->
        <section class="editor-section">
          <div>
            <div class="flex items-center gap-2">
              <Star :size="20" class="text-amber-600" />
              <h2 class="section-title">Le coup de cœur de Rachel</h2>
            </div>

            <p class="section-description">
              Choisissez la ressource mise en avant dans cette section.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche</label>
            <input
              v-model="content.featured.eyebrow"
              class="field-input"
            />
          </div>

          <div>
            <label class="field-label">Titre de la section</label>
            <input
              v-model="content.featured.title"
              class="field-input"
            />
          </div>

          <div>
            <label class="field-label">Description</label>
            <textarea
              v-model="content.featured.description"
              rows="4"
              class="field-input"
            />
          </div>

          <div>
            <label class="field-label">Note complémentaire</label>
            <textarea
              v-model="content.featured.note"
              rows="3"
              class="field-input"
            />
          </div>

          <div>
            <label class="field-label">Ressource mise en avant</label>

            <select
              class="field-input"
              :value="content.featured.resourceId ?? ''"
              @change="moveFeaturedResource(
                ($event.target as HTMLSelectElement).value
                  ? Number(($event.target as HTMLSelectElement).value)
                  : null
              )"
            >
              <option value="">
                Aucune ressource sélectionnée
              </option>

              <option
                v-for="resource in content.library.resources"
                :key="resource.id"
                :value="resource.id"
              >
                {{ resource.title || `Ressource ${resource.id}` }}
              </option>
            </select>

            <p class="mt-2 text-xs text-stone-500">
              La ressource sélectionnée sera utilisée dans le bloc coup de cœur.
            </p>
          </div>
        </section>

        <!-- BIBLIOTHEQUE -->
        <section class="editor-section">
          <div>
            <h2 class="section-title">Bibliothèque de ressources</h2>
            <p class="section-description">
              Gérez les livres, articles, podcasts et vidéos affichés sur la page.
            </p>
          </div>

          <div>
            <label class="field-label">Accroche de la section</label>
            <input
              v-model="content.library.eyebrow"
              class="field-input"
            />
          </div>

          <div>
            <label class="field-label">Titre de la section</label>
            <input
              v-model="content.library.title"
              class="field-input"
            />
          </div>

          <div class="border-t border-stone-200 pt-5">
            <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 class="font-semibold text-stone-800">
                  Les ressources
                </h3>
                <p class="text-sm text-stone-500">
                  {{ content.library.resources.length }} ressource(s)
                </p>
              </div>

              <button
                type="button"
                class="add-button"
                @click="addResource"
              >
                <Plus :size="15" />
                Ajouter une ressource
              </button>
            </div>

            <div
              v-if="!content.library.resources.length"
              class="rounded-lg border border-dashed border-stone-300 p-6 text-center text-sm text-stone-500"
            >
              Aucune ressource pour le moment.
            </div>

            <div class="space-y-5">
              <article
                v-for="(resource, index) in content.library.resources"
                :key="resource.id"
                class="item-card"
              >
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 class="font-semibold text-stone-800">
                      Ressource {{ index + 1 }}
                    </h3>

                    <p class="text-xs text-stone-500">
                      Identifiant : {{ resource.id }}
                    </p>
                  </div>

                  <div class="flex items-center gap-2">
                    <span
                      v-if="content.featured.resourceId === resource.id"
                      class="flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800"
                    >
                      <Star :size="13" />
                      Coup de cœur
                    </span>

                    <button
                      type="button"
                      class="icon-delete"
                      aria-label="Supprimer la ressource"
                      @click="removeResource(index)"
                    >
                      <Trash2 :size="16" />
                    </button>
                  </div>
                </div>

                <div>
                  <label class="field-label">Titre</label>
                  <input
                    v-model="resource.title"
                    class="field-input"
                    placeholder="Titre de la ressource"
                  />
                </div>

                <div>
                  <label class="field-label">Auteur</label>
                  <input
                    v-model="resource.author"
                    class="field-input"
                    placeholder="Auteur ou intervenant"
                  />
                </div>

                <div>
                  <label class="field-label">Catégorie</label>
                  <select
                    v-model="resource.category"
                    class="field-input"
                  >
                    <option
                      v-for="category in categories"
                      :key="category"
                      :value="category"
                    >
                      {{ category }}
                    </option>
                  </select>
                </div>

                <div>
                  <label class="field-label">Description</label>
                  <textarea
                    v-model="resource.description"
                    rows="4"
                    class="field-input"
                    placeholder="Description de la ressource"
                  />
                </div>

                <div>
                  <label class="field-label">Thèmes associés</label>

                  <div class="flex flex-wrap gap-2">
                    <label
                      v-for="topic in topics"
                      :key="topic"
                      class="flex cursor-pointer items-center gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-700 hover:bg-stone-50"
                    >
                      <input
                        v-model="resource.topics"
                        type="checkbox"
                        :value="topic"
                        class="accent-green-800"
                      />
                      {{ topic }}
                    </label>
                  </div>
                </div>

                <div>
                  <label class="field-label">Lien externe</label>
                  <input
                    v-model="resource.link"
                    type="url"
                    class="field-input"
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label class="field-label">URL de l'image</label>
                  <input
                    v-model="resource.image"
                    type="url"
                    class="field-input"
                    placeholder="https://..."
                  />
                </div>

                <div
                  v-if="resource.image"
                  class="rounded-lg border border-stone-200 bg-white p-3"
                >
                  <p class="mb-2 text-xs font-medium text-stone-500">
                    Aperçu de l'image
                  </p>

                  <img
                    :src="resource.image"
                    :alt="resource.title || 'Aperçu de la ressource'"
                    class="max-h-48 rounded-lg object-contain"
                    @error="($event.target as HTMLImageElement).style.display = 'none'"
                  />
                </div>
              </article>
            </div>

            <button
              type="button"
              class="add-button mt-5"
              @click="addResource"
            >
              <Plus :size="15" />
              Ajouter une ressource
            </button>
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
            <input
              v-model="content.contact.eyebrow"
              class="field-input"
            />
          </div>

          <div>
            <label class="field-label">Titre</label>
            <input
              v-model="content.contact.title"
              class="field-input"
            />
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
            <input
              v-model="content.contact.buttonLabel"
              class="field-input"
            />
          </div>

          <!-- <div>
            <label class="field-label">Lien du bouton</label>
            <input
              v-model="content.contact.buttonLink"
              class="field-input"
              placeholder="/contact"
            />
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
          Publier la page Ressources ?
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
  border: 1px solid #e7e5e4;
  border-radius: 0.75rem;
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

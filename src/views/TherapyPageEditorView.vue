<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  getPageDraft,
  getPageVersions,
  savePageDraft,
  restorePageVersion,
  publishPageDraft,
  type TherapyPageContent,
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
import { getTherapyPreview, setTherapyPreview } from '../services/previewService'

const router = useRouter()
const content = ref<TherapyPageContent | null>(null)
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
    const savedPreview = getTherapyPreview()
    content.value = savedPreview ?? await getPageDraft<TherapyPageContent>('therapie')
    await loadVersions()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Impossible de charger le brouillon.'
  } finally {
    loading.value = false
  }
})

async function loadVersions() {
  loadingVersions.value = true
  try {
    versions.value = await getPageVersions('therapie')
  } catch (err) {
    error.value = err instanceof Error ? err.message : "Impossible de charger l'historique."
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
    await savePageDraft('therapie', content.value)
    await loadVersions()
    successMessage.value = 'Brouillon enregistré avec succès.'
    success.value = true
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Une erreur est survenue pendant la sauvegarde.'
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
    await savePageDraft('therapie', content.value)
    await publishPageDraft('therapie')
    await loadVersions()
    successMessage.value = 'Page Thérapie publiée avec succès !'
    success.value = true
    showPublishConfirmation.value = false
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Impossible de publier la page.'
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
    await restorePageVersion('therapie', version.id)
    content.value = await getPageDraft<TherapyPageContent>('therapie')
    await loadVersions()
    successMessage.value = `Version ${version.version_number} restaurée dans un nouveau brouillon.`
    success.value = true
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Impossible de restaurer cette version.'
  } finally {
    restoringVersionId.value = null
  }
}

function previewDraft() {
  if (!content.value) return
  setTherapyPreview(content.value)
  router.push('/admin/pages/therapie/apercu')
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(date))
}

function addString(items: string[]) { items.push('') }
function removeString(items: string[], index: number) { items.splice(index, 1) }
function addParagraph() { content.value?.formats.individual.paragraphs.push('') }
function addTool() { content.value?.formats.individual.tools.push('') }
function addBenefit() { content.value?.formats.group.benefits.push('') }
function addModality() { content.value?.modalities.items.push({ title: '', description: '' }) }
function addAgendaGroup() { content.value?.agenda.groups.push({ name: '', schedule: '', dates: [] }) }
function addAgendaDate(index: number) { content.value?.agenda.groups[index]?.dates.push('') }
</script>

<template>
  <main class="min-h-screen bg-stone-50 p-6 md:p-8">
    <div class="mx-auto max-w-4xl">
      <button type="button" class="mb-6 flex items-center gap-2 text-sm text-stone-500 transition hover:text-stone-800" @click="router.push('/admin/pages')">
        <ArrowLeft :size="17" /> Retour aux pages
      </button>

      <header class="mb-8">
        <p class="text-sm font-medium uppercase tracking-widest text-green-700">Administration</p>
        <h1 class="mt-2 text-3xl font-semibold text-stone-800">Modifier la page Thérapie</h1>
        <p class="mt-2 text-stone-500">Les modifications sont enregistrées en brouillon jusqu'à leur publication.</p>
      </header>

      <section class="mb-8 rounded-xl border border-stone-200 bg-white p-6">
        <div class="mb-5">
          <h2 class="text-xl font-semibold text-stone-800">Historique des versions</h2>
          <p class="mt-1 text-sm text-stone-500">Retrouvez les différentes sauvegardes de cette page.</p>
        </div>
        <div v-if="loadingVersions" class="text-sm text-stone-500">Chargement de l'historique...</div>
        <div v-else-if="versions.length" class="divide-y divide-stone-100">
          <div v-for="version in (showAllVersions ? versions : versions.slice(0, 2))" :key="version.id" class="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0 last:pb-0">
            <div>
              <p class="font-medium text-stone-800">Version {{ version.version_number }}</p>
              <p class="mt-1 text-sm text-stone-500">{{ formatDate(version.created_at) }}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <span v-if="version.is_draft" class="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">Brouillon actuel</span>
              <span v-if="version.is_published" class="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">Publiée</span>
              <span v-if="!version.is_draft && !version.is_published" class="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600">Ancienne version</span>
              <button v-if="!version.is_draft" type="button" :disabled="restoringVersionId !== null" @click="restoreVersion(version)" class="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50">
                {{ restoringVersionId === version.id ? 'Restauration...' : 'Restaurer' }}
              </button>
            </div>
          </div>
        </div>
        <p v-else class="text-sm text-stone-500">Aucune version enregistrée.</p>
        <div v-if="versions.length > 2" class="mt-5 border-t border-stone-100 pt-4">
          <button type="button" @click="showAllVersions = !showAllVersions" class="text-sm font-medium text-green-800 hover:text-green-950">
            {{ showAllVersions ? 'Voir moins' : `Voir les ${versions.length - 2} anciennes versions` }}
          </button>
        </div>
      </section>

      <div v-if="loading" class="flex items-center gap-2 text-stone-500"><LoaderCircle :size="18" class="animate-spin" /> Chargement du contenu...</div>
      <div v-else-if="error && !content" class="rounded-lg bg-red-50 p-4 text-red-700">{{ error }}</div>

      <form v-else-if="content" class="space-y-8" @submit.prevent="saveDraft">
        <!-- HERO -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div><h2 class="text-xl font-semibold text-stone-800">Bannière principale</h2><p class="mt-1 text-sm text-stone-500">Le premier contenu visible sur la page.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.hero.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre principal</label><input v-model="content.hero.title" class="field-input" /></div>
          <div><label class="field-label">Titre mis en évidence</label><input v-model="content.hero.titleHighlight" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.hero.description" rows="4" class="field-input" /></div>
          <div><label class="field-label">Texte du bouton individuel</label><input v-model="content.hero.individualButtonLabel" class="field-input" /></div>
          <div><label class="field-label">Texte du bouton groupe</label><input v-model="content.hero.groupButtonLabel" class="field-input" /></div>
        </section>

        <!-- FORMATS -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div><h2 class="text-xl font-semibold text-stone-800">Les espaces d'accompagnement</h2><p class="mt-1 text-sm text-stone-500">Présentation des accompagnements individuel et collectif.</p></div>
          <div><label class="field-label">Accroche de section</label><input v-model="content.formats.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre de section</label><input v-model="content.formats.title" class="field-input" /></div>
          <div><label class="field-label">Description de section</label><textarea v-model="content.formats.description" rows="3" class="field-input" /></div>

          <div class="space-y-4 rounded-lg bg-rose-50/70 p-5">
            <h3 class="font-semibold text-stone-800">Accompagnement individuel</h3>
            <div><label class="field-label">Accroche</label><input v-model="content.formats.individual.eyebrow" class="field-input" /></div>
            <div><label class="field-label">Titre</label><input v-model="content.formats.individual.title" class="field-input" /></div>
            <div v-for="(_, index) in content.formats.individual.paragraphs" :key="`individual-p-${index}`">
              <div class="mb-2 flex items-center justify-between"><label class="field-label">Paragraphe {{ index + 1 }}</label><button type="button" class="text-xs text-red-600" @click="removeString(content.formats.individual.paragraphs, index)">Supprimer</button></div>
              <textarea v-model="content.formats.individual.paragraphs[index]" rows="3" class="field-input" />
            </div>
            <button type="button" class="add-button" @click="addParagraph"><Plus :size="15" /> Ajouter un paragraphe</button>
            <div><label class="field-label">Titre de la liste des outils</label><input v-model="content.formats.individual.toolsTitle" class="field-input" /></div>
            <div v-for="(_, index) in content.formats.individual.tools" :key="`tool-${index}`" class="flex gap-2">
              <input v-model="content.formats.individual.tools[index]" class="field-input" :aria-label="`Outil ${index + 1}`" />
              <button type="button" class="icon-delete" aria-label="Supprimer l'outil" @click="removeString(content.formats.individual.tools, index)"><Trash2 :size="16" /></button>
            </div>
            <button type="button" class="add-button" @click="addTool"><Plus :size="15" /> Ajouter un outil</button>
            <div><label class="field-label">Durée</label><input v-model="content.formats.individual.duration" class="field-input" /></div>
            <div><label class="field-label">Texte du bouton</label><input v-model="content.formats.individual.buttonLabel" class="field-input" /></div>
            <!-- <div><label class="field-label">Destination du bouton</label><input v-model="content.formats.individual.buttonLink" class="field-input" /></div> -->
          </div>

          <div class="space-y-4 rounded-lg bg-sage/40 p-5">
            <h3 class="font-semibold text-stone-800">Thérapie de groupe</h3>
            <div><label class="field-label">Accroche</label><input v-model="content.formats.group.eyebrow" class="field-input" /></div>
            <div><label class="field-label">Titre</label><input v-model="content.formats.group.title" class="field-input" /></div>
            <div><label class="field-label">Description</label><textarea v-model="content.formats.group.description" rows="4" class="field-input" /></div>
            <div><label class="field-label">Titre de la liste des bénéfices</label><input v-model="content.formats.group.benefitsTitle" class="field-input" /></div>
            <div v-for="(_, index) in content.formats.group.benefits" :key="`benefit-${index}`" class="flex gap-2">
              <input v-model="content.formats.group.benefits[index]" class="field-input" :aria-label="`Bénéfice ${index + 1}`" />
              <button type="button" class="icon-delete" aria-label="Supprimer le bénéfice" @click="removeString(content.formats.group.benefits, index)"><Trash2 :size="16" /></button>
            </div>
            <button type="button" class="add-button" @click="addBenefit"><Plus :size="15" /> Ajouter un bénéfice</button>
            <div><label class="field-label">Fréquence / durée</label><input v-model="content.formats.group.schedule" class="field-input" /></div>
            <div><label class="field-label">Texte du bouton</label><input v-model="content.formats.group.buttonLabel" class="field-input" /></div>
            <!-- <div><label class="field-label">Destination du bouton</label><input v-model="content.formats.group.buttonLink" class="field-input" /></div> -->
          </div>
        </section>

        <!-- MODALITIES -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div><h2 class="text-xl font-semibold text-stone-800">Les modalités</h2><p class="mt-1 text-sm text-stone-500">Les différents cadres possibles pour l'accompagnement.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.modalities.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.modalities.title" class="field-input" /></div>
          <div v-for="(item, index) in content.modalities.items" :key="`modality-${index}`" class="space-y-3 rounded-lg bg-stone-50 p-4">
            <div class="flex items-center justify-between"><h3 class="font-medium text-stone-700">Modalité {{ index + 1 }}</h3><button type="button" class="text-xs text-red-600" @click="content.modalities.items.splice(index, 1)">Supprimer</button></div>
            <div><label class="field-label">Titre</label><input v-model="item.title" class="field-input" /></div>
            <div><label class="field-label">Description</label><textarea v-model="item.description" rows="3" class="field-input" /></div>
          </div>
          <button type="button" class="add-button" @click="addModality"><Plus :size="15" /> Ajouter une modalité</button>
        </section>

        <!-- FIRST SESSION -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div><h2 class="text-xl font-semibold text-stone-800">Déroulement d'une première séance</h2><p class="mt-1 text-sm text-stone-500">Présentation de la première rencontre.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.firstSession.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.firstSession.title" class="field-input" /></div>
          <div v-for="(_, index) in content.firstSession.paragraphs" :key="`session-p-${index}`">
            <div class="mb-2 flex items-center justify-between"><label class="field-label">Paragraphe {{ index + 1 }}</label><button type="button" class="text-xs text-red-600" @click="removeString(content.firstSession.paragraphs, index)">Supprimer</button></div>
            <textarea v-model="content.firstSession.paragraphs[index]" rows="4" class="field-input" />
          </div>
          <button type="button" class="add-button" @click="addString(content.firstSession.paragraphs)"><Plus :size="15" /> Ajouter un paragraphe</button>
          <div><label class="field-label">Note complémentaire</label><textarea v-model="content.firstSession.note" rows="2" class="field-input" /></div>
        </section>

        <!-- PRACTICAL -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div><h2 class="text-xl font-semibold text-stone-800">Tarifs et modalités pratiques</h2><p class="mt-1 text-sm text-stone-500">Informations sur les formats, lieux et accompagnements à distance.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.practical.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.practical.title" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.practical.description" rows="3" class="field-input" /></div>
          <div class="space-y-3 rounded-lg bg-rose-50/70 p-4">
            <h3 class="font-medium text-stone-800">Individuel</h3>
            <div><label class="field-label">Titre</label><input v-model="content.practical.individual.title" class="field-input" /></div>
            <div><label class="field-label">Description</label><textarea v-model="content.practical.individual.description" rows="3" class="field-input" /></div>
            <div><label class="field-label">Précision / durée</label><input v-model="content.practical.individual.detail" class="field-input" /></div>
          </div>
          <div class="space-y-3 rounded-lg bg-sage/40 p-4">
            <h3 class="font-medium text-stone-800">Groupe</h3>
            <div><label class="field-label">Titre</label><input v-model="content.practical.group.title" class="field-input" /></div>
            <div><label class="field-label">Description</label><textarea v-model="content.practical.group.description" rows="3" class="field-input" /></div>
            <div><label class="field-label">Précision / durée</label><input v-model="content.practical.group.detail" class="field-input" /></div>
          </div>
          <div class="space-y-3 rounded-lg bg-stone-50 p-4">
            <h3 class="font-medium text-stone-800">Présentiel</h3>
            <div><label class="field-label">Titre</label><input v-model="content.practical.inPerson.title" class="field-input" /></div>
            <div><label class="field-label">Description</label><textarea v-model="content.practical.inPerson.description" rows="2" class="field-input" /></div>
            <div><label class="field-label">Adresse</label><textarea v-model="content.practical.inPerson.address" rows="2" class="field-input" /></div>
          </div>
          <div class="space-y-3 rounded-lg bg-stone-50 p-4">
            <h3 class="font-medium text-stone-800">À distance</h3>
            <div><label class="field-label">Titre</label><input v-model="content.practical.remote.title" class="field-input" /></div>
            <div><label class="field-label">Description</label><textarea v-model="content.practical.remote.description" rows="3" class="field-input" /></div>
          </div>
        </section>

        <!-- AGENDA -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <div><h2 class="text-xl font-semibold text-stone-800">Agenda des groupes</h2><p class="mt-1 text-sm text-stone-500">Gérez les groupes proposés et leurs dates de rencontre.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.agenda.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.agenda.title" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.agenda.description" rows="3" class="field-input" /></div>
          <div><label class="field-label">Titre affiché si aucun groupe n'est planifié</label><input v-model="content.agenda.emptyTitle" class="field-input" /></div>
          <div><label class="field-label">Message si aucun groupe n'est planifié</label><textarea v-model="content.agenda.emptyDescription" rows="3" class="field-input" /></div>
          <div v-for="(group, index) in content.agenda.groups" :key="`agenda-${index}`" class="space-y-3 rounded-lg bg-stone-50 p-4">
            <div class="flex items-center justify-between"><h3 class="font-medium text-stone-800">Groupe {{ index + 1 }}</h3><button type="button" class="text-xs text-red-600" @click="content.agenda.groups.splice(index, 1)">Supprimer le groupe</button></div>
            <div><label class="field-label">Nom du groupe</label><input v-model="group.name" class="field-input" /></div>
            <div><label class="field-label">Horaire / fréquence</label><input v-model="group.schedule" class="field-input" /></div>
            <div class="space-y-2">
              <label class="field-label">Dates des rencontres</label>
              <div v-for="(_, dateIndex) in group.dates" :key="`agenda-${index}-date-${dateIndex}`" class="flex gap-2">
                <input v-model="group.dates[dateIndex]" class="field-input" :aria-label="`Date ${dateIndex + 1} du groupe ${index + 1}`" />
                <button type="button" class="icon-delete" aria-label="Supprimer la date" @click="group.dates.splice(dateIndex, 1)"><Trash2 :size="16" /></button>
              </div>
              <button type="button" class="add-button" @click="addAgendaDate(index)"><Plus :size="15" /> Ajouter une date</button>
            </div>
          </div>
          <button type="button" class="add-button" @click="addAgendaGroup"><Plus :size="15" /> Ajouter un groupe</button>
          <div><label class="field-label">Texte du bouton</label><input v-model="content.agenda.buttonLabel" class="field-input" /></div>
          <!-- <div><label class="field-label">Destination du bouton</label><input v-model="content.agenda.buttonLink" class="field-input" /></div> -->
        </section>

        <!-- CONTACT -->
        <section class="space-y-5 rounded-xl border border-stone-200 bg-white p-6">
          <h2 class="text-xl font-semibold text-stone-800">Bloc de contact</h2>
          <div><label class="field-label">Accroche</label><input v-model="content.contact.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.contact.title" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.contact.description" rows="3" class="field-input" /></div>
          <div><label class="field-label">Texte du bouton</label><input v-model="content.contact.buttonLabel" class="field-input" /></div>
          <!-- <div><label class="field-label">Destination du bouton</label><input v-model="content.contact.buttonLink" class="field-input" /></div> -->
        </section>

        <div v-if="error" class="rounded-lg bg-red-50 p-4 text-red-700">{{ error }}</div>
        <div v-if="success" class="flex items-center gap-2 rounded-lg bg-green-50 p-4 text-green-700"><CheckCircle2 :size="18" /> {{ successMessage }}</div>
        <div class="flex flex-wrap justify-end gap-3">
          <button type="button" @click="previewDraft" class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 font-medium text-stone-700 hover:bg-stone-50"><Eye :size="18" /> Prévisualiser</button>
          <button type="button" :disabled="publishing || saving" @click="showPublishConfirmation = true" class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:opacity-50"><CheckCircle2 :size="18" /> Publier les modifications</button>
          <button type="submit" :disabled="saving || publishing" class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:opacity-50"><LoaderCircle v-if="saving" class="animate-spin" :size="18" /><Save v-else :size="18" /> {{ saving ? 'Enregistrement...' : 'Enregistrer le brouillon' }}</button>
        </div>
      </form>
    </div>
  </main>

  <Teleport to="body">
    <div v-if="showPublishConfirmation" class="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-4 backdrop-blur-sm" @click.self="showPublishConfirmation = false">
      <div role="dialog" aria-modal="true" aria-labelledby="publish-title" class="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">
        <div class="mb-5 flex size-12 items-center justify-center rounded-full bg-green-50 text-green-800"><CheckCircle2 :size="25" /></div>
        <h2 id="publish-title" class="text-xl font-semibold text-stone-800">Publier la page Thérapie ?</h2>
        <p class="mt-3 text-sm leading-6 text-stone-600">Les modifications en cours seront automatiquement enregistrées, puis publiées sur le site.</p>
        <p class="mt-2 text-sm text-stone-500">Le contenu actuellement visible sera remplacé par cette nouvelle version.</p>
        <div class="mt-7 flex flex-wrap justify-end gap-3">
          <button type="button" :disabled="publishing" @click="showPublishConfirmation = false" class="rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50">Annuler</button>
          <button type="button" :disabled="publishing || saving" @click="publishDraft" class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-900 disabled:opacity-50"><LoaderCircle v-if="publishing" class="animate-spin" :size="17" /><CheckCircle2 v-else :size="17" /> {{ publishing ? 'Publication...' : 'Confirmer la publication' }}</button>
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


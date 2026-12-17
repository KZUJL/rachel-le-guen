<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  getPageDraft,
  getPageVersions,
  savePageDraft,
  restorePageVersion,
  publishPageDraft,
  type SystemicConstellationsPageContent,
  type PageVersion,
} from '../services/pagesService'
import {
  ArrowLeft, Save, LoaderCircle, CheckCircle2, Eye, Plus,
} from 'lucide-vue-next'
import {
  getSystemicConstellationsPreview,
  setSystemicConstellationsPreview,
} from '../services/previewService'

const router = useRouter()
const slug = 'groupe'

const content = ref<SystemicConstellationsPageContent | null>(null)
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
    const savedPreview = getSystemicConstellationsPreview()
    content.value =
      savedPreview ??
      await getPageDraft<SystemicConstellationsPageContent>(slug)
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
    versions.value = await getPageVersions(slug)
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
    await savePageDraft(slug, content.value)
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
    await savePageDraft(slug, content.value)
    await publishPageDraft(slug)
    await loadVersions()
    successMessage.value = 'Page Constellations systémiques publiée avec succès !'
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
    `Restaurer la version ${version.version_number} ?\n\nLe contenu actuel sera remplacé et une nouvelle version sera créée.`,
  )
  if (!confirmed) return
  restoringVersionId.value = version.id
  error.value = null
  success.value = false
  try {
    await restorePageVersion(slug, version.id)
    content.value = await getPageDraft<SystemicConstellationsPageContent>(slug)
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

  setSystemicConstellationsPreview(content.value)
  router.push('/admin/pages/groupe/apercu')
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(date))
}
function addString(items: string[]) { items.push('') }
function removeString(items: string[], index: number) { items.splice(index, 1) }
function addBenefit() { content.value?.benefits.items.push({ title: '', description: '' }) }
function addRole() { content.value?.roles.items.push({ title: '', intro: '', points: [] }) }
function addSafeguardParagraph() { content.value?.safeguards.paragraphs.push('') }
function addSafeguardStep() { content.value?.safeguards.steps.push({ title: '', description: '' }) }
function addFormat() { content.value?.formats.items.push({ title: '', description: '' }) }
function addSession() { content.value?.agenda.sessions.push({ date: '', time: '', format: '', location: '' }) }
</script>

<template>
  <main class="min-h-screen bg-stone-50 p-6 md:p-8">
    <div class="mx-auto max-w-4xl">
      <button type="button" class="mb-6 flex items-center gap-2 text-sm text-stone-500 transition hover:text-stone-800" @click="router.push('/admin/pages')">
        <ArrowLeft :size="17" /> Retour aux pages
      </button>

      <header class="mb-8">
        <p class="text-sm font-medium uppercase tracking-widest text-green-700">Administration</p>
        <h1 class="mt-2 text-3xl font-semibold text-stone-800">Modifier la page Constellations systémiques</h1>
        <p class="mt-2 text-stone-500">Les modifications sont enregistrées en brouillon jusqu'à leur publication.</p>
      </header>

      <!-- HISTORIQUE -->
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
        <section class="editor-section">
          <div><h2 class="section-title">Bannière principale</h2><p class="section-description">Le premier contenu visible sur la page.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.hero.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre principal</label><input v-model="content.hero.title" class="field-input" /></div>
          <div><label class="field-label">Titre mis en évidence</label><input v-model="content.hero.titleHighlight" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.hero.description" rows="4" class="field-input" /></div>
          <div><label class="field-label">Texte du bouton principal</label><input v-model="content.hero.primaryButtonLabel" class="field-input" /></div>
          <div><label class="field-label">Texte du bouton secondaire</label><input v-model="content.hero.secondaryButtonLabel" class="field-input" /></div>
        </section>

        <!-- INTRODUCTION -->
        <section class="editor-section">
          <div><h2 class="section-title">Introduction</h2><p class="section-description">Présentation des constellations systémiques.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.introduction.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.introduction.title" class="field-input" /></div>
          <div v-for="(_, index) in content.introduction.paragraphs" :key="`intro-${index}`">
            <div class="mb-2 flex items-center justify-between"><label class="field-label">Paragraphe {{ index + 1 }}</label><button type="button" class="text-xs text-red-600" @click="removeString(content.introduction.paragraphs, index)">Supprimer</button></div>
            <textarea v-model="content.introduction.paragraphs[index]" rows="4" class="field-input" />
          </div>
          <button type="button" class="add-button" @click="addString(content.introduction.paragraphs)"><Plus :size="15" /> Ajouter un paragraphe</button>
          <div><label class="field-label">Citation</label><textarea v-model="content.introduction.quote" rows="3" class="field-input" /></div>
          <div><label class="field-label">Auteur de la citation</label><input v-model="content.introduction.quoteAuthor" class="field-input" /></div>
        </section>

        <!-- BENEFITS -->
        <section class="editor-section">
          <div><h2 class="section-title">Les bénéfices</h2><p class="section-description">Les bénéfices de l'approche systémique.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.benefits.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.benefits.title" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.benefits.description" rows="3" class="field-input" /></div>
          <div v-for="(item, index) in content.benefits.items" :key="`benefit-${index}`" class="item-card">
            <div class="flex items-center justify-between"><h3 class="font-medium text-stone-700">Bénéfice {{ index + 1 }}</h3><button type="button" class="text-xs text-red-600" @click="content.benefits.items.splice(index, 1)">Supprimer</button></div>
            <div><label class="field-label">Titre</label><input v-model="item.title" class="field-input" /></div>
            <div><label class="field-label">Description</label><textarea v-model="item.description" rows="3" class="field-input" /></div>
          </div>
          <button type="button" class="add-button" @click="addBenefit"><Plus :size="15" /> Ajouter un bénéfice</button>
        </section>

        <!-- ROLES -->
        <section class="editor-section">
          <div><h2 class="section-title">Les rôles dans une constellation</h2><p class="section-description">Présentez les différents rôles et leurs spécificités.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.roles.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.roles.title" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.roles.description" rows="3" class="field-input" /></div>
          <div v-for="(item, index) in content.roles.items" :key="`role-${index}`" class="item-card">
            <div class="flex items-center justify-between"><h3 class="font-medium text-stone-700">Rôle {{ index + 1 }}</h3><button type="button" class="text-xs text-red-600" @click="content.roles.items.splice(index, 1)">Supprimer</button></div>
            <div><label class="field-label">Titre du rôle</label><input v-model="item.title" class="field-input" /></div>
            <div><label class="field-label">Introduction</label><textarea v-model="item.intro" rows="3" class="field-input" /></div>
            <div v-for="(_, pointIndex) in item.points" :key="`role-${index}-point-${pointIndex}`">
              <div class="mb-2 flex items-center justify-between"><label class="field-label">Point {{ pointIndex + 1 }}</label><button type="button" class="text-xs text-red-600" @click="removeString(item.points, pointIndex)">Supprimer</button></div>
              <input v-model="item.points[pointIndex]" class="field-input" />
            </div>
            <button type="button" class="add-button" @click="addString(item.points)"><Plus :size="15" /> Ajouter un point</button>
          </div>
          <button type="button" class="add-button" @click="addRole"><Plus :size="15" /> Ajouter un rôle</button>
        </section>

        <!-- PARTICULARITY -->
        <section class="editor-section">
          <div><h2 class="section-title">L'approche de Rachel</h2><p class="section-description">La particularité de son accompagnement.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.particularity.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.particularity.title" class="field-input" /></div>
          <div v-for="(_, index) in content.particularity.paragraphs" :key="`particularity-${index}`">
            <div class="mb-2 flex items-center justify-between"><label class="field-label">Paragraphe {{ index + 1 }}</label><button type="button" class="text-xs text-red-600" @click="removeString(content.particularity.paragraphs, index)">Supprimer</button></div>
            <textarea v-model="content.particularity.paragraphs[index]" rows="4" class="field-input" />
          </div>
          <button type="button" class="add-button" @click="addString(content.particularity.paragraphs)"><Plus :size="15" /> Ajouter un paragraphe</button>
          <div><label class="field-label">Citation mise en avant</label><textarea v-model="content.particularity.quote" rows="3" class="field-input" /></div>
        </section>

        <!-- SAFEGUARDS -->
        <section class="editor-section">
          <div><h2 class="section-title">Un cadre sécurisant</h2><p class="section-description">Le cadre et les étapes de l'accompagnement.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.safeguards.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.safeguards.title" class="field-input" /></div>
          <div v-for="(_, index) in content.safeguards.paragraphs" :key="`safeguard-p-${index}`">
            <div class="mb-2 flex items-center justify-between"><label class="field-label">Paragraphe {{ index + 1 }}</label><button type="button" class="text-xs text-red-600" @click="removeString(content.safeguards.paragraphs, index)">Supprimer</button></div>
            <textarea v-model="content.safeguards.paragraphs[index]" rows="3" class="field-input" />
          </div>
          <button type="button" class="add-button" @click="addSafeguardParagraph"><Plus :size="15" /> Ajouter un paragraphe</button>
          <div><label class="field-label">Titre des étapes</label><input v-model="content.safeguards.stepsTitle" class="field-input" /></div>
          <div v-for="(step, index) in content.safeguards.steps" :key="`safeguard-step-${index}`" class="item-card">
            <div class="flex items-center justify-between"><h3 class="font-medium text-stone-700">Étape {{ index + 1 }}</h3><button type="button" class="text-xs text-red-600" @click="content.safeguards.steps.splice(index, 1)">Supprimer</button></div>
            <div><label class="field-label">Titre</label><input v-model="step.title" class="field-input" /></div>
            <div><label class="field-label">Description</label><textarea v-model="step.description" rows="3" class="field-input" /></div>
          </div>
          <button type="button" class="add-button" @click="addSafeguardStep"><Plus :size="15" /> Ajouter une étape</button>
        </section>

        <!-- FORMATS -->
        <section class="editor-section">
          <div><h2 class="section-title">Les formats proposés</h2><p class="section-description">Présentez les différents formats de constellation.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.formats.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.formats.title" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.formats.description" rows="3" class="field-input" /></div>
          <div v-for="(item, index) in content.formats.items" :key="`format-${index}`" class="item-card">
            <div class="flex items-center justify-between"><h3 class="font-medium text-stone-700">Format {{ index + 1 }}</h3><button type="button" class="text-xs text-red-600" @click="content.formats.items.splice(index, 1)">Supprimer</button></div>
            <div><label class="field-label">Titre</label><input v-model="item.title" class="field-input" /></div>
            <div><label class="field-label">Description</label><textarea v-model="item.description" rows="3" class="field-input" /></div>
          </div>
          <button type="button" class="add-button" @click="addFormat"><Plus :size="15" /> Ajouter un format</button>
          <div class="item-card"><h3 class="font-semibold text-stone-800">Format individuel</h3><div><label class="field-label">Titre</label><input v-model="content.formats.individual.title" class="field-input" /></div><div><label class="field-label">Description</label><textarea v-model="content.formats.individual.description" rows="3" class="field-input" /></div></div>
          <div class="item-card"><h3 class="font-semibold text-stone-800">Format groupe</h3><div><label class="field-label">Titre</label><input v-model="content.formats.group.title" class="field-input" /></div><div><label class="field-label">Description</label><textarea v-model="content.formats.group.description" rows="3" class="field-input" /></div></div>
        </section>

        <!-- LOCATIONS -->
        <section class="editor-section">
          <div><h2 class="section-title">Lieux et modalités</h2><p class="section-description">Informations pratiques pour les séances.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.locations.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.locations.title" class="field-input" /></div>
          <div class="item-card"><h3 class="font-semibold text-stone-800">En présentiel</h3><div><label class="field-label">Titre</label><input v-model="content.locations.inPerson.title" class="field-input" /></div><div><label class="field-label">Description</label><textarea v-model="content.locations.inPerson.description" rows="3" class="field-input" /></div><div><label class="field-label">Adresse</label><textarea v-model="content.locations.inPerson.address" rows="2" class="field-input" /></div></div>
          <div class="item-card"><h3 class="font-semibold text-stone-800">À distance</h3><div><label class="field-label">Titre</label><input v-model="content.locations.remote.title" class="field-input" /></div><div><label class="field-label">Description</label><textarea v-model="content.locations.remote.description" rows="3" class="field-input" /></div><div><label class="field-label">Texte du bouton</label><input v-model="content.locations.remote.buttonLabel" class="field-input" /></div></div>
        </section>

        <!-- AGENDA -->
        <section class="editor-section">
          <div><h2 class="section-title">Agenda des séances</h2><p class="section-description">Gérez les prochaines dates proposées.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.agenda.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.agenda.title" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.agenda.description" rows="3" class="field-input" /></div>
          <div><label class="field-label">Titre affiché si aucune date</label><input v-model="content.agenda.emptyTitle" class="field-input" /></div>
          <div><label class="field-label">Description si aucune date</label><textarea v-model="content.agenda.emptyDescription" rows="3" class="field-input" /></div>
          <div v-for="(session, index) in content.agenda.sessions" :key="`session-${index}`" class="item-card">
            <div class="flex items-center justify-between"><h3 class="font-medium text-stone-700">Séance {{ index + 1 }}</h3><button type="button" class="text-xs text-red-600" @click="content.agenda.sessions.splice(index, 1)">Supprimer</button></div>
            <div><label class="field-label">Date</label><input v-model="session.date" type="date" class="field-input" /></div>
            <div><label class="field-label">Horaire</label><input v-model="session.time" class="field-input" placeholder="Ex. 9h30 – 17h" /></div>
            <div><label class="field-label">Format</label><input v-model="session.format" class="field-input" placeholder="Ex. Groupe" /></div>
            <div><label class="field-label">Lieu</label><input v-model="session.location" class="field-input" /></div>
          </div>
          <button type="button" class="add-button" @click="addSession"><Plus :size="15" /> Ajouter une séance</button>
        </section>

        <!-- CONTACT -->
        <section class="editor-section">
          <div><h2 class="section-title">Bloc de contact</h2><p class="section-description">Le dernier appel à l'action de la page.</p></div>
          <div><label class="field-label">Accroche</label><input v-model="content.contact.eyebrow" class="field-input" /></div>
          <div><label class="field-label">Titre</label><input v-model="content.contact.title" class="field-input" /></div>
          <div><label class="field-label">Description</label><textarea v-model="content.contact.description" rows="3" class="field-input" /></div>
          <div><label class="field-label">Texte du bouton</label><input v-model="content.contact.buttonLabel" class="field-input" /></div>
        </section>

        <div v-if="error" class="rounded-lg bg-red-50 p-4 text-red-700">{{ error }}</div>
        <div v-if="success" class="flex items-center gap-2 rounded-lg bg-green-50 p-4 text-green-700"><CheckCircle2 :size="18" /> {{ successMessage }}</div>
        <div class="flex flex-wrap justify-end gap-3">
          <button type="button" @click="previewDraft" class="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 font-medium text-stone-700 hover:bg-stone-50">
            <Eye :size="18" /> Prévisualiser
          </button>
          <button type="button" :disabled="publishing || saving" @click="showPublishConfirmation = true" class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:opacity-50"><CheckCircle2 :size="18" /> Publier les modifications</button>
          <button type="submit" :disabled="saving || publishing" class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-5 py-3 font-medium text-white hover:bg-green-900 disabled:opacity-50">
            <LoaderCircle v-if="saving" class="animate-spin" :size="18" /><Save v-else :size="18" />
            {{ saving ? 'Enregistrement...' : 'Enregistrer le brouillon' }}
          </button>
        </div>
      </form>
    </div>
  </main>

  <Teleport to="body">
    <div v-if="showPublishConfirmation" class="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-4 backdrop-blur-sm" @click.self="showPublishConfirmation = false">
      <div role="dialog" aria-modal="true" aria-labelledby="publish-title" class="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">
        <div class="mb-5 flex size-12 items-center justify-center rounded-full bg-green-50 text-green-800"><CheckCircle2 :size="25" /></div>
        <h2 id="publish-title" class="text-xl font-semibold text-stone-800">Publier la page Constellations systémiques ?</h2>
        <p class="mt-3 text-sm leading-6 text-stone-600">Les modifications en cours seront automatiquement enregistrées, puis publiées sur le site.</p>
        <p class="mt-2 text-sm text-stone-500">Le contenu actuellement visible sera remplacé par cette nouvelle version.</p>
        <div class="mt-7 flex flex-wrap justify-end gap-3">
          <button type="button" :disabled="publishing" @click="showPublishConfirmation = false" class="rounded-lg border border-stone-300 px-4 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50">Annuler</button>
          <button type="button" :disabled="publishing || saving" @click="publishDraft" class="inline-flex items-center gap-2 rounded-lg bg-green-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-900 disabled:opacity-50">
            <LoaderCircle v-if="publishing" class="animate-spin" :size="17" /><CheckCircle2 v-else :size="17" />
            {{ publishing ? 'Publication...' : 'Confirmer la publication' }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.editor-section { display:flex; flex-direction:column; gap:1.25rem; border:1px solid #e7e5e4; border-radius:.75rem; background:white; padding:1.5rem; }
.section-title { font-size:1.25rem; font-weight:600; color:#292524; }
.section-description { margin-top:.25rem; font-size:.875rem; color:#78716c; }
.field-label { display:block; margin-bottom:.5rem; font-size:.875rem; font-weight:500; color:#44403c; }
.field-input { width:100%; border:1px solid #d6d3d1; border-radius:.5rem; background:white; padding:.5rem .75rem; color:#292524; outline:none; transition:border-color .2s,box-shadow .2s; }
.field-input:focus { border-color:#15803d; box-shadow:0 0 0 2px rgb(21 128 61 / 10%); }
.add-button { display:inline-flex; align-items:center; gap:.375rem; border:1px dashed #d6d3d1; border-radius:.5rem; padding:.5rem .75rem; font-size:.875rem; font-weight:500; color:#57534e; transition:border-color .2s,color .2s; }
.add-button:hover { border-color:#15803d; color:#166534; }
.item-card { display:flex; flex-direction:column; gap:.75rem; border-radius:.5rem; background:#fafaf9; padding:1rem; }
</style>

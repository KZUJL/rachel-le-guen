
<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  BookOpen,
  Headphones,
  FileText,
  Video,
  ArrowUpRight,
  Search,
  Sparkles,
  Heart,
} from 'lucide-vue-next'

import type { ResourcesPageContent } from '../../services/pagesService'

type ResourceCategory = 'Livre' | 'Article' | 'Podcast' | 'Vidéo'

type ResourceTopic =
  | 'Systémie'
  | 'Transgénérationnel'
  | 'Trauma'
  | 'Dissociation'
  | 'Attachement'

const props = defineProps<{
  content: ResourcesPageContent
}>()

const activeCategory = ref('Tout')
const activeTopic = ref('Tous les thèmes')
const searchQuery = ref('')

const categories = [
  { label: 'Tout', icon: Sparkles },
  { label: 'Livres', icon: BookOpen },
  { label: 'Articles', icon: FileText },
  { label: 'Podcasts', icon: Headphones },
  { label: 'Vidéos', icon: Video },
]

const topics: Array<'Tous les thèmes' | ResourceTopic> = [
  'Tous les thèmes',
  'Systémie',
  'Transgénérationnel',
  'Trauma',
  'Dissociation',
  'Attachement',
]

const filteredResources = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()

  return props.content.library.resources.filter((resource) => {
    const matchesCategory =
      activeCategory.value === 'Tout' ||
      resource.category === activeCategory.value.slice(0, -1)

    const matchesTopic =
      activeTopic.value === 'Tous les thèmes' ||
      resource.topics.includes(activeTopic.value as ResourceTopic)

    const matchesSearch =
      !query ||
      resource.title.toLowerCase().includes(query) ||
      resource.description.toLowerCase().includes(query) ||
      resource.author.toLowerCase().includes(query) ||
      resource.topics.some((topic) =>
        topic.toLowerCase().includes(query),
      )

    return matchesCategory && matchesTopic && matchesSearch
  })
})

const featuredResource = computed(() =>
  props.content.library.resources.find(
    (resource) => resource.id === props.content.featured.resourceId,
  ),
)

function categoryIcon(category: ResourceCategory) {
  const icons = {
    Livre: BookOpen,
    Article: FileText,
    Podcast: Headphones,
    Vidéo: Video,
  }

  return icons[category]
}
</script>

<template>
  <div class="min-h-screen bg-cream">
    <!-- HERO -->
    <section class="relative overflow-hidden px-6 py-20 lg:py-28">
      <div
        aria-hidden="true"
        class="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-sage/60 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/60 blur-3xl"
      ></div>

      <div class="relative mx-auto max-w-7xl">
        <div class="max-w-3xl">
          <span
            class="mb-6 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-xs uppercase tracking-[0.18em] text-forest"
          >
            <Sparkles :size="14" />
            {{ content.hero.eyebrow }}
          </span>

          <h1
            class="font-display text-5xl leading-tight text-forest md:text-6xl lg:text-7xl"
          >
            {{ content.hero.title }}
            <span class="italic">
              {{ content.hero.titleHighlight }}
            </span>
          </h1>

          <p class="mt-7 max-w-2xl text-lg leading-relaxed text-text-main/70">
            {{ content.hero.description }}
          </p>
        </div>
      </div>
    </section>

    <!-- INTRODUCTION -->
    <section class="px-6 pt-16 pb-16 md:pt-20">
      <div
        class="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-sage/50 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12"
      >
        <div class="max-w-2xl">
          <span class="text-xs uppercase tracking-[0.2em] text-forest">
            {{ content.introduction.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-3xl text-forest md:text-4xl">
            {{ content.introduction.title }}
          </h2>

          <p class="mt-5 leading-relaxed text-text-main/75">
            {{ content.introduction.description }}
          </p>
        </div>

        <div
          class="hidden h-36 w-36 items-center justify-center rounded-full bg-cream text-forest md:flex"
        >
          <BookOpen :size="62" :stroke-width="1" />
        </div>
      </div>
    </section>

    <!-- COUP DE CŒUR -->
    <section v-if="featuredResource" class="px-6 pb-20">
      <div class="mx-auto max-w-7xl">
        <div class="mb-8 flex items-center gap-3">
          <Heart class="text-rose-muted" :size="20" />

          <span class="text-sm uppercase tracking-[0.18em] text-forest">
            {{ content.featured.eyebrow }}
          </span>
        </div>

        <div
          class="grid overflow-hidden rounded-[2rem] bg-white shadow-sm md:grid-cols-2"
        >
          <div
            class="flex min-h-72 items-center justify-center bg-rose-soft p-8 sm:p-10"
          >
            <img
              v-if="featuredResource.image"
              :src="featuredResource.image"
              :alt="`Couverture de ${featuredResource.title}`"
              class="max-h-80 max-w-full object-contain drop-shadow-xl"
              loading="lazy"
            />

            <BookOpen
              v-else
              :size="100"
              :stroke-width="0.8"
              class="text-forest/50"
            />
          </div>

          <div class="flex flex-col justify-center p-8 md:p-14">
            <span class="text-xs uppercase tracking-[0.18em] text-forest">
              {{ content.featured.title }}
            </span>

            <h2 class="mt-5 font-display text-3xl text-forest md:text-4xl">
              {{ featuredResource.title }}
            </h2>

            <p class="mt-3 text-sm text-text-main/50">
              {{ featuredResource.author }}
            </p>

            <p class="mt-6 leading-relaxed text-text-main/70">
              {{ featuredResource.description }}
            </p>

            <p class="mt-8 text-sm italic text-text-main/50">
              {{ content.featured.note }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- BIBLIOTHÈQUE -->
    <section class="px-6 pb-24">
      <div class="mx-auto max-w-7xl">
        <div
          class="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span class="text-xs uppercase tracking-[0.2em] text-forest">
              {{ content.library.eyebrow }}
            </span>

            <h2 class="mt-3 font-display text-4xl text-forest">
              {{ content.library.title }}
            </h2>
          </div>

          <div class="relative w-full md:max-w-xs">
            <Search
              class="absolute left-4 top-1/2 -translate-y-1/2 text-text-main/40"
              :size="18"
            />

            <input
              v-model="searchQuery"
              type="search"
              placeholder="Rechercher une ressource..."
              class="w-full rounded-full border border-text-main/10 bg-white py-3 pl-11 pr-5 text-sm outline-none transition focus:border-forest"
            />
          </div>
        </div>

        <!-- Filtres par catégorie -->
        <div class="mb-5 flex flex-wrap gap-3">
          <button
            v-for="category in categories"
            :key="category.label"
            @click="activeCategory = category.label"
            class="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm transition"
            :class="
              activeCategory === category.label
                ? 'border-forest bg-forest text-white'
                : 'border-text-main/10 bg-white text-text-main/70 hover:border-forest hover:text-forest'
            "
          >
            <component :is="category.icon" :size="16" />
            {{ category.label }}
          </button>
        </div>

        <!-- Filtres thématiques -->
        <div class="mb-10 flex flex-wrap gap-2">
          <button
            v-for="topic in topics"
            :key="topic"
            @click="activeTopic = topic"
            class="rounded-full border px-4 py-2 text-xs transition"
            :class="
              activeTopic === topic
                ? 'border-rose-muted bg-rose-soft text-forest'
                : 'border-text-main/10 bg-white/70 text-text-main/65 hover:border-rose-muted hover:text-forest'
            "
          >
            {{ topic }}
          </button>
        </div>

        <!-- Cartes ressources -->
        <div
          v-if="filteredResources.length"
          class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <article
            v-for="resource in filteredResources"
            :key="resource.id"
            class="group flex flex-col overflow-hidden rounded-2xl border border-text-main/5 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              class="flex h-64 items-center justify-center overflow-hidden bg-sage/30 p-5"
            >
              <img
                v-if="resource.image"
                :src="resource.image"
                :alt="`Couverture de ${resource.title}`"
                class="h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
                loading="lazy"
              />

              <component
                v-else
                :is="categoryIcon(resource.category)"
                :size="54"
                :stroke-width="1"
                class="text-forest/40"
              />
            </div>

            <div class="flex flex-1 flex-col p-7">
              <div class="flex flex-wrap gap-2">
                <span class="rounded-full bg-sage px-3 py-1 text-xs text-forest">
                  {{ resource.category }}
                </span>

                <span
                  v-for="topic in resource.topics"
                  :key="topic"
                  class="rounded-full bg-rose-soft/70 px-3 py-1 text-xs text-forest/80"
                >
                  {{ topic }}
                </span>
              </div>

              <h3 class="mt-5 font-display text-2xl text-forest">
                {{ resource.title }}
              </h3>

              <p class="mt-2 text-xs text-text-main/45">
                {{ resource.author }}
              </p>

              <p class="mt-5 text-sm leading-relaxed text-text-main/65">
                {{ resource.description }}
              </p>
            </div>
          </article>
        </div>

        <!-- Aucun résultat -->
        <div v-else class="rounded-2xl bg-white px-6 py-16 text-center">
          <Search class="mx-auto mb-4 text-forest/40" :size="36" />

          <p class="font-display text-2xl text-forest">
            Aucune ressource trouvée
          </p>

          <p class="mt-2 text-sm text-text-main/55">
            Essayez un autre mot-clé ou une autre catégorie.
          </p>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section class="px-6 py-24 lg:px-10">
      <div
        class="mx-auto max-w-4xl rounded-[2rem] bg-rose-soft px-8 py-14 text-center sm:px-14"
      >
        <span
          class="text-xs font-medium uppercase tracking-[0.2em] text-forest"
        >
          {{ content.contact.eyebrow }}
        </span>

        <h2
          class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl"
        >
          {{ content.contact.title }}
        </h2>

        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
          {{ content.contact.description }}
        </p>

        <RouterLink
          :to="content.contact.buttonLink"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-2 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          {{ content.contact.buttonLabel }}
          <ArrowUpRight :size="17" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>

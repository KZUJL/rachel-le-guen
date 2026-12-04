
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

type ResourceCategory = 'Livre' | 'Article' | 'Podcast' | 'Vidéo'

interface Resource {
  id: number
  title: string
  author: string
  category: ResourceCategory
  description: string
  image?: string
  link?: string
  featured?: boolean
}

const activeCategory = ref('Tout')
const searchQuery = ref('')

const categories = [
  { label: 'Tout', icon: Sparkles },
  { label: 'Livres', icon: BookOpen },
  { label: 'Articles', icon: FileText },
  { label: 'Podcasts', icon: Headphones },
  { label: 'Vidéos', icon: Video },
]

// Exemples de présentation : à remplacer par les ressources validées par Rachel.
const resources: Resource[] = [
  {
    id: 1,
    title: 'Les liens qui nous font vivre',
    author: 'Livre recommandé par Rachel',
    category: 'Livre',
    description:
      'Une lecture pour explorer les relations humaines, nos liens d’attachement et la manière dont ils façonnent notre expérience.',
    image: '/images/resources/livre-1.jpg',
    featured: true,
  },
  {
    id: 2,
    title: 'Comprendre ses émotions',
    author: 'Article à découvrir',
    category: 'Article',
    description:
      'Prendre le temps d’écouter ses émotions, comprendre ce qu’elles viennent nous dire et accueillir ce qui se présente.',
  },
  {
    id: 3,
    title: 'La relation à soi et aux autres',
    author: 'Podcast à écouter',
    category: 'Podcast',
    description:
      'Un temps d’écoute et de réflexion autour de nos relations, de nos besoins et de notre façon d’entrer en lien.',
  },
  {
    id: 4,
    title: 'Explorer les liens d’attachement',
    author: 'Vidéo à découvrir',
    category: 'Vidéo',
    description:
      'Une ressource pour mieux comprendre les mécanismes de l’attachement et leur place dans nos relations.',
  },
  {
    id: 5,
    title: 'Cheminer vers une relation plus consciente',
    author: 'Livre recommandé par Rachel',
    category: 'Livre',
    description:
      'Des pistes de réflexion pour mieux se connaître et développer une relation plus consciente à soi et aux autres.',
    image: '/images/resources/livre-2.jpg',
  },
]

const filteredResources = computed(() => {
  return resources.filter((resource) => {
    const matchesCategory =
      activeCategory.value === 'Tout' ||
      resource.category === activeCategory.value.slice(0, -1)

    const query = searchQuery.value.toLowerCase().trim()
    const matchesSearch =
      !query ||
      resource.title.toLowerCase().includes(query) ||
      resource.description.toLowerCase().includes(query) ||
      resource.author.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })
})

const featuredResource = computed(() =>
  resources.find((resource) => resource.featured),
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
  <div class="bg-cream min-h-screen">

    <!-- HERO -->
    <section class="relative overflow-hidden px-6 py-20 lg:py-28">
      <div class="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-sage/60 blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/60 blur-3xl"></div>

      <div class="relative mx-auto max-w-7xl">
        <div class="max-w-3xl">
          <span class="mb-6 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-xs uppercase tracking-[0.18em] text-forest">
            <Sparkles :size="14" />
            Explorer & découvrir
          </span>

          <h1 class="font-display text-5xl leading-tight text-forest md:text-6xl lg:text-7xl">
            Des ressources pour
            <span class="italic">cheminer</span>
            à son rythme.
          </h1>

          <p class="mt-7 max-w-2xl text-lg leading-relaxed text-text-main/70">
            Des lectures, des écoutes et des découvertes pour nourrir
            la réflexion, approfondir la connaissance de soi et
            explorer autrement les relations humaines.
          </p>
        </div>
      </div>
    </section>

    <!-- INTRO -->
    <section class="px-6 pb-16">
      <div class="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-sage/50 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
        <div class="max-w-2xl">
          <span class="text-xs uppercase tracking-[0.2em] text-forest">
            Un espace de partage
          </span>
          <h2 class="mt-4 font-display text-3xl text-forest md:text-4xl">
            Nourrir sa curiosité, ouvrir de nouvelles perspectives.
          </h2>
          <p class="mt-5 leading-relaxed text-text-main/75">
            Cette bibliothèque rassemble des ressources autour de
            l'Intelligence Relationnelle, de l'attachement, des émotions
            et de la relation à soi et aux autres.
          </p>
        </div>

        <div class="hidden h-36 w-36 items-center justify-center rounded-full bg-cream text-forest md:flex">
          <BookOpen :size="62" :stroke-width="1" />
        </div>
      </div>
    </section>

    <!-- COUP DE COEUR -->
    <section v-if="featuredResource" class="px-6 pb-20">
      <div class="mx-auto max-w-7xl">
        <div class="mb-8 flex items-center gap-3">
          <Heart class="text-rose-muted" :size="20" />
          <span class="text-sm uppercase tracking-[0.18em] text-forest">
            À découvrir
          </span>
        </div>

        <div class="grid overflow-hidden rounded-[2rem] bg-white shadow-sm md:grid-cols-2">
          <div class="flex min-h-72 items-center justify-center bg-rose-soft p-10">
            <img
              v-if="featuredResource.image"
              :src="featuredResource.image"
              :alt="featuredResource.title"
              class="max-h-72 rounded-lg object-contain shadow-xl"
            />
            <BookOpen v-else :size="100" :stroke-width="0.8" class="text-forest/50" />
          </div>

          <div class="flex flex-col justify-center p-8 md:p-14">
            <span class="text-xs uppercase tracking-[0.18em] text-forest">
              Sélection de Rachel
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
              Une invitation à prendre le temps de découvrir et de réfléchir.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- BIBLIOTHEQUE -->
    <section class="px-6 pb-24">
      <div class="mx-auto max-w-7xl">
        <div class="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span class="text-xs uppercase tracking-[0.2em] text-forest">
              La bibliothèque
            </span>
            <h2 class="mt-3 font-display text-4xl text-forest">
              Explorer les ressources
            </h2>
          </div>

          <div class="relative w-full md:max-w-xs">
            <Search class="absolute left-4 top-1/2 -translate-y-1/2 text-text-main/40" :size="18" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Rechercher une ressource..."
              class="w-full rounded-full border border-text-main/10 bg-white py-3 pl-11 pr-5 text-sm outline-none transition focus:border-forest"
            />
          </div>
        </div>

        <!-- Filtres -->
        <div class="mb-10 flex flex-wrap gap-3">
          <button
            v-for="category in categories"
            :key="category.label"
            @click="activeCategory = category.label === 'Tout' ? 'Tout' : category.label"
            class="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm transition"
            :class="
              activeCategory === category.label ||
              (activeCategory === 'Tout' && category.label === 'Tout')
                ? 'border-forest bg-forest text-white'
                : 'border-text-main/10 bg-white text-text-main/70 hover:border-forest hover:text-forest'
            "
          >
            <component :is="category.icon" :size="16" />
            {{ category.label }}
          </button>
        </div>

        <!-- Cartes -->
        <div v-if="filteredResources.length" class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <article
            v-for="resource in filteredResources"
            :key="resource.id"
            class="group overflow-hidden rounded-2xl border border-text-main/5 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div class="flex h-48 items-center justify-center overflow-hidden bg-sage/50">
              <img
                v-if="resource.image"
                :src="resource.image"
                :alt="resource.title"
                class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <component
                v-else
                :is="categoryIcon(resource.category)"
                :size="54"
                :stroke-width="1"
                class="text-forest/40"
              />
            </div>

            <div class="p-7">
              <span class="rounded-full bg-sage px-3 py-1 text-xs text-forest">
                {{ resource.category }}
              </span>

              <h3 class="mt-5 font-display text-2xl text-forest">
                {{ resource.title }}
              </h3>

              <p class="mt-2 text-xs text-text-main/45">
                {{ resource.author }}
              </p>

              <p class="mt-5 text-sm leading-relaxed text-text-main/65">
                {{ resource.description }}
              </p>

              <a
                v-if="resource.link"
                :href="resource.link"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-7 inline-flex items-center gap-2 text-sm font-medium text-forest transition hover:gap-3"
              >
                Découvrir la ressource
                <ArrowUpRight :size="16" />
              </a>
              <span
                v-else
                class="mt-7 inline-block text-xs italic text-text-main/40"
              >
                Ressource à compléter
              </span>
            </div>
          </article>
        </div>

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
      <div class="mx-auto max-w-4xl rounded-[2rem] bg-rose-soft px-8 py-14 text-center sm:px-14">
        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
          Pour aller plus loin
        </span>

        <h2 class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl">
           Chaque chemin commence par une découverte.
        </h2>

        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
          Une question sur une ressource ou envie d'échanger autour
          de votre cheminement ?
        </p>

        <RouterLink
          to="/contact"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-2 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          Me contacter
          <ArrowRight :size="17" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>

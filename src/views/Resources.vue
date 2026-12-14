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
type ResourceTopic =
  | 'Systémie'
  | 'Transgénérationnel'
  | 'Trauma'
  | 'Dissociation'
  | 'Attachement'

interface Resource {
  id: number
  title: string
  author: string
  category: ResourceCategory
  description: string
  topics: ResourceTopic[]
  link?: string
  featured?: boolean
  image?: string
}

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

const resources: Resource[] = [
  {
    id: 1,
    title: 'Intelligence relationnelle – Guérir nos cerveaux par un engagement thérapeutique conscient',
    author: 'François Le Doze',
    category: 'Livre',
    description:
      'Un ouvrage consacré à l’Intelligence relationnelle et à l’engagement thérapeutique conscient.',
    topics: ['Trauma', 'Dissociation', 'Attachement'],
    image: 'https://www.editions-quantum-way.com/wp-content/uploads/2026/10/Intelligence_3D.png',
    featured: true,
  },
  {
    id: 2,
    title: 'Ancré',
    author: 'Deb Dana',
    category: 'Livre',
    description:
      'Un livre de Deb Dana autour de l’approche polyvagale et de la sécurité du système nerveux.',
    topics: ['Trauma', 'Attachement'],
    image: 'https://www.satas.com/9553-medium_default/ancre-comment-vous-lier-d-amitie-avec-votre-systeme-nerveux-grace-a-la-theorie-polyvagale.jpg',
  },
  {
    id: 3,
    title: 'Ce n’est pas toi le problème – Quand le cerveau protège coûte que coûte',
    author: 'Lise Desportes',
    category: 'Livre',
    description:
      'Une lecture pour mieux comprendre les mécanismes de protection du cerveau.',
    topics: ['Trauma', 'Dissociation'],
    image: 'https://media.electre-ng.com/images/image-id/7260de476cde5a7ca840b331ed69dd3e00e42148384581a5f5e072ae9e548599.webp',
  },
  {
    id: 4,
    title: 'En sécurité – Une approche polyvagale de la guérison par le son',
    author: 'Stephen Porges et Karen Onderko',
    category: 'Livre',
    description:
      'Une approche polyvagale de la guérison par le son.',
    topics: ['Trauma', 'Attachement'],
    image: 'https://cdn.auchan.fr/media/b60619b6-0a65-4f0b-bfae-db791c3efa08_2048x2048/B2CD/?height=1200&width=1200',
  },
  {
    id: 5,
    title: 'L’Attachement',
    author: 'Daniel Siegel',
    category: 'Livre',
    description:
      'Un ouvrage de Daniel Siegel consacré à l’attachement.',
    topics: ['Attachement'],
    image: 'https://cdn.cultura.com/cdn-cgi/image/width%3D830/media/pim/TITELIVE/1_9791037502889_1_75.jpg',
  },
  {
    id: 6,
    title: 'Les liens d’attachement – 100 % illustré',
    author: 'Gwenaëlle Persiaux',
    category: 'Livre',
    description:
      'De l’enfance à l’âge adulte, comprendre comment se construisent des liens forts et sécurisants.',
    topics: ['Attachement'],
    image: 'https://www.satas.com/10070-large_default/les-liens-d-attachement-100-illustre-de-l-enfance-a-l-age-adulte.jpg',
  },
  {
    id: 7,
    title: 'Constellations familiales : Comprendre les mécanismes des pathologies familiales',
    author: 'Bert Hellinger',
    category: 'Livre',
    description:
      'Un ouvrage autour des constellations familiales et des mécanismes qui traversent les systèmes familiaux.',
    topics: ['Systémie', 'Transgénérationnel'],
    image: 'https://www.souffledor.fr/2401-large_default_2x/constellations-familiales.jpg',
  },
]

const filteredResources = computed(() => {
  const query = searchQuery.value.toLowerCase().trim()

  return resources.filter((resource) => {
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
      resource.topics.some((topic) => topic.toLowerCase().includes(query))

    return matchesCategory && matchesTopic && matchesSearch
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
            Explorer & découvrir
          </span>

          <h1
            class="font-display text-5xl leading-tight text-forest md:text-6xl lg:text-7xl"
          >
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
    <section class="px-6 pt-16 pb-16 md:pt-20">
      <div
        class="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-sage/50 p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12"
      >
        <div class="max-w-2xl">
          <span class="text-xs uppercase tracking-[0.2em] text-forest">
            Un espace de partage
          </span>
          <h2 class="mt-4 font-display text-3xl text-forest md:text-4xl">
            Nourrir sa curiosité, ouvrir de nouvelles perspectives.
          </h2>
          <p class="mt-5 leading-relaxed text-text-main/75">
            Cette bibliothèque rassemble des ressources autour de
            l’Intelligence Relationnelle, de l’attachement, des émotions
            et de la relation à soi et aux autres.
          </p>
        </div>

        <div
          class="hidden h-36 w-36 items-center justify-center rounded-full bg-cream text-forest md:flex"
        >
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
            Coup de cœur de Rachel
          </span>
        </div>

        <div class="grid overflow-hidden rounded-[2rem] bg-white shadow-sm md:grid-cols-2">
          <div class="flex min-h-72 items-center justify-center bg-rose-soft p-8 sm:p-10">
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
              Une lecture à découvrir pour approfondir l’Intelligence Relationnelle.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- BIBLIOTHEQUE -->
    <section class="px-6 pb-24">
      <div class="mx-auto max-w-7xl">
        <div
          class="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span class="text-xs uppercase tracking-[0.2em] text-forest">
              La bibliothèque
            </span>
            <h2 class="mt-3 font-display text-4xl text-forest">
              Explorer les ressources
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

        <!-- Filtres par type -->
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

        <!-- Cartes -->
        <div
          v-if="filteredResources.length"
          class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <article
            v-for="resource in filteredResources"
            :key="resource.id"
            class="group flex flex-col overflow-hidden rounded-2xl border border-text-main/5 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div class="flex h-64 items-center justify-center overflow-hidden bg-sage/30 p-5">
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
          <ArrowUpRight :size="17" />
        </RouterLink>
      </div>
    </section>
  </div>
</template>


<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  getPublishedPage,
  type ResourcesPageContent,
} from '../services/pagesService'
import ResourcesPageContentView from '../components/resources/ResourcesPageContentView.vue'

const loading = ref(true)

const fallbackContent: ResourcesPageContent = {
  hero: {
    eyebrow: 'Explorer & découvrir',
    title: 'Des ressources pour',
    titleHighlight: 'cheminer',
    description:
      'Des lectures, des écoutes et des découvertes pour nourrir la réflexion, approfondir la connaissance de soi et explorer autrement les relations humaines.',
  },

  introduction: {
    eyebrow: 'Un espace de partage',
    title: 'Nourrir sa curiosité, ouvrir de nouvelles perspectives.',
    description:
      'Cette bibliothèque rassemble des ressources autour de l’Intelligence Relationnelle, de l’attachement, des émotions et de la relation à soi et aux autres.',
  },

  featured: {
    eyebrow: 'Coup de cœur de Rachel',
    title: 'Sélection de Rachel',
    description:
      'Une lecture à découvrir pour approfondir l’Intelligence Relationnelle.',
    note: 'Une lecture à découvrir pour approfondir l’Intelligence Relationnelle.',
    resourceId: 1,
  },

  library: {
    eyebrow: 'La bibliothèque',
    title: 'Explorer les ressources',
    resources: [
      {
        id: 1,
        title:
          'Intelligence relationnelle – Guérir nos cerveaux par un engagement thérapeutique conscient',
        author: 'François Le Doze',
        category: 'Livre',
        description:
          'Un ouvrage consacré à l’Intelligence relationnelle et à l’engagement thérapeutique conscient.',
        topics: ['Trauma', 'Dissociation', 'Attachement'],
        link: '',
        image:
          'https://www.editions-quantum-way.com/wp-content/uploads/2026/10/Intelligence_3D.png',
      },
      {
        id: 2,
        title: 'Ancré',
        author: 'Deb Dana',
        category: 'Livre',
        description:
          'Un livre de Deb Dana autour de l’approche polyvagale et de la sécurité du système nerveux.',
        topics: ['Trauma', 'Attachement'],
        link: '',
        image:
          'https://www.satas.com/9553-medium_default/ancre-comment-vous-lier-d-amitie-avec-votre-systeme-nerveux-grace-a-la-theorie-polyvagale.jpg',
      },
      {
        id: 3,
        title:
          'Ce n’est pas toi le problème – Quand le cerveau protège coûte que coûte',
        author: 'Lise Desportes',
        category: 'Livre',
        description:
          'Une lecture pour mieux comprendre les mécanismes de protection du cerveau.',
        topics: ['Trauma', 'Dissociation'],
        link: '',
        image:
          'https://media.electre-ng.com/images/image-id/7260de476cde5a7ca840b331ed69dd3e00e42148384581a5f5e072ae9e548599.webp',
      },
      {
        id: 4,
        title:
          'En sécurité – Une approche polyvagale de la guérison par le son',
        author: 'Stephen Porges et Karen Onderko',
        category: 'Livre',
        description: 'Une approche polyvagale de la guérison par le son.',
        topics: ['Trauma', 'Attachement'],
        link: '',
        image:
          'https://cdn.auchan.fr/media/b60619b6-0a65-4f0b-bfae-db791c3efa08_2048x2048/B2CD/?height=1200&width=1200',
      },
      {
        id: 5,
        title: 'L’Attachement',
        author: 'Daniel Siegel',
        category: 'Livre',
        description: 'Un ouvrage de Daniel Siegel consacré à l’attachement.',
        topics: ['Attachement'],
        link: '',
        image:
          'https://cdn.cultura.com/cdn-cgi/image/width%3D830/media/pim/TITELIVE/1_9791037502889_1_75.jpg',
      },
      {
        id: 6,
        title: 'Les liens d’attachement – 100 % illustré',
        author: 'Gwenaëlle Persiaux',
        category: 'Livre',
        description:
          'De l’enfance à l’âge adulte, comprendre comment se construisent des liens forts et sécurisants.',
        topics: ['Attachement'],
        link: '',
        image:
          'https://www.satas.com/10070-large_default/les-liens-d-attachement-100-illustre-de-l-enfance-a-l-age-adulte.jpg',
      },
      {
        id: 7,
        title:
          'Constellations familiales : Comprendre les mécanismes des pathologies familiales',
        author: 'Bert Hellinger',
        category: 'Livre',
        description:
          'Un ouvrage autour des constellations familiales et des mécanismes qui traversent les systèmes familiaux.',
        topics: ['Systémie', 'Transgénérationnel'],
        link: '',
        image:
          'https://www.souffledor.fr/2401-large_default_2x/constellations-familiales.jpg',
      },
    ],
  },

  contact: {
    eyebrow: 'Pour aller plus loin',
    title: 'Chaque chemin commence par une découverte.',
    description:
      'Une question sur une ressource ou envie d’échanger autour de votre cheminement ?',
    buttonLabel: 'Me contacter',
    buttonLink: '/contact',
  },
}

const pageContent = ref<ResourcesPageContent>(fallbackContent)

onMounted(async () => {
  try {
    pageContent.value =
      await getPublishedPage<ResourcesPageContent>('ressources')
  } catch (error) {
    console.error(
      'Impossible de charger la page Ressources depuis D1 :',
      error,
    )
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <ResourcesPageContentView
    v-if="!loading"
    :content="pageContent"
  />

  <div
    v-else
    class="flex min-h-screen items-center justify-center bg-cream"
  >
    <p class="text-sm text-forest/60">
      Chargement des ressources...
    </p>
  </div>
</template>

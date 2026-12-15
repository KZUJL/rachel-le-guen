
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import HomePageContentView from '../components/home/HomePageContentView.vue'
import { getPublishedPage } from '../services/pagesService'
import type { HomePageContent } from '../services/pagesService'

// Contenu de secours utilisé tant qu'aucune version n'est publiée.
const fallbackContent: HomePageContent = {
  hero: {
    eyebrow: 'Au cœur de la relation',
    title: 'Améliorer votre bien-être',
    titleHighlight: 'émotionnel et relationnel.',
    description: 'Je vous accompagne vers une meilleure conscience de vous-même, pour vivre vos choix de vie de manière authentique, en toute circonstance.',
    signature: 'Un cœur accord dans un corps en chœur.',
    image: '/images/rachel-le-guen.png',
    imageAlt: 'Rachel Le Guen',
    quote: 'La science de se sentir assez en sécurité pour aimer la vie et prendre le risque de vivre.',
    quoteAuthor: 'DEB DANA',
  },
  presentation: {
    eyebrow: 'Faire connaissance',
    title: 'Mieux comprendre ce qui se joue dans nos relations.',
    paragraphs: [
      'Vous rencontrez des difficultés dans vos relations personnelles, familiales, amoureuses ou professionnelles ? Vous ressentez des freins ou des blocages lorsqu’il s’agit de prendre des décisions et de faire des choix ?',
      'Je vous accompagne pour apprendre à observer et à identifier ce qui vous appartient réellement et ce dont vous avez hérité. Cette prise de conscience peut vous aider à orienter vos choix et vos actions vers votre plein épanouissement.',
      'Les accompagnements que je propose, en individuel, en couple et en systémie de groupe, sont autant d’espaces pour contacter, réaliser et vivre sa vulnérabilité et sa puissance.',
      'L’attachement, la sécurité intérieure et la régulation émotionnelle sont également des pistes pour mieux se connaître et retrouver ses ressources.',
    ],
    button: {
      label: 'Découvrir les accompagnements',
      link: '/therapie',
    },
  },
  activities: {
    eyebrow: 'Mes activités',
    title: 'Différents espaces d’accompagnement et de transmission.',
    items: [
      {
        number: '01',
        title: 'Thérapie',
        description: 'Des accompagnements en individuel, en couple et en systémie de groupe.',
        link: '/therapie',
        linkLabel: 'Découvrir',
      },
      {
        number: '02',
        title: 'Supervision professionnelle',
        description: 'Découvrir les propositions de supervision professionnelle.',
        link: '/supervision',
        linkLabel: 'Découvrir',
      },
      {
        number: '03',
        title: 'Formations',
        description: 'Formations en constellations familiales systémiques et Neuro Constellations d’Attachement.',
        link: '/formation',
        linkLabel: 'Découvrir',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Prenons le temps d’échanger.',
    description: 'Vous souhaitez en savoir plus sur les accompagnements proposés ou prendre contact ?',
    button: {
      label: 'Me contacter',
      link: '/contact',
    },
  },
}

const content = ref<HomePageContent>(fallbackContent)

onMounted(async () => {
  try {
    content.value = await getPublishedPage('accueil')
  } catch (error) {
    console.info('Aucune version publiée : utilisation du contenu de secours.')
  }
})
</script>

<template>
  <HomePageContentView :content="content" />
</template>

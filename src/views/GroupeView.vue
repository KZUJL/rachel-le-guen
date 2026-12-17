
<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  getPublishedPage,
  type SystemicConstellationsPageContent,
} from '../services/pagesService'
import SystemicConstellationsPageContentView from '../components/constellations/SystemicConstellationsPageContentView.vue'

const fallbackContent: SystemicConstellationsPageContent = {
  hero: {
    eyebrow: 'Au cœur des liens',
    title: 'Les constellations',
    titleHighlight: 'systémiques',
    description:
      'Rendre visibles les intrications relationnelles, prendre conscience des loyautés invisibles et explorer de nouvelles possibilités dans nos liens familiaux, amicaux et professionnels.',
    primaryButtonLabel: 'Se renseigner sur les constellations',
    secondaryButtonLabel: 'Découvrir le fonctionnement',
  },

  introduction: {
    eyebrow: 'Une approche systémique',
    title: 'Comprendre ce qui se joue dans nos liens.',
    paragraphs: [
      'Nos relations peuvent être traversées par des histoires, des émotions et des loyautés qui ne sont pas toujours conscientes.',
      "Les ateliers systémiques proposent de s'appuyer sur la dynamique d'un groupe réuni en constellation pour rendre visibles certaines intrications relationnelles, réaliser l'ampleur des enchevêtrements émotionnels et oser des expériences relationnelles correctrices.",
      'Il s’agit de prendre conscience de ce qui nous appartient réellement et de ce dont nous avons hérité, afin de retrouver une place plus juste dans nos différents champs de vie.',
    ],
    quote:
      "S'appuyer sur les ressentis du groupe, laisser le système trouver son nouveau point d'équilibre où notre individualité est pleinement incluse et a une juste place.",
    quoteAuthor: 'Les ateliers systémiques',
  },

  benefits: {
    eyebrow: "L'expérience systémique",
    title: 'Ce que permet le travail en constellation.',
    description:
      'Une expérience collective qui permet de porter un autre regard sur les liens et les dynamiques relationnelles.',
    items: [
      {
        title: 'Rendre visibles les liens',
        description:
          'Mettre en lumière certaines intrications relationnelles et dynamiques parfois difficiles à percevoir au quotidien.',
      },
      {
        title: 'Explorer les loyautés invisibles',
        description:
          'Prendre conscience des histoires et des héritages qui peuvent influencer notre place dans les différents systèmes auxquels nous appartenons.',
      },
      {
        title: 'Ouvrir de nouvelles possibilités',
        description:
          'Oser des expériences relationnelles correctrices et retrouver une place plus juste dans ses relations.',
      },
    ],
  },

  roles: {
    eyebrow: 'Participer à un atelier',
    title: 'Deux façons de prendre part à l’expérience.',
    description:
      'Lors d’un atelier systémique, chacun peut participer en tant que constellant ou représentant.',
    items: [
      {
        title: 'Le constellant',
        intro:
          'Le constellant est la personne qui souhaite travailler sur une situation ou une problématique personnelle.',
        points: [
          'Présenter une situation ou une problématique à explorer.',
          'Être accompagné dans la mise en place de sa constellation.',
          'Observer les dynamiques relationnelles qui se révèlent au cours de l’expérience.',
        ],
      },
      {
        title: 'Le représentant',
        intro:
          'Le représentant prend part à la constellation d’une autre personne en incarnant un élément de son système.',
        points: [
          'Participer à l’expérience collective.',
          'S’appuyer sur ses ressentis au sein de la constellation.',
          'Contribuer à la dynamique du groupe, sans avoir à exposer sa propre problématique.',
        ],
      },
    ],
  },

  particularity: {
    eyebrow: 'Ma particularité',
    title:
      "Une lecture systémique enrichie par le travail sur l'attachement.",
    paragraphs: [
      "Spécialisée dans la guérison des traumas d'attachement et le traitement des dissociations, Rachel associe la clinique et la lecture psychogénéalogique.",
      "Dans le champ de l'atelier systémique, elle porte une attention particulière aux états dissociatifs portés par les différents membres du système.",
      "Elle allie la force de la réparation symbolique à la puissance de la régulation du système nerveux en lien avec les blessures d'attachement.",
    ],
    quote:
      'Une attention particulière à la sécurité nécessaire pour traverser ses freins et ses blocages inconscients hérités.',
  },

  safeguards: {
    eyebrow: "Le cadre de l'accompagnement",
    title: "La sécurité, une condition essentielle de l'expérience.",
    paragraphs: [
      'Poser une constellation est une expérience qui nécessite un contenant sécurisant. Chacun est seul juge de la personne qui lui fait ressentir une sécurité suffisante pour traverser ses freins et blocages inconscients hérités.',
      'C’est pourquoi Rachel demande à chaque constellant de venir faire l’expérience d’une constellation en tant que représentant avant de poser sa propre constellation.',
      'À la suite de cette participation, si vous souhaitez poser votre propre constellation, un questionnaire psychogénéalogique vous sera communiqué. C’est le début du processus.',
    ],
    stepsTitle: 'Un cheminement en plusieurs étapes.',
    steps: [
      {
        title: 'Participer comme représentant',
        description:
          'Découvrir l’expérience d’une constellation au sein du groupe.',
      },
      {
        title: 'Envisager sa propre constellation',
        description:
          'Après cette première expérience, exprimer le souhait de poser sa constellation.',
      },
      {
        title: 'Commencer le processus',
        description:
          'Recevoir et compléter le questionnaire psychogénéalogique.',
      },
    ],
  },

  formats: {
    eyebrow: 'Les modalités',
    title: 'Plusieurs formats de rencontre.',
    description:
      'Les constellations sont proposées en groupe ou en individuel, selon différents formats.',
    items: [
      {
        title: 'Les ateliers systémiques',
        description:
          'Des temps collectifs pour explorer les dynamiques relationnelles en s’appuyant sur les ressentis et la présence du groupe.',
      },
      {
        title: 'Les séances individuelles',
        description:
          'Un accompagnement adapté à une démarche personnelle et à une situation particulière.',
      },
      {
        title: 'Les séances en groupe',
        description:
          'Une expérience collective permettant de bénéficier de la dynamique et des interactions du groupe.',
      },
    ],
    individual: {
      title: 'En individuel',
      description:
        'Un format individuel est également proposé.',
    },
    group: {
      title: 'En groupe',
      description:
        "Les ateliers collectifs permettent de s'appuyer sur les ressentis et la dynamique du groupe.",
    },
  },

  locations: {
    eyebrow: 'Où se rencontrer ?',
    title: 'En présentiel ou à distance.',
    inPerson: {
      title: 'En présentiel',
      description:
        'Les ateliers se déroulent à l’adresse suivante :',
      address: "1 chemin des Loges\n22150 Plœuc-L'Hermitage",
    },
    remote: {
      title: 'À distance',
      description:
        'Pour les propositions à distance, vous pouvez utiliser le formulaire de prise de contact afin d’obtenir les renseignements nécessaires.',
      buttonLabel: 'Contacter Rachel',
    },
  },

  agenda: {
    eyebrow: "L'agenda",
    title: 'Les prochaines dates de séances en groupe.',
    description:
      'Retrouvez ici les prochaines dates des séances de constellations systémiques proposées par Rachel.',
    emptyTitle: 'Les prochaines dates arrivent bientôt.',
    emptyDescription:
      "Vous souhaitez participer à une séance de constellations systémiques ou obtenir davantage d'informations ? N'hésitez pas à contacter Rachel.",
    sessions: [],
  },

  contact: {
    eyebrow: 'Faire le premier pas',
    title:
      "Envie d'en savoir plus sur les constellations systémiques ?",
    description:
      'Pour connaître les prochaines dates, les modalités de participation ou simplement échanger autour de votre démarche, vous pouvez prendre contact avec Rachel.',
    buttonLabel: 'Prendre contact',
  },
}

const content = ref<SystemicConstellationsPageContent>(fallbackContent)

onMounted(async () => {
  try {
    content.value =
      await getPublishedPage<SystemicConstellationsPageContent>('groupe')
  } catch (error) {
    console.warn(
      'Impossible de charger le contenu publié de la page Constellations. Le contenu de secours est utilisé.',
      error,
    )
  }
})
</script>

<template>
  <SystemicConstellationsPageContentView :content="content" />
</template>


<script setup lang="ts">
import { onMounted, ref } from 'vue'
import {
  getPublishedPage,
  type ContactPageContent,
} from '../services/pagesService'
import ContactPageContentView from '../components/contact/ContactPageContentView.vue'

const fallbackContent: ContactPageContent = {
  hero: {
    eyebrow: 'Entrer en relation',
    title: 'Faisons le premier pas',
    titleHighlight: 'ensemble.',
    description:
      "Une question, une envie d'échanger ou le souhait d'être accompagné ? Je vous invite à me laisser un message. Je prendrai le temps de vous répondre.",
  },

  information: {
    eyebrow: 'Restons en lien',
    title: 'Un espace d’écoute commence parfois par quelques mots.',
    description:
      'Que votre démarche soit déjà claire ou encore hésitante, vous pouvez simplement prendre contact pour échanger.',
    email: 'coeur-accord2018@orange.fr',
    phone: '0689649725',
    location: 'Adresse à compléter',
    quote: 'La rencontre est déjà un premier mouvement.',
  },

  form: {
    eyebrow: 'Votre message',
    title: 'Prenons contact.',
    description: "Les champs marqués d'un astérisque sont obligatoires.",
    nameLabel: 'Votre nom *',
    emailLabel: 'Votre adresse e-mail *',
    subjectLabel: 'Objet de votre message',
    subjectPlaceholder: 'Choisir un sujet (facultatif)',
    subjects: [
      { value: 'Therapie', label: 'Thérapie / accompagnement' },
      { value: 'Supervision', label: 'Supervision professionnelle' },
      { value: 'Formation', label: 'Formation' },
      { value: 'Ateliers', label: 'Ateliers et stages' },
      { value: 'Autre', label: 'Autre demande' },
    ],
    messageLabel: 'Votre message *',
    messagePlaceholder:
      'Quelques mots sur votre démarche ou votre demande...',
    consentText:
      "J'accepte que mes informations soient utilisées pour répondre à ma demande. *",
    submitLabel: 'Envoyer mon message',
    privacyText:
      'Vos informations ne seront pas utilisées à d’autres fins que le traitement de votre demande.',
  },

  confirmation: {
    title: 'Merci pour votre message.',
    description:
      'Votre message a bien été pris en compte dans cette démonstration. La fonctionnalité d’envoi sera activée prochainement.',
    returnLabel: 'Revenir au formulaire',
  },
}

const content = ref<ContactPageContent>(fallbackContent)

onMounted(async () => {
  try {
    content.value =
      await getPublishedPage<ContactPageContent>('contact')
  } catch (error) {
    console.warn(
      'Impossible de charger le contenu publié de la page Contact. Le contenu de secours est utilisé.',
      error,
    )
  }
})
</script>

<template>
  <ContactPageContentView :content="content" />
</template>

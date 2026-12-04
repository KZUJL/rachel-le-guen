
<script setup lang="ts">
import { ref } from 'vue'
import { Mail, MapPin, Phone, Send, Heart } from 'lucide-vue-next'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
  consent: false,
})

const submitted = ref(false)

function handleSubmit() {
  // Envoi à connecter à l'API backend ultérieurement
  console.log('Formulaire :', form.value)

  submitted.value = true
}
</script>

<template>
  <div class="bg-cream">

    <!-- INTRODUCTION -->
    <section class="relative overflow-hidden px-6 py-20 lg:py-28">
      <div class="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sage/70 blur-3xl"></div>
      <div class="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft blur-3xl"></div>

      <div class="relative mx-auto max-w-4xl text-center">
        <span class="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-forest">
          <span class="h-px w-9 bg-forest"></span>
          Entrer en relation
          <span class="h-px w-9 bg-forest"></span>
        </span>

        <h1 class="mt-7 font-display text-5xl leading-tight text-forest sm:text-6xl lg:text-7xl">
          Faisons le premier pas
          <span class="block italic text-[#B47E8D]">ensemble.</span>
        </h1>

        <p class="mx-auto mt-7 max-w-2xl text-lg leading-8 text-text-main/70">
          Une question, une envie d'échanger ou le souhait d'être accompagné ?
          Je vous invite à me laisser un message. Je prendrai le temps de vous répondre.
        </p>
      </div>
    </section>

    <!-- FORMULAIRE ET INFORMATIONS -->
    <section class="px-6 pb-24 lg:px-10">
      <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">

        <!-- INFORMATIONS -->
        <aside class="flex flex-col justify-between rounded-[2rem] bg-forest p-8 text-white sm:p-10">
          <div>
            <span class="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
              Restons en lien
            </span>

            <h2 class="mt-5 font-display text-3xl leading-snug sm:text-4xl">
              Un espace d'écoute commence parfois par quelques mots.
            </h2>

            <p class="mt-6 leading-8 text-white/75">
              Que votre démarche soit déjà claire ou encore hésitante,
              vous pouvez simplement prendre contact pour échanger.
            </p>

            <div class="mt-12 space-y-8">
              <div class="flex items-start gap-4">
                <div class="rounded-full bg-white/10 p-3">
                  <Mail :size="20" />
                </div>
                <div>
                  <p class="text-sm text-white/60">E-mail</p>
                  <p class="mt-1 font-medium">coeur-accord2018@orange.fr</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="rounded-full bg-white/10 p-3">
                  <Phone :size="20" />
                </div>
                <div>
                  <p class="text-sm text-white/60">Téléphone</p>
                  <p class="mt-1 font-medium">0689649725</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="rounded-full bg-white/10 p-3">
                  <MapPin :size="20" />
                </div>
                <div>
                  <p class="text-sm text-white/60">Lieu de consultation</p>
                  <p class="mt-1 font-medium">Adresse à compléter</p>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-16 border-t border-white/15 pt-7">
            <p class="font-display text-xl italic text-white/90">
              « La rencontre est déjà un premier mouvement. »
            </p>
          </div>
        </aside>

        <!-- FORMULAIRE -->
        <div class="rounded-[2rem] border border-text-main/5 bg-white p-7 shadow-sm sm:p-10 lg:p-12">

          <div v-if="!submitted">
            <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
              Votre message
            </span>

            <h2 class="mt-4 font-display text-3xl text-forest sm:text-4xl">
              Prenons contact.
            </h2>

            <p class="mt-3 text-sm leading-7 text-text-main/65">
              Les champs marqués d'un astérisque sont obligatoires.
            </p>

            <form class="mt-9 space-y-6" @submit.prevent="handleSubmit">

              <div class="grid gap-6 sm:grid-cols-2">
                <div>
                  <label for="name" class="mb-2 block text-sm font-medium text-text-main">
                    Votre nom *
                  </label>
                  <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    required
                    autocomplete="name"
                    placeholder="Votre nom"
                    class="w-full rounded-xl border border-text-main/10 bg-cream/60 px-4 py-3.5 text-sm outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10"
                  />
                </div>

                <div>
                  <label for="email" class="mb-2 block text-sm font-medium text-text-main">
                    Votre adresse e-mail *
                  </label>
                  <input
                    id="email"
                    v-model="form.email"
                    type="email"
                    required
                    autocomplete="email"
                    placeholder="vous@exemple.fr"
                    class="w-full rounded-xl border border-text-main/10 bg-cream/60 px-4 py-3.5 text-sm outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10"
                  />
                </div>
              </div>

              <div>
                <label for="subject" class="mb-2 block text-sm font-medium text-text-main">
                  Objet de votre message
                </label>
                <select
                  id="subject"
                  v-model="form.subject"
                  class="w-full rounded-xl border border-text-main/10 bg-cream/60 px-4 py-3.5 text-sm outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10"
                >
                  <option value="">Choisir un sujet (facultatif)</option>
                  <option value="Therapie">Thérapie / accompagnement</option>
                  <option value="Supervision">Supervision professionnelle</option>
                  <option value="Formation">Formation</option>
                  <option value="Ateliers">Ateliers et stages</option>
                  <option value="Autre">Autre demande</option>
                </select>
              </div>

              <div>
                <label for="message" class="mb-2 block text-sm font-medium text-text-main">
                  Votre message *
                </label>
                <textarea
                  id="message"
                  v-model="form.message"
                  required
                  rows="6"
                  placeholder="Quelques mots sur votre démarche ou votre demande..."
                  class="w-full resize-y rounded-xl border border-text-main/10 bg-cream/60 px-4 py-3.5 text-sm leading-7 outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10"
                ></textarea>
              </div>

              <label class="flex items-start gap-3 text-sm leading-6 text-text-main/65">
                <input
                  v-model="form.consent"
                  type="checkbox"
                  required
                  class="mt-1 h-4 w-4 accent-[#42654A]"
                />
                <span>
                  J'accepte que mes informations soient utilisées pour répondre
                  à ma demande. *
                </span>
              </label>

              <button
                type="submit"
                class="inline-flex w-full items-center justify-center gap-3 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90 sm:w-auto"
              >
                Envoyer mon message
                <Send :size="16" />
              </button>

              <p class="text-xs leading-6 text-text-main/50">
                Vos informations ne seront pas utilisées à d'autres fins que
                le traitement de votre demande.
              </p>
            </form>
          </div>

          <!-- CONFIRMATION VISUELLE -->
          <div v-else class="flex min-h-[500px] flex-col items-center justify-center text-center">
            <div class="rounded-full bg-sage p-5 text-forest">
              <Heart :size="32" />
            </div>

            <h2 class="mt-7 font-display text-3xl text-forest">
              Merci pour votre message.
            </h2>

            <p class="mt-4 max-w-md leading-8 text-text-main/70">
              Votre message a bien été pris en compte dans cette démonstration.
              La fonctionnalité d'envoi sera activée prochainement.
            </p>

            <button
              @click="submitted = false"
              class="mt-8 text-sm font-medium text-forest underline underline-offset-4"
            >
              Revenir au formulaire
            </button>
          </div>

        </div>
      </div>
    </section>

  </div>
</template>

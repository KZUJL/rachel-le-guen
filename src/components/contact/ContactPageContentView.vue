
<script setup lang="ts">
import { ref, toRef } from 'vue'
import { Mail, MapPin, Phone, Send, Heart } from 'lucide-vue-next'
import type { ContactPageContent } from '../../services/pagesService'

const props = defineProps<{
  content: ContactPageContent
}>()

const content = toRef(props, 'content')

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
          {{ content.hero.eyebrow }}
          <span class="h-px w-9 bg-forest"></span>
        </span>

        <h1 class="mt-7 font-display text-5xl leading-tight text-forest sm:text-6xl lg:text-7xl">
          {{ content.hero.title }}
          <span class="block italic text-[#B47E8D]">
            {{ content.hero.titleHighlight }}
          </span>
        </h1>

        <p class="mx-auto mt-7 max-w-2xl text-lg leading-8 text-text-main/70">
          {{ content.hero.description }}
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
              {{ content.information.eyebrow }}
            </span>

            <h2 class="mt-5 font-display text-3xl leading-snug sm:text-4xl">
              {{ content.information.title }}
            </h2>

            <p class="mt-6 leading-8 text-white/75">
              {{ content.information.description }}
            </p>

            <div class="mt-12 space-y-8">

              <div class="flex items-start gap-4">
                <div class="rounded-full bg-white/10 p-3">
                  <Mail :size="20" />
                </div>
                <div>
                  <p class="text-sm text-white/60">E-mail</p>
                  <p class="mt-1 font-medium">
                    {{ content.information.email }}
                  </p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="rounded-full bg-white/10 p-3">
                  <Phone :size="20" />
                </div>
                <div>
                  <p class="text-sm text-white/60">Téléphone</p>
                  <p class="mt-1 font-medium">
                    {{ content.information.phone }}
                  </p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="rounded-full bg-white/10 p-3">
                  <MapPin :size="20" />
                </div>
                <div>
                  <p class="text-sm text-white/60">Lieu de consultation</p>
                  <p class="mt-1 font-medium whitespace-pre-line">
                    {{ content.information.location }}
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div class="mt-16 border-t border-white/15 pt-7">
            <p class="font-display text-xl italic text-white/90">
              « {{ content.information.quote }} »
            </p>
          </div>
        </aside>

        <!-- FORMULAIRE -->
        <div class="rounded-[2rem] border border-text-main/5 bg-white p-7 shadow-sm sm:p-10 lg:p-12">

          <div v-if="!submitted">
            <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
              {{ content.form.eyebrow }}
            </span>

            <h2 class="mt-4 font-display text-3xl text-forest sm:text-4xl">
              {{ content.form.title }}
            </h2>

            <p class="mt-3 text-sm leading-7 text-text-main/65">
              {{ content.form.description }}
            </p>

            <form class="mt-9 space-y-6" @submit.prevent="handleSubmit">

              <div class="grid gap-6 sm:grid-cols-2">
                <div>
                  <label for="name" class="mb-2 block text-sm font-medium text-text-main">
                    {{ content.form.nameLabel }}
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
                    {{ content.form.emailLabel }}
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
                  {{ content.form.subjectLabel }}
                </label>
                <select
                  id="subject"
                  v-model="form.subject"
                  class="w-full rounded-xl border border-text-main/10 bg-cream/60 px-4 py-3.5 text-sm outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10"
                >
                  <option value="">
                    {{ content.form.subjectPlaceholder }}
                  </option>

                  <option
                    v-for="subject in content.form.subjects"
                    :key="subject.value"
                    :value="subject.value"
                  >
                    {{ subject.label }}
                  </option>
                </select>
              </div>

              <div>
                <label for="message" class="mb-2 block text-sm font-medium text-text-main">
                  {{ content.form.messageLabel }}
                </label>
                <textarea
                  id="message"
                  v-model="form.message"
                  required
                  rows="6"
                  :placeholder="content.form.messagePlaceholder"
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
                  {{ content.form.consentText }}
                </span>
              </label>

              <button
                type="submit"
                class="inline-flex w-full items-center justify-center gap-3 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90 sm:w-auto"
              >
                {{ content.form.submitLabel }}
                <Send :size="16" />
              </button>

              <p class="text-xs leading-6 text-text-main/50">
                {{ content.form.privacyText }}
              </p>
            </form>
          </div>

          <!-- CONFIRMATION VISUELLE -->
          <div
            v-else
            class="flex min-h-[500px] flex-col items-center justify-center text-center"
          >
            <div class="rounded-full bg-sage p-5 text-forest">
              <Heart :size="32" />
            </div>

            <h2 class="mt-7 font-display text-3xl text-forest">
              {{ content.confirmation.title }}
            </h2>

            <p class="mt-4 max-w-md leading-8 text-text-main/70">
              {{ content.confirmation.description }}
            </p>

            <button
              @click="submitted = false"
              class="mt-8 text-sm font-medium text-forest underline underline-offset-4"
            >
              {{ content.confirmation.returnLabel }}
            </button>
          </div>

        </div>
      </div>
    </section>

  </div>
</template>


<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import type { HomePageContent } from '../../services/pagesService'

defineProps<{
  content: HomePageContent
}>()
</script>

<template>
  <div class="min-h-screen bg-cream text-text-main">
    <main>
      <!-- PRESENTATION PRINCIPALE -->
      <section class="relative overflow-hidden">
        <div class="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div class="relative z-10">
            <span class="mb-7 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-forest">
              <span class="h-px w-9 bg-forest"></span>
              {{ content.hero.eyebrow }}
            </span>

            <h1 class="max-w-2xl font-display text-5xl leading-[1.13] text-forest sm:text-6xl lg:text-7xl">
              {{ content.hero.title }}
              <span class="italic text-[#B47E8D]">{{ content.hero.titleHighlight }}</span>
            </h1>

            <p class="mt-8 max-w-lg text-lg leading-8 text-text-main/75">
              {{ content.hero.description }}
            </p>

            <div class="mt-12 flex items-center gap-4">
              <div class="h-px w-12 bg-rose-muted"></div>
              <p class="font-display text-lg italic text-forest/80">
                {{ content.hero.signature }}
              </p>
            </div>
          </div>

          <!-- PHOTO DE RACHEL -->
          <div class="relative mx-auto w-full max-w-xl pb-20 sm:pb-16 lg:pb-0">
            <div class="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-sage"></div>
            <div class="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-rose-soft"></div>

            <div class="relative aspect-[4/5] overflow-hidden rounded-t-[48%] rounded-b-[48%]">
              <img
                :src="content.hero.image"
                :alt="content.hero.imageAlt"
                class="h-full w-full object-cover object-center"
              />
            </div>

            <!-- CITATION -->
            <div
              class="relative z-10 mx-2 -mt-10 rounded-2xl bg-white/95 p-5 shadow-lg
                sm:absolute sm:-bottom-5 sm:left-0 sm:mx-0 sm:mt-0 sm:-left-12"
            >
              <p class="font-display text-lg italic leading-snug text-forest">
                "{{ content.hero.quote }}"
              </p>
              <p class="mt-1 text-sm font-medium text-forest">
                {{ content.hero.quoteAuthor }}
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- PRESENTATION -->
      <section
        id="presentation"
        class="scroll-mt-10 bg-sage/60 px-6 py-20 lg:py-24"
      >
        <div class="mx-auto max-w-5xl">
          <div class="mx-auto max-w-3xl text-center">
            <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
              {{ content.presentation.eyebrow }}
            </span>

            <h2 class="mt-5 font-display text-4xl leading-tight text-forest sm:text-5xl">
              {{ content.presentation.title }}
            </h2>
          </div>

          <div class="mx-auto mt-10 max-w-3xl space-y-6 text-base leading-8 text-text-main/80">
            <p
              v-for="(paragraph, index) in content.presentation.paragraphs"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>

          <div class="mt-12 text-center">
            <RouterLink
              :to="content.presentation.button.link"
              class="inline-flex items-center gap-3 rounded-full border border-forest px-7 py-3 text-sm font-medium text-forest transition hover:bg-forest hover:text-white"
            >
              {{ content.presentation.button.label }}
              <ArrowRight :size="17" />
            </RouterLink>
          </div>
        </div>
      </section>

      <!-- LES ACTIVITES -->
      <section class="px-6 py-20 lg:px-10 lg:py-24">
        <div class="mx-auto max-w-7xl">
          <div class="text-center">
            <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
              {{ content.activities.eyebrow }}
            </span>
            <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
              {{ content.activities.title }}
            </h2>
          </div>

          <div class="mt-12 grid gap-5 md:grid-cols-3">
            <RouterLink
              v-for="activity in content.activities.items"
              :key="activity.number"
              :to="activity.link"
              class="group rounded-[2rem] bg-[#F1EDE3] p-8 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span class="font-display text-4xl italic text-forest/40">
                {{ activity.number }}
              </span>
              <h3 class="mt-8 font-display text-3xl text-forest">
                {{ activity.title }}
              </h3>
              <p class="mt-4 text-sm leading-7 text-text-main/75">
                {{ activity.description }}
              </p>
              <span class="mt-7 inline-block text-sm font-semibold text-forest">
                {{ activity.linkLabel }} →
              </span>
            </RouterLink>
          </div>
        </div>
      </section>

      <!-- CONTACT -->
      <section class="px-6 py-24 lg:px-10">
        <div class="mx-auto max-w-4xl rounded-[2rem] bg-rose-soft px-8 py-14 text-center sm:px-14">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.contact.eyebrow }}
          </span>

          <h2 class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl">
            {{ content.contact.title }}
          </h2>

          <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
            {{ content.contact.description }}
          </p>

          <RouterLink
            :to="content.contact.button.link"
            class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest/90 px-8 py-2 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
          >
            {{ content.contact.button.label }}
            <ArrowRight :size="17" />
          </RouterLink>
        </div>
      </section>
    </main>
  </div>
</template>

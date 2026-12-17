
<script setup lang="ts">
import {
  Users,
  Brain,
  CalendarDays,
  ArrowRight,
  GraduationCap,
  ExternalLink,
} from 'lucide-vue-next'
import type { TrainingPageContent } from '../../services/pagesService'

defineProps<{
  content: TrainingPageContent
}>()

const programVisuals = {
  '01': {
    icon: Users,
    background: 'bg-rose-soft',
  },
  '02': {
    icon: GraduationCap,
    background: 'bg-sage',
  },
  '03': {
    icon: Brain,
    background: 'bg-[#F1EDE3]',
  },
}
</script>

<template>
  <div class="bg-cream">

    <!-- HERO -->
    <section class="relative isolate overflow-hidden px-6 py-20 lg:py-28">

      <!-- Halos décoratifs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sage/70 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft blur-3xl"
      ></div>

      <div class="relative z-10 mx-auto max-w-4xl text-center">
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

        <div class="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#calendrier"
            class="inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1"
          >
            <CalendarDays :size="18" />
            {{ content.hero.calendarButtonLabel }}
          </a>

          <a
            href="#formations"
            class="inline-flex items-center gap-3 rounded-full border border-forest px-7 py-4 text-sm font-medium text-forest transition hover:bg-sage"
          >
            {{ content.hero.formationsButtonLabel }}
            <ArrowRight :size="17" />
          </a>
        </div>
      </div>
    </section>

    <!-- PRESENTATION -->
    <section class="bg-white px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">

        <div>
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.presentation.eyebrow }}
          </span>

          <h2 class="mt-5 font-display text-4xl leading-tight text-forest sm:text-5xl">
            {{ content.presentation.title }}
          </h2>

          <div class="mt-7 space-y-5 text-base leading-8 text-text-main/75">
            <p
              v-for="(paragraph, index) in content.presentation.paragraphs"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>

          <a
            :href="content.presentation.buttonLink"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:gap-4"
          >
            {{ content.presentation.buttonLabel }}
            <ExternalLink :size="16" />
          </a>
        </div>

        <div class="relative">
          <div class="absolute -right-5 -top-5 h-40 w-40 rounded-full bg-rose-soft"></div>

          <div class="relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-[2rem] bg-sage p-8 sm:p-10">
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
              <GraduationCap :size="28" />
            </div>

            <div>
              <p class="font-display text-3xl leading-snug text-forest sm:text-4xl">
                {{ content.presentation.highlight }}
              </p>

              <p class="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-forest/60">
                {{ content.presentation.highlightSignature }}
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- FORMATIONS -->
    <section
      id="formations"
      class="relative isolate overflow-hidden bg-cream px-6 py-20 lg:px-10 lg:py-24"
    >

      <!-- Halos décoratifs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-rose-soft/80 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-sage/70 blur-3xl"
      ></div>

      <div class="relative z-10 mx-auto max-w-7xl">

        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.formations.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.formations.title }}
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            {{ content.formations.description }}
          </p>
        </div>

        <div class="mt-14 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">

          <article
            v-for="program in content.formations.items"
            :key="program.number"
            class="flex flex-col overflow-hidden rounded-[2rem] border border-text-main/5 bg-white"
          >
            <div
              :class="[
                'p-8 sm:p-9',
                programVisuals[program.number as keyof typeof programVisuals]?.background ?? 'bg-sage',
              ]"
            >
              <div class="flex items-center justify-between">
                <span class="font-display text-4xl italic text-forest/40">
                  {{ program.number }}
                </span>

                <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
                  <component
                    :is="programVisuals[program.number as keyof typeof programVisuals]?.icon ?? GraduationCap"
                    :size="25"
                  />
                </div>
              </div>

              <p class="mt-8 text-xs font-medium uppercase tracking-[0.16em] text-forest/60">
                Formation professionnelle
              </p>

              <h3 class="mt-3 font-display text-2xl leading-tight text-forest sm:text-3xl">
                {{ program.title }}
              </h3>

              <p class="mt-4 font-medium text-forest/80">
                {{ program.subtitle }}
              </p>
            </div>

            <div class="flex flex-1 flex-col p-8 sm:p-9">
              <p class="leading-8 text-text-main/70">
                {{ program.description }}
              </p>

              <ul class="mt-7 space-y-3 border-t border-text-main/10 pt-6">
                <li
                  v-for="(detail, index) in program.details"
                  :key="index"
                  class="flex items-start gap-3 text-sm leading-6 text-text-main/65"
                >
                  <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest"></span>
                  {{ detail }}
                </li>
              </ul>

              <a
                :href="program.url"
                target="_blank"
                rel="noopener noreferrer"
                class="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-forest transition hover:gap-5"
              >
                Programme et inscription
                <ExternalLink :size="16" />
              </a>
            </div>
          </article>

        </div>
      </div>
    </section>

    <!-- NEURO CONSTELLATIONS -->
    <section class="bg-sage/50 px-6 py-16 lg:px-10">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">

        <div class="max-w-2xl">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.neuroConstellations.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-3xl text-forest sm:text-4xl">
            {{ content.neuroConstellations.title }}
          </h2>

          <p class="mt-4 leading-8 text-text-main/70">
            {{ content.neuroConstellations.description }}
          </p>

          <p class="mt-3 text-sm text-text-main/60">
            {{ content.neuroConstellations.details }}
          </p>
        </div>

        <RouterLink
          :to="content.neuroConstellations.buttonLink"
          class="inline-flex shrink-0 items-center gap-3 rounded-full border border-forest px-7 py-3 text-sm font-medium text-forest transition hover:bg-forest hover:text-white"
        >
          {{ content.neuroConstellations.buttonLabel }}
          <ArrowRight :size="17" />
        </RouterLink>

      </div>
    </section>

    <!-- CALENDRIER -->
    <section id="calendrier" class="bg-white px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-6xl">
        <div class="mx-auto max-w-3xl text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            {{ content.agenda.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.agenda.title }}
          </h2>

          <p class="mt-5 leading-8 text-text-main/65">
            {{ content.agenda.description }}
          </p>
        </div>

        <div class="mx-auto mt-14 max-w-3xl rounded-[1.75rem] bg-cream px-8 py-12 text-center sm:px-12">
          <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage text-forest">
            <CalendarDays :size="28" />
          </div>

          <h3 class="mt-6 font-display text-2xl text-forest sm:text-3xl">
            {{ content.agenda.emptyTitle }}
          </h3>

          <p class="mx-auto mt-4 max-w-xl leading-8 text-text-main/65">
            {{ content.agenda.emptyDescription }}
          </p>

          <RouterLink
            :to="content.agenda.buttonLink"
            class="mt-7 inline-flex items-center gap-3 rounded-full bg-forest px-7 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
          >
            {{ content.agenda.buttonLabel }}
            <ArrowRight :size="17" />
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- CONTACT -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-24 lg:px-10">

      <!-- Halos décoratifs -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sage/50 blur-3xl"
      ></div>

      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft/70 blur-3xl"
      ></div>

      <div class="relative z-10 mx-auto max-w-4xl rounded-[2rem] bg-rose-soft px-8 py-14 text-center sm:px-14">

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
          :to="content.contact.buttonLink"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          {{ content.contact.buttonLabel }}
          <ArrowRight :size="17" />
        </RouterLink>

      </div>
    </section>

  </div>
</template>

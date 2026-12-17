
<script setup lang="ts">
import {
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
} from 'lucide-vue-next'

import type { SupervisionPageContent } from '../../services/pagesService'

defineProps<{
  content: SupervisionPageContent
}>()
</script>

<template>
  <div class="bg-cream">

    <!-- HERO -->
    <section class="relative isolate overflow-hidden px-6 py-24 lg:py-32">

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

        <RouterLink
          to="/contact"
          class="mt-9 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          {{ content.hero.buttonLabel }}
          <ArrowRight :size="17" />
        </RouterLink>

      </div>
    </section>

    <!-- INTRODUCTION -->
    <section class="bg-white px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-4xl text-center">

        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
          {{ content.introduction.eyebrow }}
        </span>

        <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
          {{ content.introduction.title }}
        </h2>

        <div class="mx-auto mt-8 max-w-3xl">
          <p
            v-for="(paragraph, index) in content.introduction.paragraphs"
            :key="index"
            :class="[
              'text-base leading-8 text-text-main/70',
              index > 0 ? 'mt-5' : '',
            ]"
          >
            {{ paragraph }}
          </p>
        </div>

      </div>
    </section>

    <!-- LES DEUX DIMENSIONS -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-20 lg:px-10 lg:py-24">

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
            {{ content.dimensions.eyebrow }}
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            {{ content.dimensions.title }}
          </h2>
        </div>

        <div class="mt-12 grid gap-7 md:grid-cols-2">

          <!-- EXIGENCE ETHIQUE -->
          <article class="rounded-[2rem] bg-rose-soft p-8 sm:p-10">

            <div class="flex items-center justify-between">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
                <ShieldCheck :size="29" />
              </div>

              <span class="font-display text-5xl italic text-forest/25">
                01
              </span>
            </div>

            <h3 class="mt-7 font-display text-3xl text-forest">
              {{ content.dimensions.ethical.title }}
            </h3>

            <div class="mt-5 space-y-4 leading-8 text-text-main/70">
              <p
                v-for="(paragraph, index) in content.dimensions.ethical.paragraphs"
                :key="index"
              >
                {{ paragraph }}
              </p>
            </div>

          </article>

          <!-- SANTE PERSONNELLE -->
          <article class="rounded-[2rem] bg-sage p-8 sm:p-10">

            <div class="flex items-center justify-between">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
                <HeartHandshake :size="29" />
              </div>

              <span class="font-display text-5xl italic text-forest/25">
                02
              </span>
            </div>

            <h3 class="mt-7 font-display text-3xl text-forest">
              {{ content.dimensions.personal.title }}
            </h3>

            <div class="mt-5 space-y-4 leading-8 text-text-main/70">
              <p
                v-for="(paragraph, index) in content.dimensions.personal.paragraphs"
                :key="index"
              >
                {{ paragraph }}
              </p>
            </div>

          </article>

        </div>
      </div>
    </section>

    <!-- EN QUELQUES MOTS -->
    <section class="bg-white px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-4xl text-center">

        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
          {{ content.summary.eyebrow }}
        </span>

        <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
          {{ content.summary.title }}
        </h2>

        <div class="mx-auto mt-8 max-w-3xl rounded-[2rem] bg-cream p-8 sm:p-12">

          <p
            v-for="(paragraph, index) in content.summary.paragraphs"
            :key="index"
            :class="[
              'text-lg leading-9 text-text-main/75',
              index > 0 ? 'mt-5' : '',
            ]"
          >
            {{ paragraph }}
          </p>

        </div>

      </div>
    </section>

    <!-- CONTACT -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-24 lg:px-10">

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
          to="/contact"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          {{ content.contact.buttonLabel }}
          <ArrowRight :size="17" />
        </RouterLink>

      </div>
    </section>

  </div>
</template>

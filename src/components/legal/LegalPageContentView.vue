
<script setup lang="ts">
import type { LegalPageContent } from '../../services/pagesService'

defineProps<{
  content: LegalPageContent
}>()
</script>

<template>
  <div class="min-h-screen bg-cream">
    <!-- INTRODUCTION -->
    <section class="relative overflow-hidden px-6 py-20 lg:py-28">
      <div
        class="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sage/70 blur-3xl"
      ></div>

      <div
        class="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-rose-soft blur-3xl"
      ></div>

      <div class="relative mx-auto max-w-4xl text-center">
        <span
          class="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-forest"
        >
          <span class="h-px w-9 bg-forest"></span>
          {{ content.hero.eyebrow }}
          <span class="h-px w-9 bg-forest"></span>
        </span>

        <h1
          class="mt-7 font-display text-4xl leading-tight text-forest sm:text-5xl lg:text-6xl"
        >
          {{ content.hero.title }}
        </h1>

        <p
          class="mx-auto mt-7 max-w-2xl text-base leading-8 text-text-main/70 sm:text-lg"
        >
          {{ content.hero.description }}
        </p>
      </div>
    </section>

    <!-- CONTENU -->
    <section class="px-6 pb-24 lg:px-10">
      <div class="mx-auto max-w-4xl">
        <article
          class="rounded-[2rem] border border-text-main/5 bg-white p-7 shadow-sm sm:p-10 lg:p-14"
        >
          <section
            v-for="(section, index) in content.sections"
            :key="`${index}-${section.title}`"
            class="py-7 first:pt-0 last:pb-0"
            :class="{ 'border-t border-text-main/10': index > 0 }"
          >
            <div class="flex items-start gap-5">
              <span
                class="mt-1 font-display text-xl italic text-[#B47E8D]"
              >
                {{ String(index + 1).padStart(2, '0') }}
              </span>

              <div class="min-w-0 flex-1">
                <h2
                  class="font-display text-2xl leading-snug text-forest sm:text-3xl"
                >
                  {{ section.title }}
                </h2>

                <div class="mt-5 space-y-4">
                  <p
                    v-for="(paragraph, paragraphIndex) in section.paragraphs"
                    :key="paragraphIndex"
                    class="text-sm leading-8 text-text-main/75 sm:text-base"
                  >
                    {{ paragraph }}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </article>

        <p class="mt-8 text-center text-xs leading-6 text-text-main/45">
          Rachel Le Guen · Accompagnement relationnel
        </p>
      </div>
    </section>
  </div>
</template>


<script setup lang="ts">
import {
  UserRound,
  UsersRound,
  MapPin,
  Video,
  ArrowRight,
  Euro,
} from 'lucide-vue-next'
</script>

<template>
  <div class="bg-cream">

    <!-- HERO -->
    <section class="relative isolate overflow-hidden px-6 py-24 lg:py-32">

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
          Au cœur de la relation
          <span class="h-px w-9 bg-forest"></span>
        </span>

        <h1 class="mt-7 font-display text-5xl leading-tight text-forest sm:text-6xl lg:text-7xl">
          Supervision
          <span class="block italic text-[#B47E8D]">
            professionnelle.
          </span>
        </h1>

        <p class="mx-auto mt-7 max-w-2xl text-lg leading-8 text-text-main/70">
          Je vous propose des supervisions professionnelles
          en ligne et en présentiel.
        </p>

        <RouterLink
          to="/contact"
          class="mt-9 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          Prendre contact
          <ArrowRight :size="17" />
        </RouterLink>
      </div>
    </section>

    <!-- PRESENTATION -->
    <section class="bg-white px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-4xl text-center">

        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
          Un espace de réflexion
        </span>

        <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
          La supervision professionnelle
        </h2>

        <div class="mx-auto mt-8 max-w-3xl space-y-5 text-base leading-8 text-text-main/70">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Integer posuere erat a ante venenatis dapibus posuere velit aliquet.
            Cras mattis consectetur purus sit amet fermentum.
          </p>

          <p>
            Maecenas faucibus mollis interdum. Donec sed odio dui.
            Aenean lacinia bibendum nulla sed consectetur.
            Vestibulum id ligula porta felis euismod semper.
          </p>

          <p>
            Curabitur blandit tempus porttitor. Nullam quis risus eget urna
            mollis ornare vel eu leo. Sed posuere consectetur est at lobortis.
          </p>
        </div>

      </div>
    </section>

    <!-- FORMATS DE SUPERVISION -->
    <section class="relative isolate overflow-hidden bg-cream px-6 py-20 lg:px-10 lg:py-24">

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
            Les accompagnements
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Les formats de supervision
          </h2>
        </div>

        <div class="mt-12 grid gap-7 md:grid-cols-2">

          <!-- SUPERVISION INDIVIDUELLE -->
          <article class="rounded-[2rem] bg-rose-soft p-8 sm:p-10">
            <div class="flex items-center justify-between">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
                <UserRound :size="29" />
              </div>

              <span class="font-display text-5xl italic text-forest/25">
                01
              </span>
            </div>

            <h3 class="mt-7 font-display text-3xl text-forest">
              Supervision individuelle
            </h3>

            <p class="mt-5 leading-8 text-text-main/70">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Integer posuere erat a ante venenatis dapibus posuere velit aliquet.
            </p>

            <p class="mt-4 leading-8 text-text-main/70">
              Maecenas faucibus mollis interdum. Donec sed odio dui.
              Aenean lacinia bibendum nulla sed consectetur.
            </p>

            <div class="mt-8 flex items-center justify-between border-t border-forest/15 pt-6">
              <span class="text-sm text-text-main/65">
                Tarif
              </span>

              <span class="font-display text-3xl text-forest">
                <Euro :size="25" />
              </span>
            </div>
          </article>

          <!-- SUPERVISION DE GROUPE -->
          <article class="rounded-[2rem] bg-sage p-8 sm:p-10">
            <div class="flex items-center justify-between">
              <div class="flex h-16 w-16 items-center justify-center rounded-full bg-white/70 text-forest">
                <UsersRound :size="29" />
              </div>

              <span class="font-display text-5xl italic text-forest/25">
                02
              </span>
            </div>

            <h3 class="mt-7 font-display text-3xl text-forest">
              Supervision de groupe
            </h3>

            <p class="mt-5 leading-8 text-text-main/70">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Integer posuere erat a ante venenatis dapibus posuere velit aliquet.
            </p>

            <p class="mt-4 leading-8 text-text-main/70">
              Curabitur blandit tempus porttitor. Nullam quis risus eget urna
              mollis ornare vel eu leo.
            </p>

            <div class="mt-8 flex items-center justify-between border-t border-forest/15 pt-6">
              <span class="text-sm text-text-main/65">
                Tarif
              </span>

              <span class="font-display text-3xl text-forest">
                <Euro :size="25" />
              </span>
            </div>
          </article>

        </div>
      </div>
    </section>

    <!-- TARIFS ET MODALITES -->
    <section class="bg-white px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-6xl">

        <div class="text-center">
          <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
            Informations pratiques
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Tarifs et modalités
          </h2>
        </div>

        <div class="mt-12 grid gap-7 md:grid-cols-2">

          <!-- PRESENTIEL -->
          <article class="rounded-[2rem] bg-sage p-8 sm:p-10">
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
              <MapPin :size="27" />
            </div>

            <h3 class="mt-6 font-display text-2xl text-forest">
              En présentiel
            </h3>

            <p class="mt-4 text-sm leading-7 text-text-main/70">
              Les supervisions professionnelles sont proposées
              en présentiel.
            </p>
          </article>

          <!-- EN LIGNE -->
          <article class="rounded-[2rem] bg-rose-soft p-8 sm:p-10">
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-white/70 text-forest">
              <Video :size="27" />
            </div>

            <h3 class="mt-6 font-display text-2xl text-forest">
              En ligne
            </h3>

            <p class="mt-4 text-sm leading-7 text-text-main/70">
              Les supervisions professionnelles sont également
              proposées à distance.
            </p>
          </article>

        </div>

        <!-- TARIFS -->
        <div class="mt-8 rounded-[2rem] border border-text-main/10 bg-white p-8 sm:p-10">
          <div class="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div>
              <h3 class="font-display text-2xl text-forest">
                Tarifs des supervisions
              </h3>

              <p class="mt-2 text-sm text-text-main/60">
                Renseignements tarifaires sur demande.
              </p>
            </div>

            <RouterLink
              to="/contact"
              class="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm text-white transition hover:bg-forest/85"
            >
              Demander les tarifs
              <ArrowRight :size="16" />
            </RouterLink>
          </div>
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
          Contact
        </span>

        <h2 class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl">
          Prendre contact pour une supervision.
        </h2>

        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
          Pour toute demande de renseignements concernant
          les supervisions professionnelles, vous pouvez
          utiliser le formulaire de contact.
        </p>

        <RouterLink
          to="/contact"
          class="mt-8 inline-flex items-center gap-3 rounded-full bg-forest px-8 py-3 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-forest/90"
        >
          Me contacter
          <ArrowRight :size="17" />
        </RouterLink>

      </div>
    </section>

  </div>
</template>


<script setup lang="ts">
import {
  ShieldCheck,
  HeartHandshake,
  ArrowRight,
} from 'lucide-vue-next'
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
          Prendre soin du lien
          <span class="h-px w-9 bg-forest"></span>
        </span>

        <h1 class="mt-7 font-display text-5xl leading-tight text-forest sm:text-6xl lg:text-7xl">
          La supervision
          <span class="block italic text-[#B47E8D]">
            professionnelle.
          </span>
        </h1>

        <p class="mx-auto mt-7 max-w-2xl text-lg leading-8 text-text-main/70">
          S’offrir un espace de supervision.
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

    <!-- INTRODUCTION -->
    <section class="bg-white px-6 py-20 lg:px-10 lg:py-24">
      <div class="mx-auto max-w-4xl text-center">

        <span class="text-xs font-medium uppercase tracking-[0.2em] text-forest">
          Un levier éthique et un espace de soutien nécessaire
        </span>

        <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
          Pourquoi s'offrir un espace de supervision ?
        </h2>

        <div class="mx-auto mt-8 max-w-3xl">
          <p class="text-base leading-8 text-text-main/70">
            Être dans une fonction d'accompagnant, de thérapeute ou d’encadrant
            implique une responsabilité humaine constante qui peut être éprouvante.
            Celui qui soutient, décide ou guide se retrouve très souvent seul face
            à la complexité de ses pratiques.
          </p>

          <p class="mt-5 text-base leading-8 text-text-main/70">
            Dans ce contexte, le recours à la supervision n'est ni un luxe
            ni un aveu de faiblesse : c'est une double nécessité, à la fois
            éthique et vitale.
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
            Deux nécessités fondamentales
          </span>

          <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
            Prendre soin de sa pratique et de soi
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
              Une exigence éthique : l'œil extérieur qui éclaire nos angles morts
            </h3>

            <div class="mt-5 space-y-4 leading-8 text-text-main/70">
              <p>
                Lorsqu'on est plongé dans l'action ou dans une relation d'aide,
                l'implication émotionnelle et la routine professionnelle finissent
                inévitablement par créer des biais.
              </p>

              <p>
                Même avec la meilleure volonté du monde, tout professionnel
                possède ses propres « angles morts » : des réactions automatiques,
                des projections personnelles ou des schémas relationnels qu'il
                ne perçoit plus.
              </p>

              <p>
                La supervision offre cet œil extérieur, neutre et bienveillant,
                indispensable pour prendre de la hauteur. Elle permet d'interroger
                sa posture, de questionner ses décisions et d'éviter les dérives
                inconscientes.
              </p>

              <p>
                Sur le plan déontologique, c'est un garde-fou essentiel :
                se faire accompagner, c'est garantir aux personnes que l'on
                accompagne ou que l'on dirige un cadre juste, sécurisé et
                respectueux de leur intégrité.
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
              Une nécessité de santé personnelle : rompre la solitude du rôle
            </h3>

            <div class="mt-5 space-y-4 leading-8 text-text-main/70">
              <p>
                Au-delà de la rigueur professionnelle, la supervision est avant
                tout un espace de préservation de soi.
              </p>

              <p>
                Qu'il s'agisse de porter le secret professionnel, d'absorber
                la souffrance d'autrui ou d'assumer le poids des décisions
                stratégiques, l'isolement du praticien ou du chef est une réalité
                pesante.
              </p>

              <p>
                Cette solitude, lorsqu'elle n'est pas exprimée, devient un facteur
                majeur d'épuisement professionnel et de perte de sens.
              </p>

              <p>
                La supervision constitue un sas de décompression sécurisé.
                C'est un lieu privilégié où le professionnel a enfin le droit
                de déposer sa charge mentale, d'exprimer ses doutes, ses
                vulnérabilités et ses limites sans crainte d'être jugé.
              </p>

              <p>
                Cet espace d'écoute active et de validation permet de légitimer
                ce qui est vécu, de restaurer son énergie psychique et de
                retrouver de la clarté.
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
          En quelques mots
        </span>

        <h2 class="mt-4 font-display text-4xl text-forest sm:text-5xl">
          Prendre soin de soi pour prendre soin de l'autre
        </h2>

        <div class="mx-auto mt-8 max-w-3xl rounded-[2rem] bg-cream p-8 sm:p-12">

          <p class="text-lg leading-9 text-text-main/75">
            Quand son activité professionnelle est de prendre soin d’un autre
            ou de porter la responsabilité d'un collectif, prendre soin de soi
            est une condition sine qua non de la pérennité de son engagement.
          </p>

          <p class="mt-5 text-lg leading-9 text-text-main/75">
            La supervision permet de conjuguer une vigilance éthique,
            une hygiène psychique et de sortir des effets délétères de la
            « solitude du rôle » pour vivre une pratique réflexive,
            plus vivante et durable.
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
          Contact
        </span>

        <h2 class="mt-5 font-display text-3xl leading-tight text-forest sm:text-4xl">
          Échanger autour de la supervision.
        </h2>

        <p class="mx-auto mt-5 max-w-2xl leading-8 text-text-main/70">
          Pour toute demande de renseignements concernant
          la supervision professionnelle, vous pouvez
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


<script setup lang="ts">
import {
  Instagram,
  Facebook,
  Mail,
  Phone,
  LockKeyhole
} from 'lucide-vue-next'
</script>

<template>
  <footer class="bg-[#304B37] px-6 py-14 text-white/80">
    <div class="mx-auto max-w-7xl">

      <!-- CONTENU PRINCIPAL -->
      <div class="grid gap-12 border-b border-white/15 pb-10 md:grid-cols-3">

        <!-- IDENTITE -->
        <div>
          <RouterLink to="/" class="inline-block">
            <p class="font-display text-2xl text-white">
              Rachel Le Guen
            </p>
            <p class="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/50">
              Thérapies relationnelles
            </p>
          </RouterLink>

          <p class="mt-5 max-w-xs font-display text-lg italic text-white/80">
            Un cœur accord dans un corps en chœur.
          </p>
        </div>

        <!-- CONTACT -->
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Me contacter
          </h3>

          <div class="mt-5 space-y-4 text-sm">
            <a
              href="tel:0689649725"
              class="flex items-center gap-3 transition hover:text-white"
            >
              <Phone :size="16" />
              06 89 64 97 25
            </a>

            <a
              href="mailto:coeur-accord2018@orange.fr"
              class="flex items-center gap-3 transition hover:text-white"
            >
              <Mail :size="16" />
              coeur-accord2018@orange.fr
            </a>
          </div>
        </div>

        <!-- RESEAUX -->
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-[0.18em] text-white">
            Me retrouver
          </h3>

          <div class="mt-5 flex gap-3">
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              class="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-white hover:bg-white/10"
            >
              <Instagram :size="19" />
            </a>

            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              class="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-white hover:bg-white/10"
            >
              <Facebook :size="19" />
            </a>
          </div>
        </div>
      </div>

      <!-- BAS DU FOOTER -->
      <div class="flex flex-col items-center justify-between gap-5 pt-7 text-xs text-white/50 sm:flex-row">

        <p>
          © {{ new Date().getFullYear() }} Rachel Le Guen. Tous droits réservés.
        </p>

        <div class="flex flex-wrap items-center justify-center gap-6">

          <RouterLink
            to="/mentions-legales"
            class="transition hover:text-white"
          >
            Mentions légales
          </RouterLink>

          <RouterLink
            to="/confidentialite"
            class="transition hover:text-white"
          >
            Politique de confidentialité
          </RouterLink>

          <RouterLink
            to="/admin/login"
            class="inline-flex items-center gap-1.5 transition hover:text-white"
          >
            <LockKeyhole :size="13" />
            Espace administration
          </RouterLink>

        </div>
      </div>
    </div>
  </footer>
</template>

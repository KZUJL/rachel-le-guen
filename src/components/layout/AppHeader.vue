
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Menu, X, ArrowRight } from 'lucide-vue-next'

const isMenuOpen = ref(false)

const closeMenu = () => {
  isMenuOpen.value = false
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeMenu()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <header class="relative z-50 border-b border-text-main/10 bg-cream">

    <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">

      <!-- IDENTITE -->
      <RouterLink to="/" class="group" @click="closeMenu">
        <span class="font-display text-2xl text-forest">
          Rachel Le Guen
        </span>
        <span class="mt-1 block text-[10px] uppercase tracking-[0.22em] text-text-main/60">
          Thérapies Relationnelles
        </span>
      </RouterLink>

      <!-- NAVIGATION DESKTOP -->
      <nav class="hidden items-center gap-8 lg:flex">
        <RouterLink to="/therapie" class="nav-link">
          Thérapie individuelle
        </RouterLink>

        <RouterLink to="/groupe" class="nav-link">
          Thérapie systémiques
        </RouterLink>

        <RouterLink to="/supervision" class="nav-link">
          Supervision professionnelle
        </RouterLink>

        <RouterLink to="/formation" class="nav-link">
          Formations
        </RouterLink>

        <RouterLink to="/a-propos" class="nav-link">
          À propos
        </RouterLink>

        <RouterLink to="/ressources" class="nav-link">
          Ressources
        </RouterLink>
      </nav>

      <!-- CONTACT DESKTOP -->
      <RouterLink
        to="/contact"
        class="hidden rounded-full bg-forest px-6 py-2 text-sm text-white transition hover:bg-forest/85 lg:inline-flex"
      >
        Me contacter
      </RouterLink>

      <!-- BOUTON MENU MOBILE -->
      <button
        type="button"
        class="flex h-11 w-11 items-center justify-center rounded-full text-forest transition hover:bg-sage lg:hidden"
        :aria-expanded="isMenuOpen"
        aria-label="Ouvrir ou fermer le menu"
        aria-controls="mobile-navigation"
        @click="isMenuOpen = !isMenuOpen"
      >
        <X v-if="isMenuOpen" :size="25" :stroke-width="1.7" />
        <Menu v-else :size="25" :stroke-width="1.7" />
      </button>

    </div>

    <!-- MENU MOBILE -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMenuOpen"
        id="mobile-navigation"
        class="absolute left-0 right-0 top-full border-t border-text-main/10 bg-cream shadow-xl lg:hidden"
      >
        <nav class="mx-auto flex max-w-7xl flex-col px-6 py-5">

          <RouterLink
            to="/therapie"
            class="mobile-nav-link"
            @click="closeMenu"
          >
            Thérapie individuelle
          </RouterLink>

          <RouterLink
            to="/therapie-groupe"
            class="mobile-nav-link"
            @click="closeMenu"
          >
            Thérapie de groupe
          </RouterLink>

          <RouterLink
            to="/supervision"
            class="mobile-nav-link"
            @click="closeMenu"
          >
            Supervision professionnelle
          </RouterLink>

          <RouterLink
            to="/formation"
            class="mobile-nav-link"
            @click="closeMenu"
          >
            Formations
          </RouterLink>

          <RouterLink
            to="/a-propos"
            class="mobile-nav-link"
            @click="closeMenu"
          >
            À propos
          </RouterLink>

          <RouterLink
            to="/ressources"
            class="mobile-nav-link"
            @click="closeMenu"
          >
            Ressources
          </RouterLink>

          <div class="mt-5 border-t border-text-main/10 pt-5">
            <RouterLink
              to="/contact"
              @click="closeMenu"
              class="flex items-center justify-center gap-3 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-white transition hover:bg-forest/85"
            >
              Me contacter
              <ArrowRight :size="17" />
            </RouterLink>
          </div>

        </nav>
      </div>
    </Transition>

  </header>
</template>

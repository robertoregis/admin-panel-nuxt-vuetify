<!-- layouts/default.vue -->
<script setup lang="ts">
  import { useInfo } from '@/stores/info';
  import { useShow } from '@/stores/show';
  const show = useShow();
  const info: any = useInfo();
  const router = useRouter();
  const route = useRoute();

  let wasLargeScreen = window.innerWidth >= 960

  const evaluateWidth = () => {
    const isLargeScreen = window.innerWidth >= 960

    if(isLargeScreen) {
      show.setMenu(false)
    }
  }

  onMounted(() => {
    nextTick(() => {
      evaluateWidth()
    })
    window.addEventListener('resize', evaluateWidth)
  })
</script>
<template>
  <v-app class="">

    <div class="page-wrapper bg-primary">
      <slot/>
    </div>

    <GlobalSnackbar />
    <GlobalOverlay />
  </v-app>
</template>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  overflow-y: auto;
}

/* Apenas para mobile - quando a tela é muito pequena */
@media (max-height: 600px) {
  .page-wrapper {
    align-items: flex-start;
    padding-top: 24px;
    padding-bottom: 24px;
  }
}

/* Para telas extremamente pequenas (quando teclado aparece) */
@media (max-height: 400px) {
  .page-wrapper {
    align-items: flex-start;
    padding-top: 8px;
    padding-bottom: 8px;
  }
}
</style>
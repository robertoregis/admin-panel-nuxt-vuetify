<script setup lang="ts">

  import { useInfo } from '@/stores/info'

  const info: any = useInfo();

</script>

<template>
  <!-- Breadcrumb -->
  <v-breadcrumbs :items="info.breadcrumbs" class="py-0 mb-2">
    <template v-slot:divider>
      <v-icon>mdi-chevron-right</v-icon>
    </template>
  </v-breadcrumbs>
  <!-- Page Title -->
  <div class="border-md border-dashed rounded-sm pa-2 mb-6">
    <h1 class="text-h5 font-weight-bold">{{ info.head.title }}</h1>
    <p class="text-body-2 text-medium-emphasis mt-2">
      {{ info.head.subtitle }}
    </p>
  </div>
</template>

<style scoped>
</style>
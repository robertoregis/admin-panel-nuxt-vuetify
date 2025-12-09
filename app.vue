<script setup lang="ts">
  import { useInfo } from '@/stores/info'

  const info: any = useInfo()

  const loading = ref(true)

  onMounted(async () => {
    // coloando dados fictícios de um usuário
    info.setUser({
      id: '4363yir47ro49402olsp',
      name: 'Bruce',
      email: 'bruce@email.com',
      image_url: 'https://cdn.vuetifyjs.com/images/john.png',
      state: 'Tocantins',
      city: 'Recife',
      type: 'user', // admin
      role: [], // Administrador
    })
    loading.value = false
  })
</script>

<template>
  <div v-if="!loading">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
      <notifications position="bottom center" :speed="500" />
  </div>
</template>
<style>
</style>


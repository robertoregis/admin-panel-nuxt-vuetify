<script setup lang="ts">
  import { useDisplay } from 'vuetify'
  import { useInfo } from '@/stores/info'

  type WarningType = {
    id: number;
    title: string;
    created_at_formatted: string;
    is_read: boolean;
  }

  const { mdAndUp } = useDisplay()
  const emit = defineEmits(['toggleDrawer', 'toggleRail'])

  const nameSearch = ref('')
  const router = useRouter()

  // Já traz apenas os que não foram lidos
  const warningsList = ref<WarningType[]>([
    {
      id: 1,
      title: 'Manutenção programada',
      created_at_formatted: 'há 2 horas',
      is_read: false,
    },
    {
      id: 3,
      title: 'Atualização de segurança',
      created_at_formatted: '3 dias atrás',
      is_read: false,
    }
  ])

  const unreadCount = computed(() => {
    return warningsList.value.length
  })

  const navigate = (url: string) => {
    //router.push(url)
  }

  const onSearch = () => {}

  const logout = () => {
    console.log('Logout')
    router.push('/')
  }
</script>

<template>
    <!-- Top App Bar -->
    <v-app-bar class="topbar-modern" :elevation="2">
      <template v-slot:prepend>
        <v-app-bar-nav-icon 
          v-if="!mdAndUp"
          @click="emit('toggleDrawer')"
        ></v-app-bar-nav-icon>
        <v-btn
          icon
          @click="emit('toggleRail')"
          v-else
          class="ml-2"
        >
          <v-icon>mdi-menu</v-icon>
        </v-btn>
      </template>

      <template v-slot:append>
        <!-- Search -->
        <v-text-field
          v-model="nameSearch"
          density="compact"
          hide-details
          class="mr-4"
          append-inner-icon="mdi-magnify"
          label="Buscar"
          variant="outlined"
          single-line
          @click:append-inner="onSearch"
          :style="`${nameSearch.length > 0 ? 'width: 280px;' : 'width: 150px;'}`"
        ></v-text-field>

        <v-menu location="bottom">
          <template v-slot:activator="{ props }">
            <v-btn icon v-bind="props" class="mr-2">
              <v-badge
                :content="unreadCount"
                color="error"
                :dot="unreadCount === 0"
              >
                <v-icon>mdi-bell</v-icon>
              </v-badge>
            </v-btn>
          </template>
          
          <v-card width="350">
            <v-list>
              <v-list-subheader>Avisos</v-list-subheader>
              <v-list-item
                v-for="(warning, index) in warningsList"
                :key="index"
                :title="warning.title"
                :subtitle="warning.created_at_formatted"
              >
                <template v-slot:prepend>
                  <v-avatar size="30" color="warning" class="mr-2">
                    <v-icon color="white">mdi-bell</v-icon>
                  </v-avatar>
                </template>
              </v-list-item>
            </v-list>
          </v-card>
        </v-menu>

        <!-- User Menu -->
        <v-menu location="bottom">
          <template v-slot:activator="{ props }">
            <v-btn v-bind="props" variant="text" class="user-menu-btn">
              <v-icon class="mr-1">mdi-account-circle</v-icon>
              <span class="user-name">Acesso</span>
              <v-icon>mdi-chevron-down</v-icon>
            </v-btn>
          </template>
          
          <v-list>
            <v-list-item @click="navigate('')">
              <template v-slot:prepend>
                <v-icon>mdi-account</v-icon>
              </template>
              <v-list-item-title>Meu Perfil</v-list-item-title>
            </v-list-item>
            
            <v-list-item @click="navigate('')">
              <template v-slot:prepend>
                <v-icon>mdi-cog</v-icon>
              </template>
              <v-list-item-title>Configurações</v-list-item-title>
            </v-list-item>
            
            <v-divider></v-divider>
            
            <v-list-item @click="logout">
              <template v-slot:prepend>
                <v-icon color="error">mdi-logout</v-icon>
              </template>
              <v-list-item-title class="text-error">Sair</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </template>
    </v-app-bar>
</template>

<style scoped>

.user-menu-btn {
  border-radius: 20px;
  border: 1px solid rgba(var(--v-border-color), 0.3);
}

.user-name {
  font-weight: 500;
}

</style>
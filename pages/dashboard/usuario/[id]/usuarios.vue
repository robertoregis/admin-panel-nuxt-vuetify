<script setup lang="ts">
    import { useInfo } from '@/stores/info';
    definePageMeta({
        layout: 'dashboard'
    })
    useHead({
        title: `Usuários`,
        meta: [
        {
            name: 'description',
            content: 'Usuários.'
        }
        ]
    })
    const info: any = useInfo();
    const page = ref(1)
    const pageSize = ref(10)
    const totalPages = ref(1)

    /*watch(page, () => {
        // aqui chamará a função para pegar os avisos quando for mudar de página
    })*/

    const filterType = ref('all')
    const loading = ref(false)


    const typeFilters = [
        { title: 'Todos', value: 'all' },
        { title: 'Usuários comuns', value: 'not_admins' },
        { title: 'Administradores', value: 'admins' },
    ]

    // Dados dos usuários
    const usersList = ref([
        {
            id: '4363yir47ro49402olsp',
            name: 'Bruce',
            email: 'bruce@email.com',
            image_url: 'https://cdn.vuetifyjs.com/images/john.png',
            type: 'user',
            role: [],
        },
        {
            id: '44o4930oddmdudo3322s',
            name: 'John',
            email: 'john@email.com',
            image_url: 'https://avatars0.githubusercontent.com/u/9064066?v=4&s=460',
            type: 'admin',
            role: [],
        },
    ])

    const getTypeColor = (priority: string) => {
      const colors: Record<string, string> = {
          user: 'user',
          admin: 'admin',
      }
      return colors[priority] || 'grey'
    }

    const getTypeLabel = (priority: string) => {
      const labels: Record<string, string> = {
          user: 'Usuário',
          admin: 'Administrador',
      }
      return labels[priority] || 'Normal'
    }

    const refreshNotices = () => {
      loading.value = true
      // Simulação de carga
      setTimeout(() => {
          loading.value = false
      }, 1000)
    }

    onBeforeMount(() => {
        info.setBreadcrumbs([
            {
                title: 'Usuários',
                disabled: false,
                href: '',
            }
        ])
        info.setHead({
            title: 'Usuários',
            subtitle: `Conheça todos os usuários do sistema.`
        })
    })

</script>

<template>
  <v-row no-gutters>
    <v-col cols="12" class="mb-4">
        <div class="d-flex flex-column flex-md-row align-center justify-space-between gap-3">
          <div class="d-flex align-center mb-2 mb-md-0">
            <v-icon color="user" class="mr-2">mdi-account-circle</v-icon>
            <v-chip color="user" variant="flat">
              {{ usersList.length }} {{ usersList.length === 1 ? 'usuário' : 'usuários' }}
            </v-chip>
          </div>
          
          <div class="d-flex flex-wrap ga-4">   
            <v-select
              v-model="filterType"
              :items="typeFilters"
              density="compact"
              label="Tipo"
              variant="outlined"
              prepend-inner-icon="mdi-filter"
              hide-details
              style="min-width: 180px;"
            />
            
            <v-btn
              color="primary"
              prepend-icon="mdi-refresh"
              @click="refreshNotices"
              :loading="loading"
            >
              Atualizar
            </v-btn>
          </div>
        </div>
    </v-col>

    <v-col cols="12">
      <v-list class="pa-4" lines="one">
        <template v-for="(user, index) in usersList" :key="user.id">
          <v-list-item class="px-0">
            <template v-slot:prepend>
              <v-avatar :image="user.image_url" size="48"></v-avatar>
            </template>
            
            <v-card
              class="flex-grow-1 px-1"
            >
              <v-card-item class="pa-1">
                <div class="d-flex flex-column flex-md-row justify-space-between align-start mb-2">
                  <v-list-item-title class="text-body-1 font-weight-bold">
                    {{ user.name }}
                  </v-list-item-title>
                  
                  <div class="d-flex align-center">
                    <v-chip
                      v-if="user.type"
                      :color="getTypeColor(user.type)"
                      size="small"
                      class="mr-2"
                    >
                      {{ getTypeLabel(user.type) }}
                    </v-chip>
                  </div>
                </div>

                <v-list-item-subtitle class="text-body-2 mt-2">
                  {{ user.email }}
                </v-list-item-subtitle>
              </v-card-item>
            </v-card>
          </v-list-item>
          
          <v-divider 
            v-if="index < usersList.length - 1" 
            :thickness="2" 
            class="my-1"
          />
        </template>
        
        <v-card v-if="usersList.length === 0" class="my-4">
          <v-card-item class="text-center py-12">
            <v-icon size="64" color="grey-lighten-1" class="mb-4">mdi-bell-off</v-icon>
            <h3 class="text-h6 mb-2">Nenhum aviso no momento</h3>
            <p class="text-body-2 text-medium-emphasis">
              Você está atualizado com todas as informações do sistema.
            </p>
          </v-card-item>
        </v-card>
      </v-list>
    </v-col>

    <!-- Paginação -->
    <v-col cols="12" class="mt-4">
      <div class="d-flex justify-center">
        <v-pagination
          v-if="totalPages > 1"
          v-model="page"
          :length="totalPages"
          :total-visible="5"
          color="primary"
          class="my-4"
          rounded
        />
      </div>
    </v-col>
  </v-row>
</template>

<style scoped>

.v-card {
  transition: all 0.2s ease;
}

.v-card:hover {
  transform: translateY(2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

@media (max-width: 600px) {
  .v-card-item {
    padding: 16px !important;
  }
  
  .d-flex.justify-space-between {
    flex-direction: column;
    align-items: flex-start !important;
  }
  
  .d-flex.align-center {
    margin-top: 8px;
    width: 100%;
    justify-content: space-between;
  }
}
</style>
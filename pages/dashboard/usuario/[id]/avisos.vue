<script setup lang="ts">
  import { useInfo } from '@/stores/info';
  definePageMeta({
    layout: 'dashboard'
  })
  useHead({
    title: `Avisos`,
    meta: [
      {
        name: 'description',
        content: 'Avisos.'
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

  onBeforeMount(() => {
    info.setBreadcrumbs([
      {
        title: 'Avisos',
        disabled: false,
        href: '',
      },
      {
        title: 'Link 1',
        disabled: false,
        href: '',
      }
    ])
    info.setHead({
      title: 'Avisos',
      subtitle: `Saiba o que está acontecendo no sistema.`
    })
  })

  const filterTime = ref('all')
  const filterType = ref('all')
  const loading = ref(false)

  const timeFilters = [
    { title: 'Todos', value: 'all' },
    { title: 'Hoje', value: 'today' },
    { title: 'Última semana', value: 'week' },
    { title: 'Último mês', value: 'month' },
  ]

  const typeFilters = [
    { title: 'Todos', value: 'all' },
    { title: 'Importantes', value: 'important' },
    { title: 'Atualizações', value: 'updates' },
    { title: 'Manutenção', value: 'maintenance' },
  ]

  // Dados dos avisos
  const warningsList = ref([
    {
      id: 1,
      title: 'Manutenção programada',
      description: 'O sistema ficará indisponível no domingo das 02:00 às 04:00 para manutenção.',
      created_at_formatted: 'há 2 horas',
      priority: 'high',
      type: 'maintenance',
      link: '#',
      is_read: false,
    },
    {
      id: 2,
      title: 'Nova funcionalidade disponível',
      description: 'Agora você pode exportar relatórios em PDF diretamente do dashboard.',
      created_at_formatted: 'ontem',
      priority: 'medium',
      type: 'updates',
      link: '#',
      is_read: true,
    },
    {
      id: 3,
      title: 'Atualização de segurança',
      description: 'Recomendamos que todos os usuários alterem suas senhas periodicamente.',
      created_at_formatted: '3 dias atrás',
      priority: 'low',
      type: 'important',
      is_read: false,
    }
  ])

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      high: 'warning',
      medium: 'info',
      low: 'success'
    }
    return colors[priority] || 'grey'
  }

  const getPriorityLabel = (priority: string) => {
    const labels: Record<string, string> = {
      high: 'Urgente',
      medium: 'Importante',
      low: 'Informativo'
    }
    return labels[priority] || 'Normal'
  }

  const refreshWarnings = () => {
    loading.value = true
    // Simulação de carga
    setTimeout(() => {
      loading.value = false
    }, 1000)
  }

  const markAsRead = (warning: any) => {
    alert('Marcado como lido')
    console.log('Marcar como lido:', warning.id)
  }

</script>

<template>
  <v-row no-gutters>
    <v-col cols="12" class="mb-4">
        <div class="d-flex flex-column flex-md-row align-center justify-space-between gap-3">
          <div class="d-flex align-center mb-2 mb-md-0">
            <v-icon color="warning" class="mr-2">mdi-alert-circle</v-icon>
            <v-chip color="warning" variant="flat">
              {{ warningsList.length }} {{ warningsList.length === 1 ? 'aviso' : 'avisos' }}
            </v-chip>
          </div>
          
          <div class="d-flex flex-wrap ga-4">
            <v-select
              v-model="filterTime"
              :items="timeFilters"
              density="compact"
              label="Período"
              variant="outlined"
              prepend-inner-icon="mdi-calendar"
              hide-details
              style="min-width: 180px;"
            />
            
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
              @click="refreshWarnings"
              :loading="loading"
            >
              Atualizar
            </v-btn>
          </div>
        </div>
    </v-col>

    <v-col cols="12">
      <v-list class="pa-4" lines="one">
        <template v-for="(warning, index) in warningsList" :key="warning.id">
          <v-list-item class="px-0">
            <v-card
              class="flex-grow-1 px-1"
            >
              <v-card-item class="pa-1">
                <div class="d-flex flex-column flex-md-row justify-space-between align-start mb-2">
                  <v-list-item-title class="text-body-1 font-weight-bold">
                    {{ warning.title }}
                  </v-list-item-title>
                  
                  <div class="d-flex align-center">
                    <v-chip
                      v-if="warning.priority"
                      :color="getPriorityColor(warning.priority)"
                      size="small"
                      class="mr-2"
                    >
                      {{ getPriorityLabel(warning.priority) }}
                    </v-chip>
                    <small class="text-medium-emphasis">{{ warning.created_at_formatted }}</small>
                  </div>
                </div>

                <v-list-item-subtitle class="text-body-2 mt-2">
                  {{ warning.description }}
                </v-list-item-subtitle>

                <div class="d-flex justify-end mt-3 mt-md-1">
                  <v-btn
                    v-if="!warning.is_read"
                    variant="text"
                    size="small"
                    prepend-icon="mdi-check"
                    color="success"
                    class="ml-2"
                    @click="markAsRead(warning)"
                  >
                    Marcar como lido
                  </v-btn>
                  <span v-else class="text-caption text-medium-emphasis">Já foi lido</span>
                </div>
              </v-card-item>
            </v-card>
          </v-list-item>
          
          <v-divider 
            v-if="index < warningsList.length - 1" 
            :thickness="2" 
            class="my-1"
          />
        </template>
        
        <v-card v-if="warningsList.length === 0" class="my-4">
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
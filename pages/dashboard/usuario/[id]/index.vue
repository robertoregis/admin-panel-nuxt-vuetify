<script setup lang="ts">
  import { useInfo } from '@/stores/info';
  definePageMeta({
    layout: 'dashboard'
  })
  useHead({
    title: `Dashboard`,
    meta: [
      {
        name: 'description',
        content: 'Dashboard'
      }
    ]
  })
  type CountsType = {
    users: number;
    admins: number;
    files: number;
    warnings: number;
  }
  const router = useRouter()
  const info: any = useInfo();
  const counts = ref<CountsType>({
    users: 8,
    admins: 3,
    files: 4,
    warnings: 12
  })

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

  const navigation = (link: any) => {
    router.push(link)
  }

  onBeforeMount(() => {
    info.setBreadcrumbs([
      {
        title: 'Dashboard',
        disabled: false,
        href: '',
      },
      {
        title: 'Link 1',
        disabled: false,
        href: '',
      },
      {
        title: 'Link 2',
        disabled: true,
        href: '',
      },
    ])
    info.setHead({
      title: 'Dashboard',
      subtitle: `Bem-vindo de volta, ${info.user.name}! Aqui está o resumo do seu sistema.`
    })
  })

  /*const { data: candidatures, error, refresh, pending } = await useFetch('/api/***', {
    method: 'GET',
    params: {}
  })

  if (error.value) {
  } else {
    // pegar os dados da api
  }*/
</script>

<template>

  <v-row no-gutters>
    <v-col cols="12">
      <v-row>
        <v-col cols="12" sm="6" md="4" lg="3">
          <v-card
            hover
            ripple
            @click="navigation(`/dashboard/usuario/${info.user.id}/usuarios`)"
            class="pa-2 text-center d-flex flex-column justify-center align-center bg-primary"
            elevation="2"
            style="min-height: 120px;"
          >
            <div class="text-h6" style="line-height: 1.2;">Usuários</div>
            <div class="text-h3 font-weight-bold">{{ counts.users }}</div>
          </v-card>
        </v-col>

        <v-col cols="12" sm="6" md="4" lg="3">
          <v-card
            class="pa-2 text-center d-flex flex-column justify-center align-center bg-primary"
            elevation="2"
            style="min-height: 120px;"
          >
            <div class="text-h6" style="line-height: 1.2;">Administradores</div>
            <div class="text-h3 font-weight-bold">{{ counts.admins }}</div>
          </v-card>
        </v-col>

        <v-col cols="12" sm="6" md="4" lg="3">
          <v-card
            hover
            ripple
            @click="navigation(`/dashboard/usuario/${info.user.id}/arquivos`)"
            class="pa-2 text-center d-flex flex-column justify-center align-center bg-primary"
            elevation="2"
            style="min-height: 120px;"
          >
            <div class="text-h6" style="line-height: 1.2;">Arquivos</div>
            <div class="text-h3 font-weight-bold">{{ counts.files }}</div>
          </v-card>
        </v-col>
        <v-col cols="12" sm="6" md="4" lg="3">
          <v-card
            hover
            ripple
            @click="navigation(`/dashboard/usuario/${info.user.id}/avisos`)"
            class="pa-2 text-center d-flex flex-column justify-center align-center bg-primary"
            elevation="2"
            style="min-height: 120px;"
          >
            <div class="text-h6" style="line-height: 1.2;">Avisos</div>
            <div class="text-h3 font-weight-bold">{{ counts.warnings }}</div>
          </v-card>
        </v-col>
      </v-row>
    </v-col>

    <v-col cols="12" class="mt-4 border">
      <v-card>
          <v-list class="pa-4" lines="one">
            <v-list-subheader class="text-h6 font-weight-semibold">Últimos avisos</v-list-subheader>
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
      </v-card>
    </v-col>

  </v-row>
</template>

<style scoped>

.v-card.flex-grow-1 {
  transition: all 0.2s ease;
}

.v-card.flex-grow-1:hover {
  transform: translateY(1px);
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

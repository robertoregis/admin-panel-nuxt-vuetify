<script setup lang="ts">
  import { useDisplay } from 'vuetify'
  import { useInfo } from '@/stores/info'

  const props = defineProps<{
    rail: boolean
  }>()

  const drawer = defineModel<boolean>('drawer')
  const { mdAndUp } = useDisplay()

  const router = useRouter()
  const info: any = useInfo()

  const type = info.user.type === 'user' ? 'usuario' : 'admin'

  // Menu items
  const menuItems = [
    { title: 'Dashboard', icon: 'mdi-view-dashboard', to: `/dashboard/${type}/${info.user.id}` },
    { title: 'Usuários', icon: 'mdi-account-group', to: `/dashboard/${type}/${info.user.id}/usuarios`, badge: 3 },
    { title: 'Arquivos', icon: 'mdi-folder', to: `/dashboard/${type}/${info.user.id}/arquivos` },
    { title: 'Configurações', icon: 'mdi-cog', to: null },
    { title: 'Avisos', icon: 'mdi-bell', to: `/dashboard/${type}/${info.user.id}/avisos` },
  ]

  const navigate = (to: string | null) => {
    if(to) {
      router.push(to)
      if (!mdAndUp.value) {
        drawer.value = false
      }
    }
  }

  const logout = () => {
    console.log('Logout')
    router.push('/')
  }
</script>

<template>
    <v-navigation-drawer
      v-model="drawer"
      :rail="props.rail"
      :permanent="mdAndUp"
      :temporary="!mdAndUp"
      class="sidebar-modern"
    >
      <div class="sidebar-header d-flex justify-center" :class="{ 'rail-mode': rail }">
        <v-list-item
          v-if="!rail"
          :prepend-avatar="info.user.image_url"
          :title="rail ? '' : info.user.name"
          :subtitle="rail ? '' : info.user.email"
          class="user-info pa-0 ma-0 text-white"
        >
        </v-list-item>
        <v-avatar v-else size="x-small" :image="info.user.image_url"></v-avatar>
      </div>

      <v-divider></v-divider>

      <v-list density="compact" nav class="sidebar-menu">
        <v-list-item
          v-for="item in menuItems"
          :key="item.title"
          :value="item.to"
          :prepend-icon="item.icon"
          :title="rail ? '' : item.title"
          @click="navigate(item.to)"
          class="menu-item"
          active-class="active-menu-item"
        >
          <template v-slot:append v-if="item.badge && !rail">
            <v-badge
              :content="item.badge"
              color="primary"
              inline
            ></v-badge>
          </template>
        </v-list-item>

        <v-tooltip text="Ajuda" :disabled="!rail">
          <template v-slot:activator="{ props }">
            <v-list-item
              v-bind="props"
              prepend-icon="mdi-help-circle"
              :title="rail ? '' : 'Ajuda'"
              class="secondary-item mt-10"
            >
            </v-list-item>
          </template>
        </v-tooltip>

        <v-tooltip text="Sair" :disabled="!rail">
          <template v-slot:activator="{ props }">
            <v-list-item
              v-bind="props"
              prepend-icon="mdi-logout"
              title="Sair"
              @click="logout"
              class="logout-item"
            >
            </v-list-item>
          </template>
        </v-tooltip>

      </v-list>

    </v-navigation-drawer>
</template>

<style scoped>
/* Sidebar Moderno */
.sidebar-modern {
  border-right: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

.sidebar-header {
  padding: 16px;
  background: linear-gradient(135deg, rgb(var(--v-theme-primary)) 0%, rgb(var(--v-theme-secondary)) 100%);
}

.sidebar-header.rail-mode {
  padding: 8px;
}

.v-list-item.user-info {
    /* Força o container principal a usar Flexbox */
    display: flex;
    /* Centraliza os itens horizontalmente (o que restou) */
    justify-content: center !important;
    /* Centraliza os itens verticalmente */
    align-items: center !important; 
    /* Garante que o item ocupe 100% da largura, se necessário */
    width: 100%; 
}

/* Opcional: Garante que o ícone de prepend-avatar esteja centralizado em seu próprio espaço */
.v-list-item.user-info .v-list-item__prepend {
    margin: 0 !important; /* Remove qualquer margem que possa estar empurrando */
}

/*.user-info {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}*/

.toggle-rail-btn {
  background: rgba(255, 255, 255, 0.2) !important;
}

.sidebar-menu {
  padding: 8px;
}

.menu-item {
  border-radius: 10px;
  margin-bottom: 4px;
  transition: all 0.2s ease;
}

.menu-item:hover {
  background: rgba(var(--v-theme-primary), 0.1);
}

.active-menu-item {
  background: rgba(var(--v-theme-primary), 0.15) !important;
  color: rgb(var(--v-theme-primary)) !important;
  font-weight: 600;
}

.sidebar-footer {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 8px;
  background: rgba(var(--v-theme-surface));
}

.secondary-item {
  border-radius: 10px;
  margin-bottom: 4px;
}

.logout-item {
  border-radius: 10px;
  color: rgb(var(--v-theme-error));
}
</style>
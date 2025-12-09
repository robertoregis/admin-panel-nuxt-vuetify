<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useDisplay } from 'vuetify'

const { mdAndUp } = useDisplay()

// Estado centralizado
const drawer = ref(true)
const rail = ref(false)

// Lógica de inicialização
onMounted(() => {
  if (!mdAndUp.value) {
    drawer.value = false
    rail.value = false
  }
})

// Ações
const handleToggleRail = () => {
  if (mdAndUp.value) {
    rail.value = !rail.value
  }
}
</script>

<template>
  <v-app>
    <DashboardNavigation 
      v-model:drawer="drawer"
      :rail="rail"
    />

    <DashboardTop 
      @toggle-drawer="drawer = !drawer"
      @toggle-rail="handleToggleRail"
    />

    <!-- Main Content -->
    <v-main class="main-content-modern bg-main">
      <v-container fluid class="pa-5">
        <DashboardMain />

        <!-- Page Content -->
        <slot />
        
      </v-container>
    </v-main>

    <!-- Footer
    <v-footer class="dashboard-footer px-0 mt-8">
      <v-container fluid>
        <v-row align="center" justify="space-between">
          <v-col cols="12" md="6" class="text-center text-md-start">
            <span class="text-caption text-disabled">
              © 2024 Dashboard Open Source • Versão 2.0
            </span>
          </v-col>
          <v-col cols="12" md="6" class="text-center text-md-end">
            <v-btn variant="text" size="small" class="text-caption" href="#">
              Documentação
            </v-btn>
            <v-btn variant="text" size="small" class="text-caption ml-2" href="#">
              GitHub
            </v-btn>
            <v-btn variant="text" size="small" class="text-caption ml-2" href="#">
              Suporte
            </v-btn>
          </v-col>
        </v-row>
      </v-container>
    </v-footer> -->
  </v-app>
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

.user-menu-btn {
  border-radius: 20px;
  border: 1px solid rgba(var(--v-border-color), 0.3);
}

.user-name {
  font-weight: 500;
}

/* Main Content */
.main-content-modern {
  background: rgb(var(--v-theme-background));
}

.page-header {
  padding: 24px;
  background: rgb(var(--v-theme-surface));
  border-radius: 16px;
  border: 1px solid rgba(var(--v-border-color), var(--v-border-opacity));
}

/* Cards de exemplo para o slot */
.example-card {
  background: rgb(var(--v-theme-surface));
  border-radius: 12px;
  border: 1px solid rgba(var(--v-border-color), 0.3);
  padding: 24px;
  margin-bottom: 24px;
}
</style>
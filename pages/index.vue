<script setup lang="ts">
  import { useField, useForm } from 'vee-validate';
  import { useInfo } from '#imports';
  import { useShow } from '@/stores/show';
  import { useDisplay } from 'vuetify';

  const { mdAndUp } = useDisplay()
  const info: any = useInfo();
  const show = useShow()
  const { notify } = useNotification();
  const loading = ref<boolean>(true)
  interface FormSchema {
    email: string
    password: string
  }
  useHead({
    title: `Admin Panel Nuxt Vuetify`,
    meta: [
      {
        name: 'description',
        content: 'Login'
      }
    ]
  })
  const route = useRoute();
  const router = useRouter();
  const showPassword = ref(false)
  const emailResetPassword = ref<any>(null)
  const dialogResetPassword = ref<boolean>(false)

  const { handleSubmit, handleReset, values } = useForm<FormSchema>({
    validationSchema: {
      email(value: string) {
        return /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value) || 'O e-mail precisa ser válido.'
      },
      password(value: string) {
        return value?.length >= 6 || 'A senha precisa ter no mínimo 6 caracteres.'
      },
    },
  })

  const email = useField<string>('email')
  const password = useField<string>('password')

  const navigation = (id: number) => {
    router.push(`/cadastrar`)
  }

  onBeforeMount(() => {
    loading.value = false;
  })

  const submit = handleSubmit(async (values) => {
    show.setOverlayDashboard(true)
    const error = false;
    // Tratamento de erros
    if (error) {
      
      notify({ title: '', text: 'Erro ao entrar', type: 'error' })
    } else {

      notify({ title: '', text: 'Login feito com sucesso', type: 'success' })
      if(info.user.type === 'user') {
        router.push(`/dashboard/usuario/${info.user.id}`)
      } else if(info.user.type === 'admin') {
        router.push(`/dashboard/admin/${info.user.id}`)
      } else {

      }
    }

    show.setOverlayDashboard(false)

  })

  const resetPassword = async () => {
    if (!emailResetPassword.value) {
      notify({ title: '', text: 'Por favor, informe o email para redefinir a senha.', type: 'warning' });
      return;
    }
    
    show.setOverlayDashboard(true);

    // Coloquei um setTimeout para simular a demora da requisição
    setTimeout(() => {
      const error = false;
      show.setOverlayDashboard(false);

      if (error) {

        notify({ title: '', text: 'Erro ao enviar o email de redefinição.', type: 'error' });

      } else {

        emailResetPassword.value = null
        dialogResetPassword.value = false;
        notify({ title: '', text: 'Email de redefinição enviado! Verifique sua caixa de entrada.', type: 'success' });
      
      }
    }, 1000)
  };

</script>

<template>
  <v-sheet class="form-sheet" :elevation="mdAndUp ? 1 : 0" rounded="lg">
    <v-container v-if="!loading" class="pa-4 pa-md-8">
      <v-row dense>
        <v-col cols="12" class="mb-4 mb-md-6">
          <div class="text-center">
            <h1 class="text-h6 text-md-h5 font-weight-bold mb-0">
              Entrar na conta
            </h1>
          </div>
        </v-col>
        <v-col cols="12">
          <form @submit.prevent="submit">

            <v-text-field
              v-model="email.value.value"
              :error-messages="email.errorMessage.value"
              label="E-mail"
              density="comfortable"
              type="email"
              variant="outlined"
              :class="`${email.errorMessage.value ? 'mb-2' : ''}`"
              prepend-inner-icon="mdi-email"
            />

            <v-text-field
              v-model="password.value.value"
              :error-messages="password.errorMessage.value"
              :append-inner-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="showPassword = !showPassword"
              :type="showPassword ? 'text' : 'password'"
              label="Senha"
              density="comfortable"
              variant="outlined"
              class="mb-4"
              prepend-inner-icon="mdi-lock"
              :hint="'Mínimo 6 caracteres'"
              persistent-hint
            />

            <div class="d-flex flex-column">
              <v-btn type="submit" color="primary" class="mb-2 mb-md-3">
                <v-icon start>mdi-login</v-icon>
                Entrar
              </v-btn>
              <v-btn @click="handleReset" class="mb-2 mb-md-3">
                <v-icon start>mdi-backspace</v-icon>
                Limpar
              </v-btn>
              <v-btn class="mb-2 mb-md-3" @click="dialogResetPassword = true">
                <v-icon start>mdi-lock</v-icon>
                Esqueci a senha
              </v-btn>
            </div>
          </form>
        </v-col>

        <v-col cols="12">
          <v-divider class="mb-4">
            <span class="text-caption text-disabled px-4">OU</span>
          </v-divider>
          <div class="d-flex flex-column mb-2">
            <p class="text-body-2 text-center">Ainda não tem conta? Cadastra-se!</p>
          </div>
          <div class="d-flex flex-column">
            <v-btn
              @click="navigation"
              variant="outlined"
              color="primary"
            >
              <v-icon start>mdi-account-plus</v-icon>
              Cadastrar
            </v-btn>
          </div>
        </v-col>

      </v-row>
    </v-container>
  </v-sheet>

  <v-dialog
    v-model="dialogResetPassword"
    max-width="400"
  >
    <v-card class="pa-5">
    <template v-slot:title>
      <div class="d-flex align-center">
        <v-icon class="mr-2">mdi-account-key</v-icon>
        <span class="text-h6 font-weight-bold">Redefinir a senha</span>
      </div>
    </template>

    <v-card-text class="d-flex flex-column px-4 pb-4 pt-2">
      <form @submit.prevent="resetPassword">
        <v-text-field
          v-model="emailResetPassword"
          label="E-mail"
          density="comfortable"
          type="email"
          variant="outlined"
          prepend-inner-icon="mdi-email"
        />

        <div class="d-flex flex-column">
          <v-btn color="primary" type="submit">
            Redefinir
          </v-btn>
        </div>
      </form>
    </v-card-text>
  </v-card>
  </v-dialog>
</template>

<style scoped>
  .form-sheet {
    width: 100%;
    max-width: 480px;
    margin: auto;
    background: rgb(var(--v-theme-surface));
  }
</style>
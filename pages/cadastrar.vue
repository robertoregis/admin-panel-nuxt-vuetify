<script setup lang="ts">
  import { useField, useForm } from 'vee-validate';
  import { useShow } from '@/stores/show';
  import { formatDate } from '@/composables/formatDate';
  import { useDisplay } from 'vuetify';

  const { mdAndUp } = useDisplay()
  const show = useShow()
  const { notify } = useNotification();
  const loading = ref<boolean>(true)
  interface FormSchema {
    name: string
    email: string
    password: string
    passwordConfirm: string
  }
  useHead({
    title: `Cadastrar`,
    meta: [
      {
          name: 'description',
          content: 'Cadastre-se gratuitamente'
      }
    ]
  })
  const router = useRouter();
  const showPassword = ref(false)
  const showPasswordConfirm = ref(false)

  const { handleSubmit, handleReset, values } = useForm<FormSchema>({
    validationSchema: {
      name(value: string) {
        return value?.length >= 2 || 'O nome precisa ter no mínimo 2 caracteres.'
      },
      email(value: string) {
        return /^[a-z0-9._-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value) || 'O e-mail precisa ser válido.'
      },
      password(value: string) {
        return value?.length >= 6 || 'A senha precisa ter no mínimo 6 caracteres.'
      },
      passwordConfirm(value: string) {
        return value === values.password || 'As senhas não conferem.'
      },
    },
  })

  const name = useField<string>('name')
  const email = useField<string>('email')
  const password = useField<string>('password')
  const passwordConfirm = useField<string>('passwordConfirm')


  const submit = handleSubmit(async (values) => {
      show.setOverlayDashboard(true)
      const error = false;
      // Tratamento de erros
      if (error) {
        notify({ title: '', text: 'Erro ao criar cadastro', type: 'error' })
      } else {
        notify({ title: '', text: 'Cadastro feito com sucesso', type: 'success' })
      }

      show.setOverlayDashboard(false)

  })

  const navigation = () => {
    router.push(`/`)
  }

  onBeforeMount(() => {
    loading.value = false;
  })

</script>

<template>
  <v-sheet class="form-sheet" :elevation="mdAndUp ? 1 : 0" rounded="lg">
    <v-container v-if="!loading" class="pa-4 pa-md-8">
      <v-row dense>
        <v-col cols="12" class="mb-4 mb-md-6">
          <div class="text-center">
            <h1 class="text-h6 text-md-h5 font-weight-bold mb-0">
              Cadastrar a conta
            </h1>
          </div>
        </v-col>
        <v-col cols="12">
          <form @submit.prevent="submit">
            <v-text-field
              v-model="name.value.value"
              :counter="10"
              :error-messages="name.errorMessage.value"
              label="Nome completo"
              density="comfortable"
              variant="outlined"
              :class="`${name.errorMessage.value ? 'mb-2' : 'mb-1'}`"
              prepend-inner-icon="mdi-account"
              :maxlength="50"
            />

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
              class="mb-2"
              prepend-inner-icon="mdi-lock"
              :hint="'Mínimo 6 caracteres'"
              persistent-hint
            />

            <v-text-field
              v-model="passwordConfirm.value.value"
              :error-messages="passwordConfirm.errorMessage.value"
              :append-inner-icon="showPasswordConfirm ? 'mdi-eye' : 'mdi-eye-off'"
              @click:append-inner="showPasswordConfirm = !showPasswordConfirm"
              :type="showPasswordConfirm ? 'text' : 'password'"
              label="Confirmar senha"
              density="comfortable"
              variant="outlined"
              class="mb-2"
              prepend-inner-icon="mdi-lock-check"
            />

            <div class="d-flex flex-column">
                <v-btn type="submit" color="primary" class="mb-2 mb-md-3">
                  <v-icon start>mdi-account-plus</v-icon>
                  Cadastrar
                </v-btn>
                <v-btn @click="handleReset" class="mb-2 mb-md-3">
                  <v-icon start>mdi-backspace</v-icon>
                  Limpar
                </v-btn>
            </div>
          </form>
        </v-col>

        <v-col cols="12">
          <v-divider class="mb-4">
            <span class="text-caption text-disabled px-4">OU</span>
          </v-divider>
          <div class="d-flex flex-column mb-2">
            <p class="text-body-2 text-center">Já possui uma conta?</p>
          </div>
          <div class="d-flex flex-column">
            <v-btn
              @click="navigation"
              variant="outlined"
              color="primary"
            >
            <v-icon start>mdi-login</v-icon>
            Entrar
            </v-btn>
          </div>
        </v-col>

      </v-row>
    </v-container>
  </v-sheet>

</template>

<style scoped>
  .form-sheet {
    width: 100%;
    max-width: 480px;
    margin: auto;
    background: rgb(var(--v-theme-surface));
  }
</style>

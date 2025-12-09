import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

// Note: O Vuetify usa 'pt' para Português, que serve para o Brasil (pt-BR).
import { pt } from 'vuetify/locale' 

// 🔥 Adicione isso:
import { aliases, mdi } from 'vuetify/iconsets/mdi'

export default defineNuxtPlugin((nuxtApp) => {
  const vuetify = createVuetify({
    components,
    directives,
    
    // 2. ADIÇÃO DA CONFIGURAÇÃO DE LOCALE
    locale: {
      locale: 'pt', // Define o idioma padrão como Português
      messages: { pt }, // Inclui as mensagens de tradução em Português
      fallback: 'en', // Idioma de fallback (caso o Português não tenha alguma tradução)
    },
    
    icons: {
      defaultSet: 'mdi',
      aliases,
      sets: {
        mdi,
      },
    },
    theme: {
      defaultTheme: 'connect',
      themes: {
        connect: {
          dark: false,
          colors: {
            primary: '#25ddafff',
            secondary: '#391a4f',
            main: '#fafafa',
            user: '#82B1FF',
            admin: '#6fc05fff',
            error: '#FF5252',
            info: '#2196F3',
            success: '#4CAF50',
            warning: '#FB8C00',
            document: '#2b6d57ff',
            report: '#720e6aff'
          },
        },
      },
    },
  })

  nuxtApp.vueApp.use(vuetify)
})


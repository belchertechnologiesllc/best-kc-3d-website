/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WEB3FORMS_CONTACT_KEY?: string
  readonly VITE_WEB3FORMS_DANCE_KEY?: string
  readonly VITE_WEB3FORMS_SUBSCRIBE_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

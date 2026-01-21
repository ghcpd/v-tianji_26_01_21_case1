/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE?: string
  readonly VITE_API_V2?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

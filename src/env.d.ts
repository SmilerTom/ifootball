/// <reference types="astro/client" />

interface ImportMetaEnv { readonly PUBLIC_SITE_ORIGIN?: string; readonly PUBLIC_BASE_PATH?: string; readonly PUBLIC_SUPPORT_EMAIL?: string; readonly PUBLIC_PUBLISHER_NAME?: string; readonly PUBLIC_APP_STORE_URL?: string; readonly PUBLIC_LEGAL_APPROVAL_ID?: string; }

interface ImportMeta { readonly env: ImportMetaEnv; }

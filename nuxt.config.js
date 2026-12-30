// https://nuxt.com/docs/getting-started/deployment
import os from 'os';
import fs from 'fs-extra';
import path from 'path';

import glsl from 'vite-plugin-glsl';
import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify';
import autoprefixer from 'autoprefixer';
import postcssPxtorem from 'postcss-pxtorem';
import federation from '@originjs/vite-plugin-federation';

import {
  strategy,
  locales,
  langDir,
  defaultLang,
  fallbackLocale,
  detectBrowserLanguage
} from './i18n';

// @originjs/vite-plugin-federation
// https://archer102125220.github.io/parker-vue-lab/assets/parker-vue-lab-federation.js
// @app/federation/parker-vue-lab-federation.js
// https://archer102125220.github.io/parker-vue-lab/types/parker-vue-lab-federation.d.ts
// @app/federation/parker-vue-lab-federation.d.ts

const IS_DEBUG = process.env.VITE_DEBUG === 'true';
const IS_DEV = process.env.NODE_ENV !== 'production';

const CONTENT_SECURITY_POLICY = {
  'default-src': [
    "'self'",
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com',
    'https://www.googletagmanager.com',
    'https://*.youtube.com',
    'https://*.ytimg.com',
    'https://connect.facebook.net',
    'https://*.facebook.com',
    'https://*.fbcdn.net',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',
    // 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'base-uri': ["'self'"],
  'font-src': [
    "'self'",
    'data:',
    'blob:',
    'https://fonts.gstatic.com',
    'https://*.fbcdn.net',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',
    // 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'form-action': [
    "'self'",
    'https://*.facebook.com',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',
    // 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'img-src': [
    "'self'",
    'data:',
    'blob:',
    'https://*.ytimg.com',
    'https://*.youtube.com',
    'https://*.facebook.com',
    'https://*.fbcdn.net',
    'https://*.googletagmanager.com',
    'https://validator.swagger.io',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',
    // Univer 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'object-src': ["'none'"],
  'script-src-attr': ["'none'"],
  // 'script-src': [
  //   '\'self\'',
  //   '\'unsafe-inline\'',
  //   '\'unsafe-eval\'',
  //   '\'strict-dynamic\'',
  //   'https://www.googletagmanager.com',
  //   'https://*.youtube.com',
  //   'https://*.ytimg.com',
  //   'https://connect.facebook.net',
  //   'https://*.facebook.com',
  //   'https://*.fbcdn.net',
  //   'https://*.googleapis.com',
  //   'https://va.vercel-scripts.com',
  //   'https://unpkg.com/rxjs',
  //   'https://unpkg.com/@univerjs',
  //   'http://localhost:9980',
  //   'https://localhost:9980'
  // ],
  'script-src': [
    "'self'",
    "'unsafe-inline'",
    "'unsafe-eval'",
    'blob:',
    'https://www.googletagmanager.com',
    'https://*.youtube.com',
    'https://*.ytimg.com',
    'https://connect.facebook.net',
    'https://*.facebook.com',
    'https://*.fbcdn.net',
    'https://*.googleapis.com',
    'https://vercel.live',
    'https://gc.kis.v2.scr.kaspersky',
    'wss://gc.kis.v2.scr.kaspersky',
    'https://va.vercel-scripts.com',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',
    // 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    // a-frame debug 工具
    'https://unpkg.com/aframe-inspector@1.7.x/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'style-src': [
    "'self'",
    "'unsafe-inline'",
    'https://fonts.googleapis.com',
    'https://*.youtube.com',
    'https://*.facebook.com',
    'https://*.fbcdn.net',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',

    // 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'connect-src': [
    "'self'",
    'https://assets.vercel.com',
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com',
    'https://*.youtube.com',
    'https://*.ytimg.com',
    'https://*.facebook.com',
    'https://*.fbcdn.net',
    'https://graph.facebook.com',
    'https://*.google-analytics.com',
    'https://*.googleapis.com',
    'https://api.github.com',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',
    'ws://localhost:8000',
    // 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    // a-frame debug 工具
    'https://unpkg.com/aframe-inspector@1.7.x/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'worker-src': ["'self'", 'blob:'],
  'frame-ancestors': [
    "'self'",
    'https://*.youtube.com',
    'https://*.ytimg.com',
    'https://*.facebook.com',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',
    // 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'frame-src': [
    "'self'",
    'https://*.youtube.com',
    'https://*.ytimg.com',
    'https://www.googletagmanager.com',
    'https://*.facebook.com',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',
    // 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'media-src': [
    "'self'",
    'https://*.youtube.com',
    'https://*.ytimg.com',
    'https://*.facebook.com',
    'https://*.fbcdn.net',

    // 模組聯邦
    'https://archer102125220.github.io',

    // Univer 相關設定
    'https://unpkg.com/react@18.3.1/',
    'https://unpkg.com/react-dom@18.3.1/',
    'https://unpkg.com/rxjs@7.8.2/',
    'https://unpkg.com/echarts@5.6.0/',
    'https://unpkg.com/@univerjs/',
    'https://unpkg.com/@univerjs-pro/',
    'https://unpkg.com/vue@3/',
    'http://localhost:8000',
    // 不鎖版本設定
    'https://cdn.jsdelivr.net/npm/react/',
    'https://cdn.jsdelivr.net/npm/react-dom/',
    'https://cdn.jsdelivr.net/npm/rxjs/',
    'https://cdn.jsdelivr.net/npm/echarts/',
    'https://cdn.jsdelivr.net/npm/@univerjs/',
    'https://cdn.jsdelivr.net/npm/@univerjs-pro/',

    'http://localhost:9980',
    'https://localhost:9980'
  ],
  'upgrade-insecure-requests': true
};

const osType = os.type().toLocaleLowerCase();
// const windowsAlias = osType.includes('windows') && IS_DEV ? { '@': new URL('./', import.meta.url).href } : {};

// Only run TensorFlow setup in development on Windows
// Vercel uses Linux and doesn't need this
if (IS_DEV && osType.includes('windows') === true) {
  const targetDir = path.join(
    __dirname,
    'node_modules/@tensorflow/tfjs-node/lib/napi-v8'
  );
  const sourceDir = path.join(
    __dirname,
    'node_modules/@tensorflow/tfjs-node/lib/napi-v9/tensorflow.dll'
  );

  if (fs.existsSync(targetDir) === false) {
    fs.ensureDirSync(targetDir);
  }

  if (fs.existsSync(sourceDir) === true) {
    fs.copySync(sourceDir, path.join(targetDir, '/tensorflow.dll'), {
      overwrite: true
    });
  } else {
    console.warn('Source models directory not found:', sourceDir);
  }
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: {
    enabled: IS_DEV
  },
  hooks: {
    // Copy AI models to output directory during build
    async 'nitro:build:public-assets'(nitro) {
      console.log('🔧 Nitro compiled hook: Copying AI model files...');
      try {
        const sourceModelsDir = path.join(__dirname, 'public/ai_models');
        const targetModelsDir = path.join(
          nitro.options.output.dir,
          'public/ai_models'
        );
        // Check if source models directory exists
        if (fs.existsSync(sourceModelsDir)) {
          // Ensure target directory exists
          await fs.ensureDir(targetModelsDir);
          // Copy all model files
          await fs.copy(sourceModelsDir, targetModelsDir, {
            overwrite: true,
            errorOnExist: false
          });
          console.log('✅ AI models copied successfully');
          console.log('   Source:', sourceModelsDir);
          console.log('   Target:', targetModelsDir);
        } else {
          console.warn('⚠️  Models directory not found:', sourceModelsDir);
          console.warn('   Models will need to be added before deployment');
        }
      } catch (error) {
        console.error('❌ Failed to copy AI models:', error);
        // Don't throw - allow build to continue even if models aren't present yet
      }
    }
  },
  routeRules: {
    // Collabora WOPI endpoints：關閉 nuxt-security 的 CSRF 保護與速率限制
    // 因為 Collabora Docker 從容器內部發出請求，不帶 CSRF token / Origin header
    '/collabora/**': {
      security: {
        xssValidator: false,
        corsHandler: {
          origin: '*',
          methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
          allowHeaders: [
            'Content-Type',
            'Authorization',
            'X-WOPI-Override',
            'X-WOPI-Lock',
            'X-Requested-With'
          ],
          exposeHeaders: ['X-WOPI-Lock'],
          credentials: false,
          maxAge: '86400',
          preflight: { statusCode: 204 }
        },
        rateLimiter: false,
        requestSizeLimiter: {
          maxRequestSizeInBytes: 50 * 1024 * 1024, // 50MB（xlsx 可能很大）
          maxUploadFileRequestInBytes: 50 * 1024 * 1024
        },
        csrf: false
      }
    },

    // 啟用 WebSocket 代理
    '/universer-api/**': {
      proxy: `${process.env.VITE_UNIVERSER_DOCKER_HOST || 'http://localhost:8000'}/universer-api/**`
    },

    // '/': { isr: true },
    // '/en': { isr: true },
    // '/': { prerender: true },
    // '/en': { prerender: true },
    // '/components/**': { prerender: true },
    // '/components/**': { isr: true },

    // 若ISR 為整份專案，則可能導致部分api出現異常，prerender整份專案能使PWA快取整份專案至service worker
    // '/**': { prerender: true },
    '/offline': {
      prerender: true
    },
    '/api/nuxt-server/swagger-docs': {
      prerender: true
    },
    // 注意：首頁不能使用 ISR，因為 i18n 語言偵測需要動態執行
    // 若使用 ISR，第一個訪客的語言偵測結果會被快取，導致後續訪客都被重定向到錯誤的語系
    '/': {
      isr: false
    },
    '/zh': {
      isr: true
    },
    '/zh/**': {
      isr: 60 * 60 * 24
    },
    '/en': {
      isr: true
    },
    '/en/**': {
      isr: 60 * 60 * 24
    },
    '/components': {
      isr: 60 * 60 * 24
    },
    '/components/**': {
      isr: 60 * 60 * 24
    },
    '/directives': {
      isr: 60 * 60 * 24
    },
    '/directives/**': {
      isr: 60 * 60 * 24
    },
    '/css-drawing': {
      isr: 60 * 60 * 24
    },
    '/css-drawing/**': {
      isr: 60 * 60 * 24
    },
    '/route': {
      isr: 60 * 60 * 24
    },
    '/route/**': {
      isr: 60 * 60 * 24
    },
    '/components-test': {
      isr: 60 * 60 * 24
    },
    '/face-api': {
      isr: 60 * 60 * 24
    },
    '/fido2-lib': {
      isr: 60 * 60 * 24
    },
    '/frontend-api-cach-test': {
      isr: 60 * 60 * 24
    },
    '/home': {
      isr: 60 * 60 * 24
    },
    '/web-authn': {
      isr: 60 * 60 * 24
    },
    '/web-cam': {
      isr: 60 * 60 * 24
    },
    '/firebase': {
      isr: 60 * 60 * 24
    },
    '/firebase/cloud-messaging': {
      swr: 15
    },
    '/face-swap/backend': {
      isr: 60 * 60 * 24
      // ssr: false,
      // swr: false,
      // isr: false
    }

    // '/articles/*': { swr: 3600 },
    // '/admin/**': { ssr: false }
  },
  nitro: {
    experimental: {
      websocket: true,
      // Allow larger file uploads (10MB) for face swap images
      bodySizeLimit: 10 * 1024 * 1024 // 10MB
    },
    hooks: {
      'prerender:generate'(route) {
        const routesToSkip = ['/firebase/cloud-messaging'];
        if (routesToSkip.includes(route.route)) {
          route.skip = true;
        }
      }
    },
    // Ensure public assets are properly handled
    publicAssets: [
      {
        dir: 'public',
        maxAge: 60 * 60 * 24 * 365 // 1 year cache for static assets
      }
    ]
  },
  alias: {
    // ...windowsAlias,
    '@': __dirname,
    '@app': path.join(__dirname, 'app'),
    '@server': path.join(__dirname, 'server'),
    '@i18n': path.join(__dirname, 'i18n'),
    '@public': path.join(__dirname, 'public'),
    '@models': path.join(__dirname, 'models'),
    '@services': path.join(__dirname, 'services'),
    '@shared': path.join(__dirname, 'shared'),
    '@service-worker': path.join(__dirname, 'service-worker'),
    '@modules': path.join(__dirname, 'modules'),

    '~': __dirname,
    '~app': path.join(__dirname, 'app'),
    '~server': path.join(__dirname, 'server'),
    '~i18n': path.join(__dirname, 'i18n'),
    '~style': path.join(__dirname, 'style'),
    '~public': path.join(__dirname, 'public'),
    '~models': path.join(__dirname, 'models'),
    '~services': path.join(__dirname, 'services'),
    '~shared': path.join(__dirname, 'shared'),
    '~service-worker': path.join(__dirname, 'service-worker'),
    '~modules': path.join(__dirname, 'modules')
  },
  vite: {
    ...(IS_DEBUG === true
      ? {
          esbuild: {
            // 默认情况下，esbuild 可能会移除 'debugger' 和 'console'
            // 明确设置为不移除 'console.log' 等
            drop: ['debugger'], // 仍然移除 debugger
            pure: []
          }
        }
      : {}),
    $client: {
      plugins: [
        federation({
          remotes: {
            // 避免瀏覽器快取到舊版本
            ['parker-vue-lab-federation']:
              'https://archer102125220.github.io/parker-vue-lab/assets/parker-vue-lab-federation.js?v=' +
              Date.now()
          },
          shared: {
            vue: {},
            vuetify: {},
            pinia: {
              version: '2.3.1'
            },
            // '@univerjs-pro/collaboration-client': {},
            // '@univerjs-pro/live-share': {},
            // '@univerjs/docs-quick-insert-ui': {},
            // '@univerjs/preset-docs-advanced': {},
            // '@univerjs/preset-docs-core': {},
            // '@univerjs/preset-docs-drawing': {},
            // '@univerjs/preset-docs-hyper-link': {},
            // '@univerjs/preset-docs-thread-comment': {},
            // '@univerjs/preset-sheets-advanced': {},
            // '@univerjs/preset-sheets-collaboration': {},
            // '@univerjs/preset-sheets-conditional-formatting': {},
            // '@univerjs/preset-sheets-core': {},
            // '@univerjs/preset-sheets-data-validation': {},
            // '@univerjs/preset-sheets-drawing': {},
            // '@univerjs/preset-sheets-filter': {},
            // '@univerjs/preset-sheets-find-replace': {},
            // '@univerjs/preset-sheets-hyper-link': {},
            // '@univerjs/preset-sheets-note': {},
            // '@univerjs/preset-sheets-sort': {},
            // '@univerjs/preset-sheets-table': {},
            // '@univerjs/preset-sheets-thread-comment': {},
            // '@univerjs/presets': {},
            // '@univerjs/sheets-crosshair-highlight': {},
            // '@univerjs/sheets-zen-editor': {},
            // '@univerjs/ui-adapter-vue3': {},
            // '@univerjs/uniscript': {},
            // '@univerjs/core': {},
            'vue-i18n': {
              version: '10.0.8'
            }
          }
        })
      ]
    },
    plugins: [glsl()],

    server: {
      hmr: process.env.HMR !== 'false' ? undefined : false
    },
    vue: {
      template: {
        transformAssetUrls,
        compilerOptions: {
          isCustomElement: (tag) => tag.startsWith('a-')
        }
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern-compiler', // or "modern", "legacy"
          additionalData:
            '@use "@app/assets/styles/variable.scss" as *; @use "@app/assets/styles/mixin.scss" as *;'
        }
      },
      postcss: {
        plugins: [
          autoprefixer,
          postcssPxtorem({
            rootValue: 16, // 1rem 對應的 px
            propWhiteList: ['*'],
            minPixelValue: 2
          }),
          // https://github.com/cuth/postcss-pxtorem/blob/master/index.js#L119C37-L119C37
          // https://juejin.cn/post/7033773414363955230#heading-3
          {
            postcssPlugin: 'postcss-zerorem',
            Declaration(decl) {
              if (/\+\s0\)/gi.test(decl.value)) {
                decl.value = decl.value.replace(/\+\s0\)/gi, '+ 0rem)');
              }
            }
          }
        ]
      }
    }
  },
  app: {
    head: {
      meta: [
        {
          name: 'viewport',
          content: 'width=device-width, initial-scale=1, viewport-fit=cover'
        }
      ],
      htmlAttrs: {
        lang: defaultLang || 'zh-TW'
      },
      // https://realfavicongenerator.net/
      link: [
        {
          rel: 'icon',
          type: 'image/x-icon',
          href: '/img/ico/favicon.ico'
        }
      ],
      noscript: [
        // Google Tag Manager (noscript)
        {
          textContent: `<iframe src="https://www.googletagmanager.com/ns.html?id=${process.env.VITE_GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          tagPosition: 'bodyOpen'
        }
      ]
    }
  },
  css: ['@app/assets/styles/global.scss', '@app/assets/styles/animation.scss'],
  imports: {
    dirs: [
      '@app/composables',
      '@app/composables/debounce',
      '@app/composables/useRequest',
      '@app/store',
      '@app/aframe/composables'
    ]
  },
  components: {
    dirs: [
      { path: '@app/aframe/components', extensions: ['.vue'], prefix: false },
      '@app/components'
    ]
  },
  modules: [
    '@nuxt/eslint',
    '@pinia/nuxt',
    (options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) =>
        config.plugins.push(vuetify())
      );
    },
    '@nuxtjs/i18n',
    '@vite-pwa/nuxt',
    'nuxt-security',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxtjs/seo'
  ],
  i18n: {
    strategy,
    locales,
    langDir,
    defaultLocale: defaultLang,
    fallbackLocale,
    detectBrowserLanguage
  },

  // https://vite-pwa-org-zh.netlify.app/guide/
  pwa: {
    injectRegister: 'script-defer',
    strategies: 'injectManifest',
    // default -> 'public', nuxt4 build -> 'app/public'
    srcDir: '../service-worker',
    // default -> 'sw.js'
    filename: 'service-worker.js',

    registerType: 'autoUpdate',

    // https://www.fotor.com/tw/features/crop.html 圖片編輯（包含裁切功能）
    // https://www.photoroom.com/zh-tw/tools/background-remover 去除背景
    // https://remove-white-background.imageonline.co/cn/ 去除背景
    // https://www.freeconvert.com/image-converter 圖片轉檔
    // https://cloudconvert.com/png-to-webp 圖片轉檔
    // https://realfavicongenerator.net/
    manifest: {
      name: 'Parker Chen 的Nuxt實驗室',
      short_name: "Parker Chen's Nuxt Lab",
      // lang: 'zh-tw',
      lang: defaultLang,
      icons: [
        {
          src: '/img/ico/apple-touch-icon.png',
          sizes: '180x180',
          type: 'image/png',
          purpose: 'maskable'
        },
        {
          src: '/img/ico/web-app-manifest-192x192.png',
          sizes: '192x192',
          type: 'image/png',
          purpose: 'maskable'
        },
        {
          src: '/img/ico/web-app-manifest-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable'
        },
        {
          src: '/img/ico/web-app-manifest-512x512.png',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'any'
        },
        {
          src: '/img/ico/favicon.ico',
          sizes: '48x48',
          type: 'image/png',
          purpose: 'monochrome'
        }
      ],
      theme_color: '#d5fff8',
      background_color: '#d5fff8',
      display: 'standalone'
    },

    injectManifest: {
      // https://vite-pwa-org-zh.netlify.app/guide/faq.html#missing-assets-from-sw-precache-manifest
      // https://www.elecfans.com/tools/zijiehuansuan.html
      maximumFileSizeToCacheInBytes: 1024 * 1024 * 5, // 5MB - 降低限制，只快取核心資源

      // https://vite-pwa-org.netlify.app/guide/static-assets.html#globpatterns
      // 只預快取核心應用資源，大型文件使用運行時快取
      globPatterns: [
        '**/*.{js,css,html}',
        // 'img/ico/**/*.{png,ico,svg}', // 只快取圖標
        'img/**/*.{jpg,jpeg,png,ico,svg,webp}', // 只快取圖片
        'robots.txt'
      ],

      // 排除大型文件和不必要的資源
      globIgnores: [
        '**/google*.html', // 排除所有以 google 開頭的驗證檔
        '**/test.html', // 或是其他不需要快取的測試檔
        '**/ai_models/**', // 排除 face-api 模型文件（15MB），改用運行時快取
        '**/node_modules/**',
        '**/*.map'
      ]

      // 注意：離線頁面 /offline 已經通過 globPatterns 中的 '**/*.html' 自動包含
      // 不需要使用 additionalManifestEntries 重複添加
      // additionalManifestEntries: [
      //   { url: '/offline', revision: null }
      // ],
    },

    devOptions: {
      enabled: IS_DEV,
      suppressWarnings: true
    }
  },

  security: {
    removeLoggers: IS_DEBUG === false,
    reportOnly: IS_DEBUG,

    headers: {
      contentSecurityPolicy: CONTENT_SECURITY_POLICY,
      // contentSecurityPolicy: [],
      // reportOnly 模式:https://nuxt-security.vercel.app/advanced/faq#set-content-security-policy-report-only
      crossOriginEmbedderPolicy: false,
      // crossOriginEmbedderPolicy: 'credentialless',
      // crossOriginEmbedderPolicy: 'require-corp',
      // crossOriginOpenerPolicy: 'same-origin',
      // crossOriginResourcePolicy: 'cross-origin',
      permissionsPolicy: {
        // notifications: ['self'], // 允許同源使用通知
        accelerometer: ['self', '"https://*.youtube.com"'], // 允許同源和YouTube使用加速計
        autoplay: ['self', '"https://*.youtube.com"'], // 允許同源和YouTube自動播放媒體
        camera: ['self', '"https://*.youtube.com"'], // 允許同源使用攝影機和YouTube自動播放媒體
        // 'cross-origin-isolated': [], // 根據需求設定
        // displaycapture: [],      // 螢幕截取，謹慎使用
        fullscreen: ['self', '"https://*.youtube.com"'], // 允許同源和YouTube使用全螢幕和YouTube自動播放媒體
        geolocation: ['self'], // 允許同源獲取地理位置，若需特定外部來源，可加入如 "https://example.com"
        // gyroscope: ['self'],     // 允許同源使用陀螺儀
        // magnetometer: ['self'],  // 允許同源使用磁力計
        microphone: ['self', '"https://*.youtube.com"'] // 允許同源使用麥克風和YouTube自動播放媒體
        // midi: [],                // MIDI 裝置
        // payment: ['self'],       // 允許同源使用支付請求 API
        // usb: [],                 // USB 裝置
        // xrspatialtracking: [],   // XR 空間追蹤
      }
    }
  },

  site: {
    url: process.env.VITE_DOMAIN,
    defaultLocale: defaultLang
  },

  robots: {
    // 定義規則
    groups: [
      {
        userAgent: ['*'], // 針對所有爬蟲
        allow: ['/'], // 允許所有路徑
        // 禁止爬取 WebRTC 相關路徑
        disallow: [
          '/web-rtc/server-sent-event/room',
          '/zh/web-rtc/server-sent-event/room',
          '/en/web-rtc/server-sent-event/room',
          '/web-rtc/socket.io/room',
          '/zh/web-rtc/socket.io/room',
          '/en/web-rtc/socket.io/room',
          '/web-rtc/websocket/room',
          '/zh/web-rtc/websocket/room',
          '/en/web-rtc/websocket/room',
          '/server-sent-event-test/room-get',
          '/zh/server-sent-event-test/room-get',
          '/en/server-sent-event-test/room-get',
          '/server-sent-event-test/room-post',
          '/zh/server-sent-event-test/room-post',
          '/en/server-sent-event-test/room-post',
          '/offline',
          '/zh/offline',
          '/en/offline'
        ]
      }
    ],
    sitemap: process.env.VITE_DOMAIN + '/sitemap.xml'
  },

  build: {
    transpile:
      IS_DEV === true
        ? [
            'vuetify',
            'date-fns',
            '@vuepic/vue-datepicker',
            'unhead',
            '@unhead/vue',
            /@syncfusion/
          ]
        : [
            'vuetify',
            'date-fns',
            '@vuepic/vue-datepicker',
            'unhead',
            '@unhead/vue',
            /@syncfusion/,
            'lodash'
          ]
  },

  runtimeConfig: {
    public: {
      // VITE_APP_ID: process.env.VITE_APP_ID,
      // VITE_FIREBASE_API_KEY: process.env.VITE_FIREBASE_API_KEY,
      // VITE_ANDROID_FIREBASE_CREDENTIAL: process.env.VITE_ANDROID_FIREBASE_CREDENTIAL,
      // VITE_FIREBASE_CREDENTIAL: process.env.VITE_FIREBASE_CREDENTIAL,
      // VITE_IOS_FIREBASE_CREDENTIAL: process.env.VITE_IOS_FIREBASE_CREDENTIAL,
      // VITE_FIREBASE_VAPID_KEY: process.env.VITE_FIREBASE_VAPID_KEY,
      // VITE_MESSAGING_SENDER_ID: process.env.VITE_MESSAGING_SENDER_ID,

      // VITE_GTM_ID: process.env.VITE_GTM_ID,
      // VITE_API_BASE: process.env.VITE_API_BASE || '/api',

      // VITE_SOCKET_IO_BASE_PATH:
      //   process.env.VITE_SOCKET_IO_BASE_PATH || '/',
      // VITE_GOOGLE_CLIENT_ID: process.env.VITE_GOOGLE_CLIENT_ID,
      // VITE_FACEBOOK_APP_ID: process.env.VITE_FACEBOOK_APP_ID,
      // VITE_FACEBOOK_API_VERSION: process.env.VITE_FACEBOOK_API_VERSION,
      // VITE_LINE_CLIENT_ID: process.env.VITE_LINE_CLIENT_ID,
      // VITE_LINE_CLIENT_SECRET: process.env.VITE_LINE_CLIENT_SECRET,
      // VITE_LINE_CALLBACK_URI: process.env.VITE_LINE_CALLBACK_URI,

      HTTPS:
        process.env.HTTPS === 'true' || process.env.NODE_ENV === 'production',
      isDev: IS_DEV,
      isVercel: process.env.VERCEL === '1' || process.env.VERCEL === 'true'
    }
  }
});

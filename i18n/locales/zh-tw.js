// Import Univer specific locales
import univerCustomZhTw from '../../app/utils/third-party/univer/i18n/zh-TW.js';
import vuetifyZhHant from 'vuetify/lib/locale/zh-Hant.mjs';

export const zhTw = {
  en: '英文',
  'zh-tw': '繁體中文',
  system: {
    systemName: 'Parker 的 Nuxt實驗室',
    defaultTitle: 'Parker 的 Nuxt實驗室',
    titleTemplate: 'Parker 的 Nuxt 實驗室',
    description: 'Parker 的 Nuxt實驗室'
  },
  index: {
    about: '關於本站',
    components: '自製組件及第三方整合組件',
    directives: '自製vue指令',
    route: 'route相關測試',
    css_drawing: 'css繪圖相關測試',
    web_authn: '生物辨識測試（原生）',
    fido2_lib: '生物辨識測試（fido2-lib）',
    web_cam: 'WebCam測試',
    face_api: 'face-api測試',
    face_swap: 'AI 換臉 測試',
    frontend_cach_api: '前端api快取測試',
    firebase: 'firebase整合測試',
    socket: 'socket測試',
    server_sent_event: 'Server Sent Event測試',
    web_rtc: 'WebRTC測試',
    swagger_doc: 'Swagger API 文檔',
    indexeddb_demo: 'IndexedDB ORM 展示',
    virtual_reality: '虛擬實境實驗室',
    notes: 'Notion 筆記',
    animation: '動畫效果展示',
    office_tool: '辦公工具'
  },
  office_tool_page: {
    hero: {
      title: '辦公工具 (Office Tools)',
      description: '探索不同的文件、試算表與 PDF 實作方式。'
    },
    categories: {
      doc: '文件 (Doc)',
      sheet: '試算表 (Sheet)',
      pdf: 'PDF'
    },
    items: {
      collabora_doc: {
        title: 'Collabora Doc',
        desc: '使用 Collabora 進行協作文件編輯。'
      },
      syncfusion_doc: {
        title: 'Syncfusion Doc',
        desc: '由 Syncfusion 提供的文件編輯器。'
      },
      tiptap_doc: {
        title: 'Tiptap Doc',
        desc: '使用 Tiptap 的富文本文件編輯。'
      },
      univer_doc: {
        title: 'Univer Doc',
        desc: '由 Univer 提供的文件編輯功能。'
      },
      univer_federation_doc: {
        title: 'Univer Federation Doc',
        desc: '透過模組聯邦整合 Univer 的文件編輯功能。'
      },
      collabora_sheet: {
        title: 'Collabora Sheet',
        desc: '使用 Collabora 進行協作試算表編輯。'
      },
      syncfusion_sheet: {
        title: 'Syncfusion Sheet',
        desc: '由 Syncfusion 提供的試算表編輯器。'
      },
      univer_sheet: {
        title: 'Univer Sheet',
        desc: '由 Univer 提供的試算表功能。'
      },
      univer_federation_sheet: {
        title: 'Univer Federation Sheet',
        desc: '透過模組聯邦整合 Univer 的試算表功能。'
      },
      pdf_reader: {
        title: 'PDF.js 閱讀器',
        desc: '使用 PDF.js 整合的 PDF 閱讀與互動功能。'
      }
    }
  },
  collabora_doc_page: {
    title: 'Collabora Doc 編輯器',
    description:
      '礙於本專案目前部署環境為 Vercel（Serverless Functions），而 Collabora 需要 Docker 啟動主要編輯檔案的服務，因此本示範僅能在本機 Docker 環境下展示。',
    docker_btn: 'Collabora Docker'
  },
  collabora_sheet_page: {
    title: 'Collabora Sheet 編輯器',
    description:
      '礙於本專案目前部署環境為 Vercel（Serverless Functions），而 Collabora 需要 Docker 啟動主要編輯檔案的服務，因此本示範僅能在本機 Docker 環境下展示。',
    docker_btn: 'Collabora Docker'
  },
  home: {
    hero: {
      subtitle: '探索 Nuxt 4 的無限可能',
      description:
        '一個以 Nuxt 4 為核心的實驗型專案，整合 PWA、即時通訊、AI/ML、完整測試套件等現代化前後端技術',
      cta_explore: '開始探索',
      cta_about: '了解更多'
    },
    features: {
      title: '核心特色',
      pwa: {
        title: 'PWA 支援',
        description:
          '完整的漸進式網頁應用支援，包含 Service Worker、離線快取、推播通知等功能'
      },
      realtime: {
        title: '即時通訊',
        description:
          '整合 WebRTC、Socket.IO、WebSocket 和 Server-Sent Events 等多種即時通訊技術'
      },
      ai: {
        title: 'AI/ML 整合',
        description:
          '整合 face-api.js、TensorFlow.js 等機器學習框架，實現人臉辨識、換臉等 AI 功能'
      },
      testing: {
        title: '完整測試',
        description: '使用 Playwright 進行 E2E 測試，確保專案品質與穩定性'
      }
    },
    navigation: {
      title: '功能導覽'
    },
    nav: {
      about_desc: '了解專案的技術架構、使用的技術棧和開發理念',
      components_desc: '探索自製組件和第三方整合組件的實作範例',
      directives_desc: '查看自製 Vue 指令的實作和使用方式',
      route_desc: '測試 Nuxt 路由相關功能和特性',
      css_drawing_desc: '使用 CSS 和動畫庫創作的視覺效果展示',
      web_authn_desc: '原生 WebAuthn API 的生物辨識實作',
      fido2_lib_desc: '使用 fido2-lib 實作的生物辨識功能',
      web_cam_desc: 'WebCam 視訊串流的應用測試',
      face_api_desc: 'face-api.js 人臉辨識功能展示',
      frontend_cach_api_desc: '前端 API 快取策略的實作與測試',
      firebase_desc: 'Firebase 服務整合，包含 Cloud Messaging 推播通知',
      socket_desc: 'Socket.IO 和 WebSocket 即時通訊測試',
      server_sent_event_desc: 'Server-Sent Events 單向即時通訊實作',
      web_rtc_desc: 'WebRTC 點對點視訊通話功能測試',
      face_swap_desc: 'AI 人臉交換技術的實作展示',
      swagger_doc_desc: '使用 Swagger UI 展示 Nuxt Server API 的完整文檔',
      indexeddb_demo_desc: '自製 IndexedDB ORM 工具的功能展示與測試',
      virtual_reality_desc: '探索 WebVR 和 WebXR，包含全景圖與 3D 虛擬視覺展示',
      notes_desc: '日常工作與私下研究的 SEO 及技術實戰紀錄',
      animation_desc: '各種動畫效果與功能展示',
      office_tool_desc: '探索不同的文件、試算表與 PDF 實作工具',
      read_on_notion: '在 Notion 閱讀'
    },
    stats: {
      components: '組件數量',
      pages: '頁面數量',
      features: '功能模組',
      tests: '測試案例'
    }
  },
  virtual_reality: {
    title: '虛擬實境',
    subtitle: 'WebVR 與 WebXR 實驗項目',
    description: '探索 WebVR 和 WebXR，包含全景圖與 3D 虛擬視覺展示。',
    aframe_demo: 'A-Frame 展示',
    aframe_desc: '使用 A-Frame 框架構建的 3D 與 WebVR 體驗。',
    krpano_demo: 'Krpano 展示',
    krpano_desc: '使用 Krpano 實現互動式 360° 全景圖導覽的展示。'
  },
  about: {
    hero: {
      title: '關於本站',
      subtitle: '探索 Nuxt 4 的實驗性專案',
      description: '一個專注於現代化前端技術探索與實踐的實驗室'
    },
    overview: {
      title: '專案概述',
      intro:
        'Parker 的 Nuxt 實驗室是一個以 Nuxt 4 為核心的實驗型專案，旨在探索和實踐現代化的前後端技術。',
      purpose:
        '本專案的主要目的是測試和整合各種前沿技術，包括 PWA、即時通訊、AI/ML 等，並建立一套完整的開發實踐範例。',
      features:
        '透過自製組件和第三方整合，我們打造了一個功能豐富、架構清晰的技術展示平台。',
      view_source: '查看 GitHub 原始碼',
      view_nextjs: '查看 Next.js 版本'
    },
    tech_stack: {
      title: '技術棧',
      frontend: {
        title: '前端技術',
        items: ['Nuxt 4', 'Vue 3', 'Vuetify 3', 'TypeScript', 'SCSS']
      },
      backend: {
        title: '後端技術',
        items: ['Nuxt Server', 'H3', 'Nitro', 'Node.js']
      },
      tools: {
        title: '開發工具',
        items: ['Vite', 'Playwright', 'ESLint', 'Git']
      },
      features_tech: {
        title: '特色功能',
        items: ['PWA', 'i18n', 'WebRTC', 'Socket.IO', 'face-api.js']
      }
    },
    features: {
      title: '核心功能',
      pwa: {
        title: 'PWA 支援',
        description:
          '完整的漸進式網頁應用支援，包含 Service Worker、離線快取、推播通知等功能'
      },
      realtime: {
        title: '即時通訊',
        description:
          '整合 WebRTC、Socket.IO、WebSocket 和 Server-Sent Events 等多種即時通訊技術'
      },
      ai: {
        title: 'AI/ML 整合',
        description:
          '整合 face-api.js、TensorFlow.js 等機器學習框架，實現人臉辨識、換臉等 AI 功能'
      },
      testing: {
        title: '完整測試',
        description: '使用 Playwright 進行 E2E 測試，確保專案品質與穩定性'
      },
      components: {
        title: '自製組件',
        description:
          '為避免套件相容性問題，自行實作多個常用組件，確保專案的穩定性和可控性'
      },
      i18n: {
        title: '國際化',
        description: '完整的多語言支援，提供繁體中文和英文介面'
      }
    },
    development: {
      title: '開發理念',
      philosophy:
        '本專案秉持「實驗、學習、分享」的理念，透過實作來深入理解各種技術的運作原理。',
      approach:
        '我們重視程式碼品質、使用者體驗和技術創新，持續探索前端開發的最佳實踐。',
      design_credit: '網站美術設計由 AI 輔助完成，所有功能實作皆為原創開發。'
    }
  },
  components_page: {
    hero: {
      title: '組件展示',
      subtitle: '自製組件與第三方整合',
      description:
        '為避免套件相容性問題，自行實作多個常用組件，確保專案的穩定性和可控性'
    },
    categories: {
      ui: 'UI 組件',
      functional: '功能組件',
      integration: '第三方整合',
      combined: '綜合測試'
    },
    intro: {
      custom:
        '自製組件主要是為避免因套件版本相容性或專案性質不合適使用 npm 上相關工具之狀況，因此自己實作相關組件。',
      integration:
        '第三方整合主要是因為該套件並未提供 Vue 版本，因此整合純 JS 版本為組件的方式做實作。'
    }
  },
  directives_page: {
    hero: {
      title: '自製指令',
      subtitle: 'Vue 自訂指令展示',
      description:
        '為避免套件相容性問題，自行實作常用的 Vue 指令，提供更靈活的 DOM 操作能力'
    },
    intro:
      '自製 Vue 指令主要是為了避免因套件版本相容性或專案性質不合適使用 npm 上相關工具之狀況，因此自己實作相關指令。'
  },
  route_page: {
    hero: {
      title: '路由測試',
      subtitle: 'Nuxt 路由功能測試',
      description: '用於複現特定路由狀況，作為筆記用途的測試頁面'
    },
    intro:
      '主要用作複現路由相關狀況，包含 query 參數、params 參數與上一頁導航等功能測試。',
    tests_list_title: '路由測試列表'
  },
  query_back_test_page: {
    hero: {
      title: 'Query 參數測試',
      subtitle: '路由 Query 參數與上一頁導航',
      description: '測試路由的 query 參數變化與瀏覽器歷史紀錄行為'
    },
    current_value_label: '目前 Query 值：',
    btn_push: '增加 Query (Push)',
    btn_replace: '增加 Query (Replace)',
    push_title: 'Push：',
    push_desc: '會增加瀏覽器歷史紀錄，可以按上一頁返回',
    replace_title: 'Replace：',
    replace_desc: '會替換當前歷史紀錄，無法按上一頁返回'
  },
  params_back_test_page: {
    hero: {
      title: 'Params 參數測試',
      subtitle: '路由 Params 參數與上一頁導航',
      description: '測試路由的動態 params 參數變化與瀏覽器歷史紀錄行為'
    },
    current_value_label: '目前 Params 值：',
    btn_push: '增加 Params (Push)',
    btn_replace: '增加 Params (Replace)',
    push_title: 'Push：',
    push_desc: '會增加瀏覽器歷史紀錄，可以按上一頁返回',
    replace_title: 'Replace：',
    replace_desc: '會替換當前歷史紀錄，無法按上一頁返回',
    note_title: '注意：',
    note_desc: '動態參數修改可能需要特殊處理',
    issue_link: '相關 Issue'
  },
  css_drawing_page: {
    hero: {
      title: 'CSS 繪圖',
      subtitle: 'CSS 繪圖與 Anime.js 整合',
      description: '以 CSS 繪圖技術與 Anime.js 動畫庫整合為主的測試頁面'
    },
    intro:
      '主要以 CSS 繪圖及 Anime.js 整合測試為主，包含三角形、六邊形等幾何圖形繪製與動畫效果。',
    tests_list_title: 'CSS 繪圖測試列表'
  },
  triangle_test_page: {
    hero: {
      title: 'CSS 三角形測試',
      subtitle: 'CSS Border 繪製三角形展示',
      description: '使用 CSS border 屬性繪製各種方向的三角形'
    }
  },
  triangle_full_test_page: {
    hero: {
      title: 'CSS 三角形滿版測試',
      subtitle: 'CSS 全螢幕三角形展示',
      description: '測試 CSS 三角形在滿版布局中的應用'
    }
  },
  triangle_anime_test_page: {
    hero: {
      title: 'CSS 三角形動畫測試',
      subtitle: 'CSS 三角形動畫效果展示',
      description: '測試 CSS 三角形搭配動畫的效果'
    }
  },
  hexagon_test_page: {
    hero: {
      title: 'CSS 六邊形測試',
      subtitle: 'CSS 六邊形繪製展示',
      description: '使用 CSS 繪製六邊形圖形'
    }
  },
  svg_color_change_page: {
    hero: {
      title: 'SVG 變色測試',
      subtitle: 'SVG 動態變色展示',
      description: '測試 SVG 圖片的動態變色效果'
    },
    pseudo_element_test: '偽元素測試：'
  },
  socket_test_page: {
    hero: {
      title: 'Socket 測試',
      subtitle: 'WebSocket 與 Socket.IO 測試',
      description:
        '紀錄原生 WebSocket 配合 Nuxt 4 內建功能，以及前後端皆由 Socket.IO 實作的結果'
    },
    intro:
      '紀錄原生配合 Nuxt 4 內建的 WebSocket 以及前後端皆由 Socket.IO 實作的結果。',
    warning:
      '當前部署環境可能不支援 WebSocket（如：Vercel 等部署平台），可能會無效。',
    tests_list_title: 'Socket 測試列表',
    test_socket_io_label: '前後端皆由 Socket.IO 做處理',
    test_websocket_label: '前端原生 / 後端 Nuxt 4 內建'
  },
  socket_io_page: {
    hero: {
      title: 'Socket.IO 測試',
      subtitle: 'Socket.IO 雙向通訊測試',
      description: '使用 Socket.IO 實現前後端即時雙向通訊'
    },
    connection_status: '連線狀態:',
    connected: '已連線',
    disconnected: '未連線',
    send_message_title: '發送訊息',
    input_message_label: '輸入訊息',
    input_message_placeholder: '輸入要發送的測試訊息...',
    send_btn: '發送',
    received_data_label: '接收到的 data：',
    no_message_yet: '尚未收到任何訊息...'
  },
  websocket_page: {
    hero: {
      title: '原生 WebSocket 測試',
      subtitle: 'Nuxt 4 內建 WebSocket 測試',
      description: '使用 Nuxt 4 內建的 WebSocket 功能進行原生通訊測試'
    },
    send_message_title: '發送訊息',
    input_message_label: '輸入訊息',
    input_message_placeholder: '輸入要發送的測試訊息...',
    send_btn: '發送',
    received_data_label: '接收到的 data：',
    no_message_yet: '尚未收到任何訊息...'
  },
  sse_page: {
    hero: {
      title: 'Server-Sent Events 測試',
      subtitle: 'SSE 即時推送測試',
      description: '測試全域及依照 route param 做分組的 Server-Sent Events 功能'
    },
    intro:
      '測試全域及依照 route param 做分組的 Server-Sent Events，包含 GET 與 POST 方法。',
    tests_list_title: 'SSE 測試列表'
  },
  sse_global_get_page: {
    hero: {
      title: 'SSE 全域接收 (GET)',
      subtitle: '使用 GET 方法接收 Server-Sent Events',
      description: '測試使用 EventSource 標準 API 接收全域 SSE 事件'
    },
    received_data_label: '接收到的 data：'
  },
  sse_global_post_page: {
    hero: {
      title: 'SSE 全域接收 (POST)',
      subtitle: '使用 POST 方法接收 Server-Sent Events',
      description: '測試使用自訂 POST EventSource 接收全域 SSE 事件'
    },
    received_data_label: '接收到的 data：'
  },
  sse_room_get_page: {
    hero: {
      title: 'SSE 房間接收 (GET)',
      subtitle: '使用 GET 方法接收房間內 SSE',
      description: '依據 Route Param 分組的 SSE 接收測試'
    },
    room_id_label: 'Room ID:',
    copy_id_title: '複製 Room ID',
    copied: '已複製！',
    share_url_label: '分享網址:',
    copy_url: '複製網址',
    url_copied: '已複製網址！',
    received_data_label: '接收到的 data：',
    no_message_yet: '尚未收到任何訊息...',
    create_room_title: '建立房間',
    create_room_desc: '自動產生 Room ID 並進入房間',
    create_room_btn: '建立 SSE 房間',
    join_room_title: '加入房間',
    join_room_desc: '輸入 Room ID 加入現有房間',
    input_placeholder: '請輸入 UUID 格式的 Room ID',
    invalid_uuid: '無效的 Room ID 格式',
    join_room_btn: '加入房間'
  },
  sse_room_post_page: {
    hero: {
      title: 'SSE 房間接收 (POST)',
      subtitle: '使用 POST 方法接收房間內 SSE',
      description: '依據 Route Param 分組的 SSE POST 接收測試'
    },
    room_id_label: 'Room ID:',
    copy_id_title: '複製 Room ID',
    copied: '已複製！',
    share_url_label: '分享網址:',
    copy_url: '複製網址',
    url_copied: '已複製網址！',
    received_data_label: '接收到的 data：',
    no_message_yet: '尚未收到任何訊息...',
    create_room_title: '建立房間',
    create_room_desc: '自動產生 Room ID 並進入房間 (POST 模式)',
    create_room_btn: '建立 SSE 房間 (POST)',
    join_room_title: '加入房間',
    join_room_desc: '輸入 Room ID 加入現有房間 (POST 模式)',
    input_placeholder: '請輸入 UUID 格式的 Room ID',
    invalid_uuid: '無效的 Room ID 格式',
    join_room_btn: '加入房間'
  },
  web_rtc_page: {
    hero: {
      title: 'WebRTC 測試',
      subtitle: 'WebRTC 即時視訊通訊測試',
      description:
        'WebRTC 的實作測試，配合不同的信令傳輸方式（Socket.IO、WebSocket、SSE）'
    },
    intro:
      'WebRTC 的實作測試，主要分為配合 Socket.IO、WebSocket 和 Server-Sent Events 三種信令傳輸方式。',
    note: '目前視訊功能已初步完成，但是詳細的流程尚未完成，若要測試需手動複製網址才能做測試。',
    tests_list_title: 'WebRTC 測試列表',
    test_socket_io_label: '配合 Socket.IO 實作',
    test_websocket_label: '配合前端原生 / 後端 Nuxt 4 內建實作',
    test_sse_label: '配合 SSE 實作',
    websocket_env_warning:
      '*當前部署環境可能不支援 Websocket （如：vercel等部署平台），可能會無效',
    creating_room: '正在建立視訊房間...',
    create_video_chat: '建立視訊聊天',
    create_new_room: '建立新房間',
    or: '或',
    join_video_chat: '加入視訊聊天',
    input_room_id_placeholder: '輸入房間 ID...',
    invalid_room_id: '無效視訊 ID',
    join_room: '加入房間'
  },
  web_rtc_socket_io_page: {
    hero: {
      title: 'WebRTC + Socket.IO',
      subtitle: '使用 Socket.IO 作為信令傳輸',
      description: '透過 Socket.IO 實現 WebRTC 點對點視訊通訊的信令交換'
    },
    room: {
      title: '視訊聊天室',
      current_id: '目前配對 ID',
      copy_id: '複製 ID',
      copy_url: '複製連結',
      copied: '已複製!',
      your_video: '您的視訊',
      remote_video: '對方視訊',
      waiting: '等待對方加入...'
    }
  },
  web_rtc_websocket_page: {
    hero: {
      title: 'WebRTC + WebSocket',
      subtitle: '使用原生 WebSocket 作為信令傳輸',
      description: '透過 Nuxt 4 內建的 WebSocket 功能實現 WebRTC 信令交換'
    },
    room: {
      title: '視訊聊天室',
      current_id: '目前配對 ID',
      copy_id: '複製 ID',
      copy_url: '複製連結',
      copied: '已複製!',
      your_video: '您的視訊',
      remote_video: '對方視訊',
      waiting: '等待對方加入...'
    }
  },
  web_rtc_sse_page: {
    hero: {
      title: 'WebRTC + SSE',
      subtitle: '使用 Server-Sent Events 作為信令傳輸',
      description: '透過 Server-Sent Events 配合 POST 請求實現 WebRTC 信令交換'
    },
    room: {
      title: '視訊聊天室',
      current_id: '目前配對 ID',
      copy_id: '複製 ID',
      copy_url: '複製連結',
      copied: '已複製!',
      your_video: '您的視訊',
      remote_video: '對方視訊',
      waiting: '等待對方加入...'
    }
  },
  firebase_page: {
    hero: {
      title: 'Firebase 整合',
      subtitle: 'Firebase 雲端服務整合測試',
      description:
        '整合 Firebase 雲端服務，包含 FCM 推播通知、Service Worker 等功能測試'
    },
    intro:
      '原本在電子履歷中實作並測試的功能，但由於該專案並沒有實作 PWA 等需要 Service Worker 的功能，因此在此專案嘗試整合 Service Worker 並做測試。',
    intro_original: '原本在 {link} 中實作。',
    resume: '電子履歷',
    feature_test: 'Firebase 功能測試',
    fcm_dashboard: 'FCM 推播通知後台'
  },
  face_swap_page: {
    hero: {
      title: 'AI 人臉替換',
      subtitle: 'AI 人臉識別與替換技術',
      description:
        '使用 AI 技術實現人臉識別與替換功能，提供前端與後端兩種實作版本'
    },
    intro:
      '使用 face-api.js 和 AI 模型實現人臉識別與替換功能，提供純前端與後端 AI 兩種實作方式。',
    section_title: '選擇實作版本',
    serverless_notice: {
      title: 'Serverless 環境限制',
      text: '目前網站部署於 Vercel Serverless 環境，後端 AI 版本需要長時間執行的運算資源，無法在 Serverless 環境中正常運作。如需體驗完整功能，請在本地環境執行此專案。'
    },
    versions: {
      frontend: '純前端版本 - 使用 face-api.js + Canvas 實現',
      backend: '後端 AI 版本 - 使用 Node.js 後端 + AI 模型'
    },
    badges: {
      unavailable: '無法使用',
      developing: '開發中'
    }
  },
  swagger_doc_page: {
    hero: {
      title: 'Swagger API 文檔',
      subtitle: 'API 文檔互動式查詢介面',
      description:
        '使用 Swagger UI 展示 Nuxt Server API 的完整文檔，支援互動式測試和查詢'
    },
    intro:
      '此頁面展示 Nuxt Server API 的 Swagger 文檔，您可以直接在此查看 API 端點、參數和回應格式，並進行互動式測試。'
  },
  offline_page: {
    hero: {
      title: '離線模式測試',
      subtitle: '網路狀態偵測與離線處理',
      description: '測試網站在離線狀態下的表現，包含網路狀態偵測和自動重連功能'
    },
    intro:
      '此頁面用於測試網站的離線功能，系統會自動偵測網路狀態變化，並顯示相應的提示訊息。'
  },
  web_cam_page: {
    hero: {
      title: 'WebCam 測試',
      subtitle: '網頁攝影機視訊串流測試',
      description: '測試網頁攝影機 API，包含視訊串流擷取和 Canvas 繪製功能'
    },
    intro:
      '此頁面用於測試網頁攝影機功能，系統會自動請求攝影機權限，並將視訊串流顯示在 Canvas 上。',
    permission_required: '需要攝影機權限',
    permission_desc: '請允許瀏覽器存取您的攝影機以顯示視訊串流。'
  },
  frontend_api_cache_page: {
    hero: {
      title: '前端 API 快取測試',
      subtitle: 'API 快取策略與效能測試',
      description:
        '測試前端 API 快取功能，包含內存快取和 Service Worker 快取策略'
    },
    intro:
      '此頁面用於測試前端 API 快取功能，您可以測試不同的快取策略並比較效能差異。',
    pwa_note: '漸進式網頁（Progressive Web Apps，PWA）記錄筆記：',
    notion_link: 'notion筆記連結',
    form: {
      get_param: 'GET參數',
      post_param: 'POST參數',
      use_post: '使用HTTP POST',
      use_get: '使用HTTP GET',
      enable_cache: '啟用快取(同時使用情況下優先生效)',
      enable_sw_cache:
        '啟用ServiceWorker快取(只適用production模式底下的HTTP GET方法)',
      test_button: '測試'
    },
    results: {
      time_label: '耗時約：',
      time_unit: 'ms',
      response_label: '回傳值：'
    }
  },
  web_authn_page: {
    hero: {
      title: 'Web Authn 生物辨識測試',
      subtitle: '原生 Web Authentication API 實作',
      description:
        '使用原生 Web Authentication API 進行生物辨識認證，支援指紋、臉部識別等多種認證方式'
    },
    intro:
      '此頁面使用原生 Web Authentication API 實作生物辨識功能，支援註冊和登入流程。',
    note_label: '記錄筆記：',
    notion_link: 'notion筆記連結',
    register: {
      title: '向伺服器註冊生物辨識資料',
      id_label: 'ID',
      account_label: '帳號',
      name_label: '名稱',
      submit_button: '註冊',
      webapi_output: 'Web Authn 回傳：',
      server_output: '伺服端回傳：'
    },
    login: {
      title: '執行身份驗證',
      account_label: '帳號',
      submit_button: '驗證',
      webapi_output: 'Web Authn 回傳：',
      server_output: '伺服端回傳：'
    },
    messages: {
      register_success: '憑證註冊成功',
      register_error: '註冊憑證失敗',
      login_success: '登入憑證成功',
      login_error: '登入憑證失敗'
    }
  },
  fido2_lib_page: {
    hero: {
      title: 'FIDO2 Lib 生物辨識測試',
      subtitle: '使用 fido2-lib 套件實作',
      description:
        '使用 fido2-lib 套件進行生物辨識認證，支援指紋、臉部識別等多種認證方式'
    },
    intro: '此頁面使用 fido2-lib 套件實作生物辨識功能，支援註冊和登入流程。',
    note_label: '記錄筆記：',
    notion_link: 'notion筆記連結',
    register: {
      title: '向伺服器註冊生物辨識資料',
      id_label: 'ID',
      account_label: '帳號',
      name_label: '名稱',
      submit_button: '註冊',
      webapi_output: 'Web Authn 回傳：',
      server_output: '伺服端回傳：'
    },
    login: {
      title: '執行身份驗證',
      saved_account_label: '模擬伺服器已儲存的帳號',
      remember_me_label: '模擬啟用“記住我”的登入(手機強制啟用)',
      submit_button: '驗證',
      webapi_output: 'Web Authn 回傳：',
      server_output: '伺服端回傳：'
    }
  },
  face_api_page: {
    hero: {
      title: 'Face API 人臉辨識測試',
      subtitle: 'face-api.js 人臉辨識功能展示',
      description:
        '使用 face-api.js 進行人臉偵測、特徵點識別、表情分析及人臉比對'
    },
    intro:
      '此頁面展示 face-api.js 的各種人臉辨識功能，包含即時人臉偵測、特徵點識別、表情分析及人臉比對。',
    form: {
      upload_label: '點擊或拖拉識別照片到此區塊',
      upload_button: '選取辨識照片',
      upload_mask: '拖拉識別照片到此區塊',
      submit_button: '辨識',
      similarity_label: '近似值：',
      same_person: '相同人',
      different_person: '不同人'
    },
    sections: {
      video_preview: '即時視訊預覽',
      bounding_boxes: '人臉邊界框偵測',
      landmarks: '人臉特徵點識別',
      expressions: '人臉表情分析'
    },
    data: {
      bounding_boxes: '邊界框資料',
      landmarks: '特徵點資料',
      expressions: '表情分析資料'
    }
  },
  face_swap_frontend: {
    hero: {
      title: '純前端人臉替換',
      subtitle: '使用瀏覽器端 face-api.js 進行即時人臉替換',
      description: '此功能完全在前端運行，不需要後端伺服器支援'
    },
    tip: {
      title: '使用提示：',
      content:
        '為獲得最佳效果，建議來源照片的尺寸與目標畫面相近。如需處理不同尺寸的圖片，請使用「後端 AI 人臉替換」功能。'
    },
    sections: {
      source: '來源臉部',
      target: '目標畫面',
      result: '替換結果'
    },
    upload: {
      button: '選取來源照片',
      label: '點擊或拖拉來源照片到此區塊',
      mask: '拖拉來源照片到此區塊'
    },
    buttons: {
      swap: '執行替換',
      reset: '重置',
      download: '下載結果'
    },
    size_warning: {
      title: '圖片尺寸可能不適合',
      content: '建議使用與攝影機相近的尺寸（約 640x480）以獲得最佳效果。'
    },
    panels: {
      detection: '人臉偵測詳細資訊',
      landmarks: '臉部特徵點 (Landmarks)',
      expressions: '表情辨識結果'
    },
    status: {
      detecting: '正在偵測人臉...',
      swapping: '正在執行人臉替換...',
      success: '人臉替換完成！',
      downloaded: '圖片已下載',
      no_source: '請先上傳來源照片並確認攝影機已啟動',
      no_source_face: '無法在來源照片中偵測到人臉',
      no_target_face: '無法在攝影機畫面中偵測到人臉',
      error: '人臉替換失敗'
    }
  },
  face_swap_backend: {
    hero: {
      title: '後端 AI 人臉替換',
      subtitle: '使用後端 AI 服務進行高品質人臉替換',
      description: '支援不同尺寸的圖片，提供更精確的人臉替換效果'
    },
    sections: {
      source: '來源照片',
      target: '目標照片',
      result: '替換結果'
    },
    upload: {
      source_button: '選取來源照片',
      source_label: '點擊或拖拉來源照片到此區塊',
      target_button: '選取目標照片',
      target_label: '點擊或拖拉目標照片到此區塊'
    },
    buttons: {
      swap: '執行替換',
      reset: '重置',
      download: '下載結果'
    },
    status: {
      processing: '正在處理中，請稍候...',
      success: '人臉替換完成！',
      error: '處理失敗',
      error_fallback: '人臉替換處理失敗',
      no_source: '請先上傳來源照片和目標照片',
      downloaded: '圖片已下載'
    },
    tech_info: {
      title: '技術說明',
      detection: '伺服器端人臉偵測',
      processing: '伺服器端圖片處理'
    }
  },
  cloud_messaging_page: {
    hero: {
      title: 'Firebase Cloud Messaging',
      subtitle: '推播通知後台管理',
      description: '管理推播 tokens 並發送通知訊息到已註冊的裝置'
    },
    intro:
      '需等待 PWA 安裝完成才會觸發通知權限請求流程，同意後才能正常觸發通知功能。',
    form: {
      title_label: '推播標題',
      message_label: '推播訊息',
      image_label: '推播圖片網址',
      reset: '重置',
      submit: '送出',
      title_error: '請檢查推播標題',
      message_error: '請檢查推播訊息'
    },
    table: {
      os: '作業系統',
      token: 'Token',
      action: '操作',
      delete: '刪除',
      refresh: '重新整理',
      no_data: '暫無資料',
      no_data_hint: '請稍後再試'
    },
    status: {
      success:
        '執行完畢，成功向 {success} 份裝置發送推播訊息，{failure} 份裝置發送失敗',
      delete_success: '刪除成功',
      delete_error: '刪除失敗'
    }
  },
  dialog_page: {
    hero: {
      title: '彈窗組件測試',
      subtitle: '自製 Dialog 組件展示',
      description: '測試自製彈窗組件與 Vuetify Dialog 的比較'
    },
    buttons: {
      open: '開啟',
      vuetify_dialog: 'Vuetify Dialog 對照'
    },
    demo_coupon_title: '測試Dialog標題'
  },
  drawer_page: {
    hero: {
      title: '抽屜組件測試',
      subtitle: '自製 Drawer 組件展示',
      description: '測試自製側邊抽屜組件功能'
    },
    buttons: {
      left: '左側',
      right: '右側',
      top: '頂部',
      bottom: '底部'
    }
  },
  slide_in_panel_page: {
    hero: {
      title: '滑入面板組件測試',
      subtitle: '自製 Slide-in Panel 組件展示',
      description: '測試自製滑入側邊面板組件功能'
    },
    describe: {
      text: '為了避免公司專案上的套件衝突，因此手刻一版訊息佇列',
      strikethrough: '我也想既優雅又輕鬆愜意的使用套件，但現實不允許'
    },
    buttons: {
      test: '測試彈跳訊息'
    },
    form: {
      message_label: '新增彈跳訊息',
      left_enter_label: '從左側進入通知訊息'
    }
  },
  image_upload_page: {
    hero: {
      title: '圖片上傳組件測試',
      subtitle: '自製 ImageUpload 組件展示',
      description: '測試圖片上傳組件功能，支援拖拉上傳與預覽'
    },
    selected_image_label: '已選擇圖片：'
  },
  phone_input_page: {
    hero: {
      title: '電話號碼輸入組件示範',
      subtitle: '帶國碼選擇器的電話號碼輸入組件，使用 flag-icons 顯示國旗',
      description: '支援國碼選擇、完整對象返回與彈性樣式自訂的電話號碼輸入組件'
    },
    credit: {
      prefix: '此組件由',
      author: 'Antigravity AI',
      suffix: '協助建置'
    },
    sections: {
      basic: {
        title: '基本用法',
        desc: '預設使用台灣 (+886) 國碼'
      },
      custom_default: {
        title: '自訂預設國碼',
        desc: '設定預設為美國 (+1) 國碼',
        placeholder: 'Enter your phone number'
      },
      return_object: {
        title: '返回完整對象',
        desc: '使用 return-object 屬性獲取完整的電話號碼資訊',
        placeholder: '電話番号を入力してください'
      },
      custom_width: {
        title: '自訂下拉選單寬度',
        desc: '調整國碼選擇器下拉選單的寬度',
        placeholder: '请输入电话号码'
      },
      form_demo: {
        title: '表單整合示範',
        desc: '在表單中使用電話號碼輸入組件',
        name_label: '姓名',
        name_placeholder: '請輸入姓名',
        phone_label: '電話號碼',
        submit_btn: '提交表單',
        submitted_data: '提交的資料：'
      },
      api: {
        title: 'API 說明',
        props_title: 'Props',
        events_title: 'Events',
        return_format_title: '返回對象格式（當 returnObject 為 true）',
        th_prop: '屬性名稱',
        th_type: '類型',
        th_default: '預設值',
        th_desc: '說明',
        th_event: '事件名稱',
        th_params: '參數',
        prop_model_value: 'v-model 綁定值',
        prop_default_country: '預設國碼（ISO 3166-1 alpha-2）',
        prop_placeholder: '輸入框佔位符',
        prop_option_width: '下拉選單寬度',
        prop_return_object: '是否返回完整對象',
        event_update_model: '值變更時觸發',
        event_change: '值變更時觸發',
        event_focus: '輸入框獲得焦點時觸發',
        event_blur: '輸入框失去焦點時觸發',
        default_placeholder: '請輸入電話號碼'
      }
    },
    output_value: '輸出值：',
    output_object: '輸出對象：',
    not_entered: '(尚未輸入)'
  },
  selector_page: {
    hero: {
      title: '下拉選擇器測試',
      subtitle: '自製 Selector 組件展示',
      description: '測試自製下拉選擇器組件功能'
    },
    select_sport_label: '選擇運動類型：',
    current_selected_label: '目前選擇：',
    not_selected: '(尚未選擇)',
    sports: {
      football: '足球',
      basketball: '籃球',
      esports: '電競',
      other: '預設'
    }
  },
  lazyload_test_page: {
    hero: {
      title: '自製 Lazyload 指令測試',
      subtitle: '自製圖片懶加載指令展示',
      description: '測試自製 v-customize-lazyload 指令功能'
    },
    normal_image: '一般圖片 (立即加載)：',
    scroll_down: '⬇️ 請繼續往下滾動 ⬇️',
    spacer_hint_p1:
      '此區域為測試用空白區塊，確保懶加載圖片在滾動前不會被提前載入。',
    spacer_hint_p2: '當您滾動到下方圖片可見區域時，圖片才會開始加載。',
    lazy_image: '懶加載圖片 (滾動到可見區域時加載)：'
  },
  ripple_test_page: {
    hero: {
      title: '自製 Ripple 指令測試',
      subtitle: '自製點擊波紋效果指令展示',
      description: '測試自製 v-customize-ripple 指令功能'
    },
    click_me: '點擊我測試自製的 ripple 效果'
  },
  go_top_page: {
    hero: {
      title: '返回置頂組件測試',
      subtitle: '自製 GoTop 組件展示',
      description: '測試自製返回頂部按鈕組件功能'
    },
    scroll_hint: '請向下滾動以查看返回頂部按鈕'
  },
  switch_button_page: {
    hero: {
      title: 'Switch 組件測試',
      subtitle: '自製開關按鈕組件展示',
      description: '測試自製開關切換按鈕組件功能'
    },
    current_value: '目前狀態',
    label: '僅直播'
  },
  enter_label_page: {
    hero: {
      title: '文字特效測試',
      subtitle: '自製動畫文字組件展示',
      description: '測試自製文字逐字進入動畫特效'
    },
    demo_title: '展示',
    test_title: '測試文字',
    update: '更新'
  },
  waving_image_page: {
    hero: {
      title: '圖片波浪特效測試',
      subtitle: '自製 Waving Image 組件展示',
      description: '測試圖片加上波浪變形動畫效果'
    },
    controls: '參數調整',
    amplitude: '震幅 (Amplitude)',
    period: '週期數 (Period)',
    frequency: '頻率 (Frequency)',
    fps: '每秒幀數 (FPS)',
    direction: '方向 (Direction)',
    direction_horizontal: '水平',
    direction_vertical: '垂直'
  },
  qr_code_page: {
    hero: {
      title: 'QR Code 組件測試',
      subtitle: '自製 QR Code 組件展示',
      description: '測試自製 QR Code 生成器組件功能'
    },
    input_label: '輸入 QR Code 內容'
  },
  skeleton_loader_page: {
    hero: {
      title: 'Skeleton 組件測試',
      subtitle: '自製骨架屏載入器展示',
      description: '測試自製骨架屏載入器組件功能'
    },
    toggle_loading: '開啟載入中狀態',
    loaded_content: '載入完成區塊'
  },
  countdown_page: {
    hero: {}
  },
  virtual_scroller_page: {
    hero: {
      title: 'Virtual Scroller 組件測試',
      subtitle: 'Vuetify 虛擬滾動組件展示',
      description: '測試 Vuetify v-virtual-scroll 組件高效渲染大量數據'
    },
    describe: {
      text: '測試不同大小的 item 是否能正常顯示'
    }
  },
  youtube_test_page: {
    hero: {
      title: 'YouTube 整合測試',
      subtitle: '自製 YouTube 播放器組件展示',
      description: '測試自製 YouTube 嵌入式播放器組件'
    },
    describe: {
      text: '將 YouTube iframe 嵌入封裝成組件，便於統一管理與調整樣式'
    }
  },
  swiper_test_page: {
    hero: {
      title: '自製 Swiper 測試',
      subtitle: '自製輪播圖組件展示',
      description: '測試自製觸控滑動輪播圖組件'
    },
    describe: {},
    demo: {
      current_slide: '當前幻燈片',
      basic: {
        title: '基本滑動',
        description: '使用手指或滑鼠拖動切換幻燈片'
      },
      navigation: {
        title: '導航按鈕',
        description: '使用 hasNavigation 屬性啟用左右導航按鈕'
      },
      events: {
        title: '事件處理',
        description: '監聽 change、sliderMove、sliderMoveEnd 等事件',
        last_event: '最後事件',
        log_title: '事件日誌'
      },
      ratio: {
        title: '滑動比例調整',
        description: '使用 longSwipesRatio 調整切換所需的滑動距離比例',
        hint: '嘗試不同的滑動距離'
      },
      slots: {
        title: '多位置插槽',
        description: '支援 top、left、center、right、bottom 五個位置的插槽',
        top: '頂部插槽',
        left: '左側',
        center: '中心區域',
        right: '右側',
        bottom: '底部插槽'
      }
    },
    slides: {
      slide1: '幻燈片 1',
      slide2: '幻燈片 2',
      slide3: '幻燈片 3',
      content1: '這是第一個幻燈片的內容',
      content2: '這是第二個幻燈片的內容',
      content3: '這是第三個幻燈片的內容'
    },
    colors: {
      red: '紅色',
      green: '綠色',
      blue: '藍色',
      purple: '紫色'
    }
  },
  swiper_js_test_page: {
    hero: {
      title: 'Swiper.js 整合測試',
      subtitle: 'Swiper.js 套件整合展示',
      description: '測試 Swiper.js 套件整合，支援循環播放、自動播放等功能'
    },
    note: '📝 此組件誕生於 Swiper v9 至 v10 期間，當時官方宣布停止維護 React/Vue 框架組件並轉向 Web Components。 直到 Swiper v11（2023 年底）官方才恢復對 Vue 的第一方支援，目前可直接使用官方 Vue 版本。',
    basic_usage: '基本用法：',
    loop_autoplay: '循環自動播放：'
  },
  wang_editor_page: {
    hero: {
      title: 'Wang Editor 整合測試',
      subtitle: 'Wang Editor 富文字編輯器展示',
      description: '測試 Wang Editor 富文字編輯器套件整合'
    },
    describe: {
      text: '因公司專案需求整合 Wang Editor 作為富文字編輯器'
    }
  },
  countdown_test_page: {
    hero: {
      title: '倒數計時器測試',
      subtitle: '自製 Countdown 組件展示',
      description: '測試自製翻頁式倒數計時器組件功能'
    },
    describe: {
      text: '為了避免公司專案上的套件衝突，因此手刻一版翻頁式倒數計時器'
    },
    form: {
      seconds_label: '測試秒數：',
      flip_up: '向上翻',
      flip_down: '向下翻',
      update_btn: '更新'
    },
    wip_notice: '*製作中↓'
  },
  components_test_page: {
    hero: {
      title: '組件綜合測試',
      subtitle: '多組件整合展示',
      description: '測試多個自製組件在同一頁面中的整合與互動'
    }
  },
  tab_test_page: {
    hero: {
      title: '自製 Tab 測試',
      subtitle: '自製 TabsBar/TabsContent 組件展示',
      description: '測試自製標籤切換組件各種配置與效果'
    }
  },
  scroll_fetch_page: {
    hero: {
      title: '下拉更新組件測試',
      subtitle: '自製 ScrollFetch 組件展示',
      description: '測試自製下拉更新與無限滾動組件，整合 GitHub API 實例'
    },
    page_title: '自製下拉重整及無限滾動測試',
    page_github: '本頁GitHub',
    component_github: '本組件GitHub',
    use_project_token: '使用專案設定GitHub Token',
    input_token: '自行輸入GitHub Token',
    use_project_account: '使用專案設定GitHub 帳號',
    input_account: '自行輸入GitHub帳號',
    github_account: 'GitHub帳號',
    github_token: 'GitHub Token',
    reload: '重新載入',
    disable_user_select: '停用user-select',
    disable_pull_refresh: '停用下拉重整',
    repo_name: 'respo名稱:',
    repo_desc: 'repo描述:',
    repo_link: 'repo連結:',
    repo_language: '主要語言:',
    stargazers: 'Star數:',
    no_data: '目前沒有資料',
    warn_invalid_token: '請輸入有效token',
    warn_invalid_account: '請輸入有效GitHub帳號'
  },
  components: {
    description: {},
    tab: 'Tabs組件測試',
    scroll_fetch: '下拉重載/無限滾動測試',
    wang_editor: 'WangEditor（HTML編輯器）測試',
    youtube: 'Youtube測試',
    dialog: '彈窗組件',
    components: '組件綜合測試（Tabs、下拉重載、WangEditor、Youtube）',
    drawer: '抽屜收展組件',
    selector: '下拉選單組件',
    switch: 'Switch 組件測試',
    skeleton_loader: 'Skeleton 組件',
    countdown_test: '倒數計時組件',
    image_upload_test: '選擇圖片組件測試',
    phone_input: '電話號碼輸入組件',
    go_top: '返回置頂組件測試',
    virtual_scroller: 'Virtual Scroller 組件測試',
    slide_in_panel: '訊息佇列測試',
    qr_code_test: 'QR Code 測試',
    swiper_test: '自製 Swiper 測試',
    swiper_js_test: 'SwiperJS 測試',
    banner_demo: 'Banner 輪播組件測試'
  },
  $vuetify: vuetifyZhHant,
  offline: {
    title: '目前沒有網路連線',
    description: '請檢查您的網路連線，或稍後再試。',
    backOnline: '網路已恢復！',
    canRetry: '您現在可以重新載入頁面了。',
    online: '已連線',
    offline: '離線',
    retry: '重新載入',
    goHome: '返回首頁',
    tipTitle: '提示',
    tipMessage: '已訪問過的頁面可以在離線狀態下瀏覽。',
    autoDetect: '系統會自動偵測網路狀態變化'
  },
  indexeddb_demo_page: {
    hero: {
      title: 'IndexedDB ORM 展示',
      subtitle: '本地端資料庫操作示範',
      description:
        '使用輕量級 ORM 工具進行 IndexedDB 資料庫操作，支援 Sequelize 風格和鏈式 API'
    },
    status: {
      label: '資料庫',
      connected: '已連線',
      disconnected: '未連線'
    },
    form: {
      title: '新增使用者',
      name: '姓名',
      email: '電子郵件',
      age: '年齡',
      add: '新增'
    },
    query: {
      title: '查詢使用者',
      min_age: '最小年齡',
      max_age: '最大年齡',
      search: '搜尋',
      load_all: '載入全部'
    },
    list: {
      title: '使用者列表',
      empty: '尚無資料',
      years: '歲'
    },
    bulk: {
      title: '批量操作',
      add_sample: '新增範例資料',
      clear_all: '清空全部'
    },
    log: {
      title: '操作記錄'
    }
  },
  ripples_component_page: {
    hero: {
      title: 'Ripples 水波紋元件',
      subtitle: '基於 WebGL 的互動式水波紋背景',
      description:
        '封裝好的 Vue 元件，支援滑鼠/觸控互動、自動水滴效果、可自訂參數'
    },
    view_directive: '查看指令版本',
    demo: {
      title: '互動展示',
      interactive_hint: '水波紋效果展示',
      touch_hint: '滑鼠移動或點擊產生水波紋',
      controls: '參數調整',
      code_example: '程式碼範例'
    },
    props: {
      title: 'Props 說明',
      description: '說明',
      image_url: '背景圖片 URL（必填）',
      resolution: '水波紋解析度（建議: 256, 512, 1024）',
      drop_radius: '水滴半徑',
      perturbance: '擾動強度（建議: 0.01 ~ 0.1）',
      interactive: '是否啟用滑鼠/觸控互動',
      auto_drops: '是否啟用自動水滴效果',
      auto_drops_interval: '自動水滴間隔（毫秒）'
    }
  },
  banner_demo_page: {
    hero: {
      title: 'Banner 輪播組件示範',
      description: '展示 Banner 輪播組件的各種使用場景和配置選項'
    },
    sections: {
      single: '單張 Banner（無自動播放）',
      two: '兩張 Banner（自動播放）',
      three: '三張 Banner（左右預覽效果）',
      five: '五張 Banner（完整輪播）',
      custom_content: '自定義內容 Banner',
      custom_nav: '自定義導航按鈕',
      different_heights: '不同高度設定',
      height_200: '高度 200px',
      height_400: '高度 400px',
      no_indicators: '無指示器和導航按鈕',
      keyboard_nav: '鍵盤導航測試'
    },
    current_index: '當前 Banner 索引: {index}',
    keyboard_guide: {
      info: '點擊 Banner 使其獲得焦點（會顯示藍色邊框），然後使用以下按鍵操作：',
      prev: '上一張',
      next: '下一張',
      toggle_play: '暫停/繼續',
      first: '第一張',
      last: '最後一張'
    },
    banners: {
      single: {
        title: '單張 Banner',
        desc: '這是唯一的一張 Banner，不會自動播放'
      },
      two_1: {
        title: 'Banner 1',
        desc: '兩張 Banner 會自動播放'
      },
      two_2: {
        title: 'Banner 2',
        desc: '支援手勢滑動切換'
      },
      three_1: {
        title: 'Banner 1',
        desc: '三張以上會顯示左右預覽效果'
      },
      three_2: {
        title: 'Banner 2',
        desc: '滑鼠懸停會暫停自動播放'
      },
      three_3: {
        title: 'Banner 3',
        desc: '支援循環播放'
      },
      five_1: {
        title: '足球賽事',
        desc: '精彩賽事直播'
      },
      five_2: {
        title: '籃球比賽',
        desc: '熱血對決'
      },
      five_3: {
        title: '網球公開賽',
        desc: '頂尖選手對決'
      },
      five_4: {
        title: '電競賽事',
        desc: '全球總決賽'
      },
      five_5: {
        title: '棒球聯賽',
        desc: '季後賽開打'
      },
      custom_1: {
        title: '自定義樣式 1',
        desc: '完全自定義的 Banner 內容'
      },
      custom_2: {
        title: '自定義樣式 2',
        desc: '使用插槽自由設計'
      },
      custom_3: {
        title: '自定義樣式 3',
        desc: '靈活的組件設計'
      }
    }
  },
  ripples_directive_page: {
    hero: {
      title: 'Ripples 水波紋指令',
      subtitle: 'Vue 自訂指令版本的水波紋效果',
      description: '直接透過指令為元素添加水波紋效果，無需包裝元件'
    },
    view_component: '查看元件版本',
    code_example: '程式碼範例',
    table: {
      option: '選項',
      type: '類型',
      default: '預設值'
    },
    animation: {
      description: '基本的水波紋動畫指令，支援滑鼠/觸控互動',
      hint: '滑鼠移動或點擊產生水波紋'
    },
    auto_drops: {
      description: '自動產生隨機水滴效果的指令',
      hint: '自動產生隨機位置的水滴'
    },
    options: {
      title: '指令參數說明',
      description: '說明',
      image_url: '背景圖片 URL',
      resolution: '水波紋解析度',
      interactive: '是否啟用互動',
      interval: '水滴間隔時間（毫秒）',
      drop_radius: '水滴半徑',
      strength: '水滴基礎強度',
      strength_variance: '水滴強度隨機變化範圍'
    }
  },
  a_frame_page: {
    title: 'Virtual Reality Lab',
    description: '使用 A-Frame 的虛擬實境實驗室頁面逐步完善中。',
    under_construction: 'A-Frame 頁面逐步完善中',
    enter_scene: '進入場景'
  },
  a_frame_engine: {
    title: 'A-Frame 虛擬實境',
    end_vr: '結束 VR',
    vr_mode: 'VR 模式',
    header: {
      map_index: '地圖索引'
    },
    menu: {
      title: '360° VR 線上玩',
      close_menu: '關閉選單'
    }
  },
  krpano_demo_page: {
    hero: {
      title: 'Krpano 全景圖展示'
    },
    scenes: {
      scene1: '場景 1 - 極光',
      scene2: '場景 2 - 星空'
    },
    controls: {
      show: '顯示控制',
      hide: '隱藏控制',
      scene: '場景切換',
      hotspots: '熱點管理',
      add_hotspot: '新增熱點',
      debug: 'Debug 模式',
      debug_on: '開啟',
      debug_off: '關閉'
    },
    log: {},
    hotspot_form: {
      name_placeholder: '熱點名稱',
      ath_placeholder: '水平角度 (ATH)',
      atv_placeholder: '垂直角度 (ATV)',
      preset_icon: '預設圖示',
      custom_url: '自訂 URL',
      url_placeholder: '輸入圖片網址',
      confirm: '確認',
      cancel: '取消'
    }
  },
  animation_page: {
    hero: {
      title: '動畫效果展示',
      subtitle: 'CSS、WebGL 與動畫庫整合',
      description:
        '集中展示各種動畫效果組件，包含文字特效、水波紋背景、CSS 動畫等視覺互動技術'
    },
    intro: {
      text: '本區塊匯集各類動畫相關組件與效果展示，涵蓋純 CSS 動畫、WebGL 水波紋特效，以及自製文字動畫組件等，作為動畫技術的整合實驗室。'
    },
    demos: {
      title: '動畫效果選單',
      enter_label: {
        label: '文字逐字進入特效',
        description: '自製文字逐字動態顯示組件，支援自訂進入動畫效果'
      },
      ripples: {
        label: '水波紋背景元件',
        description:
          '基於 WebGL 的互動式水波紋背景，支援滑鼠觸控互動與自動水滴效果'
      },
      triangle_anime: {
        label: 'CSS 三角形動畫',
        description: '使用 CSS 搭配 anime.js 的三角形進場動畫效果展示'
      },
      waving_image: {
        label: '圖片波浪動畫',
        description: '使用 Canvas 實作圖片隨時間呈現波浪效果的動畫'
      }
    }
  },
  univer_doc_page: {
    title: 'Univer Doc 編輯器',
    description: '由 Univer 提供的線上文件編輯功能與 CDN 載入展示。',
    remark: {
      lock_title: '鎖定狀態匯出說明：',
      local_export: 'Local Export (JSON Snapshot)：',
      local_export_desc:
        '可以保留鎖定狀態。自訂區域屬性會記錄於 Snapshot 中，重新載入 JSON 後依然生效。',
      server_export: 'Server Export (DOCX/XLSX)：',
      server_export_desc:
        '無法保留鎖定狀態。標準 Office 格式不支援 Univer 自訂的區域鎖定機制，匯出的實體檔案將不含編輯限制。',
      univer_title: 'Univer 載入與穩定度說明：',
      univer_npm_desc:
        'Univer 的 npm 版在 Nuxt 上疑似因為打包轉譯設定的問題，光是載入就會觸發無盡 rerender，因此改用 CDN 的方式處理。（為了證明同樣的程式碼在 NPM 版上是正常的，請參考使用乾淨 Vue SPA 建立的{link}）',
      univer_npm_demo_link: '測試頁面',
      univer_stability:
        '目前 Doc 版的穩定度不是很高，容易出現 error 狀況。如果編輯器沒有正常載入，請嘗試重新整理頁面來讓 Univer 套件重新載入。',
      univer_cdn_wait:
        '需要注意的是，由於改用 CDN 載入，初次載入的等待時間會比直接使用 npm 版本久上許多，請耐心等候。'
    },
    warning: {
      title: '協同編輯 CDM 版功能限制說明：',
      desc: '目前測試如果用 CDM 版要觸發協同編輯功能，一定會跳缺少套件的 error ，所以如果使用 CDM 版，很可能無法使用協同編輯功能'
    },
    tools: {
      current_role: '當前測試身份：',
      input_room_id: '輸入房間 ID',
      join: '加入',
      create_room: '新建房間',
      collab_edit: '協同編輯'
    },
    empty_room: '目前沒有指定房間，請先「新建協同房間」以測試協同編輯功能。',
    create_room_fail_title: '無法建立房間：',
    create_room_fail_desc: '建立房間失敗，請查看 Console。'
  },
  univer_sheet_page: {
    title: 'Univer Sheet 編輯器',
    description: '由 Univer 提供的線上試算表功能與 CDN 載入展示。',
    remark: {
      univer_title: 'Univer 載入與穩定度說明：',
      univer_npm_desc:
        'Univer 的 npm 版在 Nuxt 上疑似因為打包轉譯設定的問題，光是載入就會觸發無盡 rerender，因此改用 CDN 的方式處理。（為了證明同樣的程式碼在 NPM 版上是正常的，請參考使用乾淨 Vue SPA 建立的{link}）',
      univer_npm_demo_link: '測試頁面',
      univer_stability:
        '目前 Sheet 版本發展相對成熟，不太會出現無法正常載入的狀況。但若依然遇到編輯器沒有正常載入的情形，請嘗試重新整理頁面來讓 Univer 套件重新載入。',
      univer_cdn_wait:
        '需要注意的是，由於改用 CDN 載入，初次載入的等待時間會比直接使用 npm 版本久上許多，請耐心等候。'
    },
    warning: {
      title: '線上環境功能限制說明：',
      collab: '協同編輯 / 演示跟隨：',
      collab_desc:
        '依賴後端 universer 服務進行 WebSocket 訊息廣播，以及 collaboration-server 處理 OT (Operational Transformation) 演算法同步。',
      room: '新建 / 加入房間：',
      room_desc:
        '依賴 collaboration-helper 服務生成與儲存檔案快照 (Snapshot API)。',
      export: '實體檔案匯出 (XLSX)：',
      export_desc:
        '若需在伺服器端轉換並匯出實體 Office 檔案，需依賴高運算資源的 exchange worker 服務。',
      overall_desc:
        '若在線上環境中遇到功能失效或 API 報錯，通常是因為缺乏上述後端 Docker 微服務所導致（例如 /universer-api ），由於目前是 Vercel 做上線部署，因此若要測試需自行 clone 專案到本地端串接 univer docker 服務。'
    },
    tools: {
      current_role: '當前測試身份：',
      input_room_id: '輸入房間 ID',
      join: '加入',
      create_room: '新建房間',
      collab_edit: '協同編輯',
      live_share: '演示跟隨'
    },
    empty_room: '目前沒有指定房間，請先「新建協同房間」以測試協同編輯功能。',
    create_room_fail_title: '無法建立房間：',
    create_room_fail_desc: '建立房間失敗，請查看 Console。'
  },
  univer_federation_doc_page: {
    title: 'Univer Federation Doc 編輯器',
    description:
      '透過模組聯邦（Module Federation）整合 Univer 的文件編輯功能與協同編輯測試。',
    remark: {
      lock_title: '鎖定狀態匯出說明：',
      local_export: 'Local Export (JSON Snapshot)：',
      local_export_desc:
        '可以保留鎖定狀態。自訂區域屬性會記錄於 Snapshot 中，重新載入 JSON 後依然生效。',
      server_export: 'Server Export (DOCX/XLSX)：',
      server_export_desc:
        '無法保留鎖定狀態。標準 Office 格式不支援 Univer 自訂的區域鎖定機制，匯出的實體檔案將不含編輯限制。'
    },
    warning: {
      performance_issue:
        '嘗試透過模組聯邦將 {link} 的版本導出並使用，但是目前發現載入很慢，並且有時候會出現整個網站變得很卡頓的狀況，目前還沒找到原因及解決辦法。',
      parker_vue_lab: 'parker-vue-lab',
      title: '線上環境功能限制說明：',
      collab: '協同編輯 / 演示跟隨：',
      collab_desc:
        '依賴後端 universer 服務進行 WebSocket 訊息廣播，以及 collaboration-server 處理 OT (Operational Transformation) 演算法同步。',
      room: '新建 / 加入房間：',
      room_desc:
        '依賴 collaboration-helper 服務生成與儲存檔案快照 (Snapshot API)。',
      export: '實體檔案匯出 (XLSX)：',
      export_desc:
        '若需在伺服器端轉換並匯出實體 Office 檔案，需依賴高運算資源的 exchange worker 服務。',
      overall_desc:
        '若在線上環境中遇到功能失效或 API 報錯，通常是因為缺乏上述後端 Docker 微服務所導致（例如 /universer-api ），由於目前是 Vercel 做上線部署，因此若要測試需自行 clone 專案到本地端串接 univer docker 服務。'
    },
    tools: {
      current_role: '當前測試身份：',
      online_users: '線上人數：',
      input_room_id: '輸入房間 ID',
      join: '加入',
      create_room: '新建房間',
      collab_edit: '協同編輯'
    },
    empty_room: '目前沒有指定房間，請先「新建協同房間」以測試協同編輯功能。',
    create_room_fail_title: '無法建立房間：',
    create_room_fail_desc: '建立房間失敗，請查看 Console。'
  },
  univer_federation_sheet_page: {
    title: 'Univer Federation Sheet 編輯器',
    description:
      '透過模組聯邦（Module Federation）整合 Univer 的試算表功能與協同編輯測試。',
    warning: {
      performance_issue:
        '嘗試透過模組聯邦將 {link} 的版本導出並使用，但是目前發現載入很慢，並且有時候會出現整個網站變得很卡頓的狀況，目前還沒找到原因及解決辦法。',
      parker_vue_lab: 'parker-vue-lab',
      title: '線上環境功能限制說明：',
      collab: '協同編輯 / 演示跟隨：',
      collab_desc:
        '依賴後端 universer 服務進行 WebSocket 訊息廣播，以及 collaboration-server 處理 OT (Operational Transformation) 演算法同步。',
      room: '新建 / 加入房間：',
      room_desc:
        '依賴 collaboration-helper 服務生成與儲存檔案快照 (Snapshot API)。',
      export: '實體檔案匯出 (XLSX)：',
      export_desc:
        '若需在伺服器端轉換並匯出實體 Office 檔案，需依賴高運算資源的 exchange worker 服務。',
      overall_desc:
        '若在線上環境中遇到功能失效或 API 報錯，通常是因為缺乏上述後端 Docker 微服務所導致（例如 /universer-api ），由於目前是 Vercel 做上線部署，因此若要測試需自行 clone 專案到本地端串接 univer docker 服務。'
    },
    tools: {
      current_role: '當前測試身份：',
      online_users: '線上人數：',
      input_room_id: '輸入房間 ID',
      join: '加入',
      create_room: '新建房間',
      collab_edit: '協同編輯',
      live_share: '演示跟隨'
    },
    empty_room: '目前沒有指定房間，請先「新建協同房間」以測試協同編輯功能。',
    create_room_fail_title: '無法建立房間：',
    create_room_fail_desc: '建立房間失敗，請查看 Console。'
  },
  collabora: {
    file_saved: '文件已儲存！',
    file_saved_as: '已另存新檔為 {filename}！',
    save_as_dialog: {
      title: '另存新檔 (Save As)',
      new_filename: '新檔名 (不含副檔名)',
      error_empty: '請輸入檔名',
      error_ext: '請勿輸入副檔名',
      extension: '副檔名',
      cancel: '取消',
      confirm: '確認'
    }
  },
  office_tool: {
    auth_form: {
      title: '使用者登入資訊',
      user_id: 'User ID',
      user_name: 'User Name',
      permissions_title: '權限設定 (Permissions)',
      disable_write: '停用編輯',
      disable_rename: '停用重新命名',
      disable_save_as: '停用另存新檔/匯出',
      disable_export: '停用下載',
      disable_copy: '停用複製',
      disable_print: '停用列印',
      submit_btn: '產生 Token 並開啟編輯器',
      generate_token_failed: '產生 Token 失敗，請重試'
    },
    guide: {
      title: 'Docker 啟動與常見問題說明',
      copy_success: '已複製指令',
      copy_failed: '複製失敗',
      unauthorized_host_desc:
        '若在編輯器中看見「Unauthorized Host」錯誤，表示 Collabora 尚未授權專案的網址存取。請根據您的 Nuxt 執行環境選擇對應的指令啟動 (Port 為 9980)：',
      http_env: 'HTTP 環境 (最單純推薦)',
      https_env: 'HTTPS 環境 (需避開自簽憑證檢查)',
      note_1:
        '注意：因為 Collabora 是跑在 Docker 容器內，無法直接透過 localhost 存取本機的 Nuxt API。',
      note_2:
        '因此，wopiHost 必須填寫您的區域網路 IP（如 192.168.x.x）或是 host.docker.internal。',
      note_3:
        '同時也必須在啟動指令的 aliasgroup1 中包含對應的 IP 網域以通過授權。',
      troubleshoot_mixed_content_title:
        '【常見問題】Mixed Content 混合內容封鎖 (無法建立連線)',
      troubleshoot_mixed_content_desc1:
        '若您的 Nuxt 跑在 https://localhost:3000，但 Collabora 跑 HTTP，瀏覽器會直接封鎖 Iframe。',
      troubleshoot_mixed_content_desc2:
        '解決方案：改用上方的 HTTPS 環境 Docker 指令，並在 .env 設定 VITE_COLLABORA_HOST 為 https://localhost:9980。',
      troubleshoot_mixed_content_desc3:
        '【注意】若改用 HTTPS，由於 Collabora 產生的為自簽憑證，必須手動開新分頁前往 https://localhost:9980 點擊「進階 -> 繼續前往」信任憑證。',
      troubleshoot_websocket_title:
        '【常見問題】WebSocket 斷線 (Data frame received after close)',
      troubleshoot_websocket_desc1:
        '若編輯器畫面卡死且 Console 出現此錯誤，通常是因為 Collabora 嘗試連回您的 Nuxt HTTPS API 讀取檔案，但因為您的憑證是自簽的而被 Collabora 阻擋斷線。',
      troubleshoot_websocket_desc2:
        '解決方案：HTTPS 指令中必須加上 --o:ssl.ssl_verification=false 來關閉 Collabora 的 SSL 驗證。'
    }
  },
  tiptap_doc_page: {
    title: 'Tiptap Doc 編輯器',
    description: '使用 Tiptap 的富文本文件編輯功能與 docx / mammoth 整合測試。',
    limitations_title: 'Tiptap + docx + mammoth POC 限制標註',
    limitations_summary:
      '下列項目是「做不到」或「即使畫面做得到，也無法可靠存回 Word」的功能。',
    word_impact: 'Word 存檔影響：',
    limits: {
      open_word: {
        statusText: '可做但會失真',
        title: '1. 線上開啟 Word',
        reason:
          'mammoth 可以把 .docx 轉成 HTML 給 Tiptap 編輯，但它不是 Word 排版引擎，頁首頁尾、註解、追蹤修訂、複雜樣式、文字方塊等可能遺失。',
        wordImpact:
          '可另存成新的 .docx，但不是原檔完整 round-trip，匯入時丟失的 Word 專屬資訊無法再存回。'
      },
      editable_region: {
        statusText: '目前做不到',
        title: '4. 是否支援可編輯區域',
        reason:
          'Tiptap 可做到整份文件唯讀/可編輯；局部可編輯區域需要客製 NodeView、extension 或權限模型，不是 Tiptap + mammoth + docx 的內建能力。',
        wordImpact:
          '即使前端做出局部鎖定，也無法用穩定轉成 Word 的內容控制項或保護區設定。'
      },
      edit_history: {
        statusText: '可做但無法自然存回',
        title: '5. 每個使用者都要有編輯歷程',
        reason:
          '目前 POC 的歷程是前端記憶體清單，只能顯示誰做了什麼動作。正式多人歷程需要後端儲存 transaction、diff 或版本紀錄。',
        wordImpact:
          'docx 可以另行寫入註解或自訂 metadata，但不能等同 Word 原生追蹤修訂；無法把歷程存入 .docx。'
      },
      auto_chapter_numbering: {
        statusText: '部分可做',
        title: '6. 新增章節時，多層次清單序號自動 +1',
        reason:
          '目前可用畫面上的章節掃描與 CSS counter 示範自動新增章節；但正式章節/清單續編需要更嚴謹的 document model，不能只靠 HTML 文字掃描。',
        wordImpact:
          '可用 docx numbering 產生多層清單，但若要求與既有 Word 文件的清單定義完全續接，mammoth 匯入後不一定保留原始 numbering id。'
      },
      full_toolbar: {
        statusText: '不等於 Word 功能列',
        title: '8. 功能列全部顯示',
        reason:
          'Tiptap 只提供可被 extension 支援的編輯命令。要做接近 Word 的完整 ribbon，需要大量 extension、客製 UI 與格式轉換規則。',
        wordImpact:
          '即使前端顯示很多格式按鈕，也只有已寫入 HTML -> docx 轉換器的格式能可靠存進 .docx。'
      },
      excel_formula: {
        statusText: '目前做不到',
        title: '9. Excel 內嵌與公式',
        reason:
          'Word 內嵌 Excel 屬於 OLE 物件，瀏覽器端 Tiptap/docx 不適合建立或編輯這類二進位嵌入物件。公式可另接 math extension，但那是數學公式，不是 Excel 試算表公式。',
        wordImpact:
          '可考慮把表格或公式以圖片、HTML 表格、文字結果或 OMML 數學公式輸出；無法把可編輯 Excel 或 Excel 公式存入 .docx。'
      }
    }
  }
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default defineI18nLocale(async (locale) => {
  return {
    ...zhTw,
    ...univerCustomZhTw
  };
});

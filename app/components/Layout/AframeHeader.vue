<script setup>
const props = defineProps({
  menuTrigger: { type: Boolean, default: false },
  goBack: { type: Object, default: () => ({ link: '', label: '', icon: '' }) },
  rwdHeight: {
    type: [String, Number],
    default: null
  }
});
const emit = defineEmits(['trigger']);

const aFrameStore = useAFrameStore();
const systemStore = useSystemStore();

const el = useTemplateRef('el');
const vrLayoutHeaderWidth = ref('auto');
const rwdHeaderTrigger = ref(false);
const title = computed(() => aFrameStore.aFramePageSetting.title || '');
const cssVariable = computed(() => {
  const windowInnerHeight = systemStore.windowInnerHeight;
  const _cssVariable = {
    '--vr_layout_header_width': vrLayoutHeaderWidth.value
  };

  if (windowInnerHeight <= Number(props.rwdHeight)) {
    if (rwdHeaderTrigger.value === true) {
      _cssVariable['--header_rwd_top'] = '0';

      _cssVariable['--header_rwd_open_z_index'] = '-1';
      _cssVariable['--header_rwd_open_opacity'] = '0';
      _cssVariable['--header_rwd_close_z_index'] = '50';
      _cssVariable['--header_rwd_close_opacity'] = '1';
    } else {
      _cssVariable['--header_rwd_top'] = '-50vh';

      _cssVariable['--header_rwd_open_z_index'] = '50';
      _cssVariable['--header_rwd_open_opacity'] = '1';
      _cssVariable['--header_rwd_close_z_index'] = '-1';
      _cssVariable['--header_rwd_close_opacity'] = '0';
    }
  } else {
    _cssVariable['--header_rwd_trigger_display'] = 'none';
  }

  return _cssVariable;
});

function handleMenuTrigger() {
  emit('trigger', !props.menuTrigger);
}

function handleHeaderRwdTrigger(payload = false) {
  const windowInnerHeight = systemStore.windowInnerHeight;
  if (windowInnerHeight <= Number(props.rwdHeight)) {
    console.log({ payload });
    rwdHeaderTrigger.value = payload;
  }
}

watch(
  () => systemStore.windowInnerWidth,
  () => {
    if (typeof document?.querySelector === 'function') {
      const mapPage = document.querySelector('.matsu_map_page-map');
      if (
        typeof mapPage === 'object' &&
        mapPage !== null &&
        systemStore.windowInnerWidth <= mapPage.offsetWidth
      ) {
        vrLayoutHeaderWidth.value = mapPage.offsetWidth + 'px';
      } else {
        vrLayoutHeaderWidth.value = 'auto';
      }
    }
  }
);
watch(
  () => systemStore.windowInnerHeight,
  (newValue) => {
    rwdHeaderTrigger.value = newValue > Number(props.rwdHeight);
  }
);
defineExpose({ el });
</script>

<template>
  <div ref="el" class="aFrame_layout_header" :style="cssVariable">
    <NuxtLink :to="goBack?.link || aFrameStore.aframePathPrefix">
      <el-button class="aFrame_layout_header-back_btn" text round>
        <NuxtImg
          class="aFrame_layout_header-back_btn-icon"
          fit="contain"
          quality="100"
          :alt="goBack?.label || $t('a_frame_engine.end_vr')"
          :src="goBack?.icon || '/360vr/back-icon.svg'"
        />
        <span class="aFrame_layout_header-back_btn-label">
          <!-- {{ goBack?.label || "結束VR(End)" }} -->
          {{ goBack?.label || $t('a_frame_engine.end_vr') }}
        </span>
      </el-button>
    </NuxtLink>

    <h1 class="aFrame_layout_header-title">
      {{ title !== '' ? $t(title) : '' }}
    </h1>

    <el-button
      text
      circle
      name="link"
      class="aFrame_layout_header-menu_trigger"
      @click.stop="handleMenuTrigger"
    >
      <span class="aFrame_layout_header-menu_trigger-label">
        <!-- {{ $t("vr_header_2") }} -->
        <!-- 地圖索引(Map Index) -->
        {{ $t('a_frame_engine.header.map_index') }}
      </span>
      <!-- <NuxtImg
        class="aFrame_layout_header-menu_trigger-icon"
        src="/360vr/menu-icon.svg"
        alt="地圖索引(Map Index)"
        fit="contain"
        quality="100"
      /> -->
      <NuxtImg
        class="aFrame_layout_header-menu_trigger-icon"
        src="/360vr/menu-icon.svg"
        :alt="$t('a_frame_engine.header.map_index')"
        fit="contain"
        quality="100"
      />
    </el-button>

    <el-button
      class="aFrame_layout_header-rwd_close"
      icon="el-icon-close"
      @click="handleHeaderRwdTrigger(false)"
    />

    <Teleport to="body">
      <el-button
        class="aFrame_layout_header-rwd_open"
        icon="el-icon-arrow-down"
        :style="cssVariable"
        @click="handleHeaderRwdTrigger(true)"
      />
    </Teleport>
  </div>
</template>

<style lang="scss" scoped>
.aFrame_layout_header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #fff;
  // padding: 10px 80px;
  padding: 1rem;
  // width: var(--vr_layout_header_width);
  @include vrTablet {
    // padding: 17px 20px;
    padding: 1.7rem;
  }
  a {
    text-decoration: none;
  }
  &-back_btn {
    padding: 10px;
    padding-left: 0;
    padding-right: 15px;
    min-height: 50px;
    &-icon {
      width: 48px;
      height: 48px;
      filter: invert(0%) sepia(0%) saturate(30%) hue-rotate(312deg)
        brightness(40%) contrast(102%);
    }
    &-label {
      color: #333;
      font-size: 2rem;
      font-style: normal;
      font-weight: 700;
      line-height: 150%; /* 30px */
      @include vrTablet {
        display: none;
      }
    }
  }
  &-title {
    color: #333;
    text-align: center;
    font-size: 2.4rem;
    font-style: normal;
    font-weight: 700;
    line-height: 150%; /* 36px */
  }
  &-menu_trigger {
    @extend .aFrame_layout_header-back_btn;
    width: auto;
    // width: 48px;
    // height: 48px;
    &-label {
      @extend .aFrame_layout_header-back_btn-label;
    }
    &-icon {
      width: 48px;
      height: 48px;
      padding: 0;
    }
  }

  &-rwd_open {
    height: auto;
    border: 0;
    margin: 0 !important;
    background-color: #ffffffe6;
    transition: all 0.14s;
    &.el-button {
      --el-button-bg-color: #ffffffe6 !important;
      --el-border: 0 !important;
    }
    padding: 10px;
    display: var(--header_rwd_trigger_display);
    position: fixed;
    top: -5px;
    right: 10px;
    // z-index: 50;
    z-index: var(--header_rwd_open_z_index);
    opacity: var(--header_rwd_open_opacity);
    color: #333;
  }
  &-rwd_close {
    @extend .aFrame_layout_header-rwd_open;
    position: absolute;
    top: 0px;
    right: 10px;
    // z-index: 50;
    z-index: var(--header_rwd_close_z_index);
    opacity: var(--header_rwd_close_opacity);
    border-bottom-left-radius: 20%;
    border-bottom-right-radius: 20%;
  }
}
</style>

<style lang="scss">
.a-fullscreen {
  .aFrame_layout_header {
    width: 100vw;
    z-index: 1;
    position: fixed;
    top: var(--header_rwd_top);
    background-color: #fff;
  }
}
</style>

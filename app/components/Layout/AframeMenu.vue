<script setup>
import { useSystemStore } from '@/store/system';
import { useAFrameStore } from '@app/store/aFrameStore';

const props = defineProps({
  open: { type: Boolean, default: false }
});
const emit = defineEmits(['trigger']);

const router = useRouter();
const { locale } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const languageList = [
  {
    label: '中文',
    value: 'zh'
  },
  {
    label: 'English',
    value: 'en'
  }
  //, {
  //   label: '日本語',
  //   value: 'ja'
  // },
  // {
  //   label: '한국어',
  //   value: 'ko'
  // }
];

const systemStore = useSystemStore();
const aFrameStore = useAFrameStore();
const route = useRoute();

const linkList = computed(() =>
  aFrameStore.vrSetting.map((link) => ({
    ...link,
    list: (link.list || []).map((_link) => {
      const linkPath = aFrameStore.aframePathPrefix + _link.route_name;
      let showSubLink = Number(_link.sub_list?.length) > 0;
      if (Array.isArray(_link.sub_list) === false) {
        return {
          ..._link,
          link: linkPath,
          active: route.href === linkPath,
          showSubLink
        };
      } else {
        let displayCount = 0;
        const subList = _link.sub_list.map((sub_link) => {
          const subLinkPath =
            aFrameStore.aframePathPrefix + sub_link.route_name;
          if (sub_link.listDisplay === false) displayCount++;
          return {
            ...sub_link,
            link: subLinkPath,
            active: route.href === subLinkPath
          };
        });
        if (displayCount > 0 && displayCount === _link.sub_list.length) {
          showSubLink = false;
        }
        return {
          ..._link,
          link: linkPath,
          active: route.href === linkPath,
          showSubLink,
          sub_list: subList
        };
      }
    })
  }))
);
const cssVariable = computed(() => {
  const _cssVariable = {};

  if (props.open === true) {
    _cssVariable['--vr_layout_menu_right'] = '0px';
    _cssVariable['--vr_layout_menu_left'] = '0px';
  } else {
    if (systemStore.isMobile === true) {
      _cssVariable['--vr_layout_menu_right'] = '-200vw';
    } else {
      _cssVariable['--vr_layout_menu_right'] = '-110vw';
    }
    _cssVariable['--vr_layout_menu_left'] = 'unset';
  }

  return _cssVariable;
});

function handleCloseMenu() {
  emit('trigger', false);
}

function handleLanguageSwitch(e) {
  const newLang = e?.target?.value || e;
  console.log({ newLang });
  const path = switchLocalePath(newLang);
  router.replace(path);
}

watch(
  () => route.href,
  async () => {
    await nextTick();
    handleCloseMenu();
  },
  { deep: true }
);

onMounted(async () => {
  if (
    Array.isArray(aFrameStore.vrSetting) === false ||
    aFrameStore.vrSetting?.length <= 0
  ) {
    const [{ default: _vrSetting }, { default: _vrData }] = await Promise.all([
      import('@app/assets/vr-data/vrSetting'),
      import('@app/assets/vr-data/vrData')
    ]);
    aFrameStore.setVrSetting(_vrSetting);
    aFrameStore.setVrData(_vrData);
  }
});
onMounted(() => {
  window.addEventListener('click', handleCloseMenu);
});
onBeforeUnmount(() => {
  window.removeEventListener('click', handleCloseMenu);
});
</script>

<template>
  <div class="aFrame_layout_menu" :style="cssVariable" @click.stop="">
    <div class="aFrame_layout_menu-title">
      <!-- <p>{{ $t("vr_menu_1") }}</p> -->
      <div class="aFrame_layout_menu-title-text">
        <!-- <p>360°VR 線上玩</p>
        <p>(360 Virtual Tours)</p> -->
        <p>{{ $t('vr_menu_1') }}</p>
      </div>
      <div class="aFrame_layout_menu-title-input">
        <div class="aFrame_layout_menu-title-input-i18n_block">
          <select
            v-model="locale"
            class="aFrame_layout_menu-title-input-i18n_block-i18n form-select"
            @change="handleLanguageSwitch"
          >
            <option
              v-for="item in languageList"
              :key="item.value"
              :textContent="item.label"
              :label="item.label"
              :value="item.value"
            />
          </select>
        </div>
        <el-button
          class="aFrame_layout_menu-title-input-close_menu"
          text
          circle
          aria-label="close-menu"
          @click="handleCloseMenu"
        >
          <NuxtImg
            class="aFrame_layout_menu-title-input-close_menu-icon"
            src="/360vr/close-icon.svg"
            fit="contain"
            quality="100"
            alt=""
          />
        </el-button>
      </div>
    </div>
    <div class="aFrame_layout_menu-content">
      <el-collapse>
        <template v-for="(link, index) in linkList" :key="index">
          <p class="aFrame_layout_menu-content-collapse_title">
            <!-- {{ link.zh_title }}({{ link.en_title }}) -->
            {{ $t(link.title) }}
          </p>
          <template
            v-for="(_link, _index) in link.list"
            :key="`list_${index}-${_index}`"
          >
            <NuxtLink
              v-if="
                _link.showSubLink === false &&
                (_link.sky || _link.sky_video) &&
                _link.route_name
              "
              class="aFrame_layout_menu-content-collapse_link"
              :to="_link.link"
              :style="
                _link.active === true ? '--collapse_link_color: #3FC1CC' : ''
              "
            >
              <!-- {{ _link.title }} -->
              {{ $t(_link.title) }}
            </NuxtLink>
            <p
              v-if="
                _link.showSubLink === false &&
                ((!_link.sky && !_link.sky_video) || !_link.route_name)
              "
              class="aFrame_layout_menu-content-collapse_link"
              style="cursor: not-allowed"
            >
              <!-- {{ _link.title }} -->
              {{ $t(_link.title) }}
            </p>
            <template v-if="_link.showSubLink === true">
              <!-- <el-collapse-item :title="_link.title" :name="_link.title"> -->
              <el-collapse-item
                :title="$t(_link.title)"
                :name="$t(_link.title)"
              >
                <NuxtLink
                  v-if="(_link.sky || _link.sky_video) && _link.route_name"
                  class="aFrame_layout_menu-content-collapse_link_sub"
                  :to="_link.link"
                  :style="
                    _link.active === true
                      ? '--collapse_link_color: #3FC1CC'
                      : ''
                  "
                >
                  <!-- {{ _link.title }} -->
                  {{ $t(_link.title) }}
                </NuxtLink>
                <p
                  v-else-if="
                    (!_link.sky && !_link.sky_video) || !_link.route_name
                  "
                  class="aFrame_layout_menu-content-collapse_link_sub"
                  style="cursor: not-allowed"
                >
                  <!-- {{ _link.title }} -->
                  {{ $t(_link.title) }}
                </p>
                <template
                  v-for="(subList, __index) in _link.sub_list"
                  :key="`subList_${index}-${_index}-${__index}`"
                >
                  <NuxtLink
                    v-if="
                      (subList.sky || subList.sky_video) && subList.route_name
                    "
                    class="aFrame_layout_menu-content-collapse_link_sub"
                    :to="subList.link"
                    :style="
                      subList.active === true
                        ? '--collapse_link_color: #3FC1CC'
                        : ''
                    "
                  >
                    <!-- {{ subList.title }} -->
                    {{ $t(subList.title) }}
                  </NuxtLink>
                  <p
                    v-else-if="
                      (!subList.sky && !subList.sky_video) ||
                      !subList.route_name
                    "
                    class="aFrame_layout_menu-content-collapse_link_sub"
                    style="cursor: not-allowed"
                  >
                    <!-- {{ subList.title }} -->
                    {{ $t(subList.title) }}
                  </p>
                </template>
              </el-collapse-item>
            </template>
          </template>
        </template>
      </el-collapse>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.aFrame_layout_menu {
  width: 400px;
  box-shadow: 0px 3px 0 5px #0000001c;
  background-color: #fff;
  position: fixed;
  top: 0;
  bottom: 0;
  z-index: 3;
  right: var(--vr_layout_menu_right);
  @include mobile {
    width: unset;
    left: var(--vr_layout_menu_left);
  }
  a {
    text-decoration: none;
  }
  &-title {
    position: relative;
    // height: 170px;
    min-height: 170px;
    margin-bottom: 24px;
    background-image: url('/360vr/menu/title-bg.svg');
    background-repeat: no-repeat;
    // background-size: auto 100%;
    background-size: contain;
    display: flex;
    flex-wrap: wrap;
    align-content: flex-end;
    justify-content: center;
    color: #33b7c2;
    font-family: Kiwi Maru;
    font-size: 3.2rem;
    font-style: normal;
    font-weight: 500;
    &-text {
      margin-top: 120px;
    }
    &-input {
      position: absolute;
      top: 20px;
      width: 100%;
      display: flex;
      align-items: center;
      padding-left: 20px;
      padding-right: 20px;
      &-i18n_block {
        flex: 1;
        user-select: none;
        &-i18n {
          border: #33b7c2;
          color: gray;
          font-size: 16px;
          width: 108px;
          padding-bottom: 5px;
          padding-left: 10px;
          padding-top: 5px;
        }
      }
      &-close_menu {
        width: 36px;
        height: 36px;
        &-icon {
          width: 36px;
          height: 36px;
        }
      }
    }
    &-close_menu {
      position: absolute;
      right: 20px;
      top: 20px;
      width: 36px;
      height: 36px;
      &-icon {
        width: 36px;
        height: 36px;
      }
    }
  }
  &-content {
    --collapse_link_color: #333;
    margin-left: 40px;
    padding-right: 80px;
    // height: calc(100vh - 170px - 40px);
    height: calc(100vh - 235px - 40px);
    overflow: auto;
    :deep(.el-collapse) {
      border: 0;
      --el-collapse-header-font-size: 2rem;
    }
    :deep(.el-collapse-item__header) {
      margin-bottom: 24px;
      padding: 8px;
      padding-left: 32px;
      border: 0;
      text-align: left;
      line-height: normal;
    }
    :deep(.el-collapse-item__wrap) {
      border: 0;
    }
    @include vrTablet {
      // height: 50%;
      height: calc(100vh - 235px);
    }
    &-collapse_title {
      color: #333;
      font-size: 2.4rem;
      font-style: normal;
      font-weight: 500;
      line-height: normal;
      border-radius: 10px;
      background: #f3f9fc;
      margin-bottom: 24px;
      padding: 8px;
    }
    &-collapse_link {
      display: block;
      color: var(--collapse_link_color);
      font-size: var(--el-collapse-header-font-size);
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      margin-bottom: 24px;
      padding: 8px;
      padding-left: 32px;
    }
    &-collapse_link_sub {
      @extend .aFrame_layout_menu-content-collapse_link;
      margin-left: calc(var(--el-collapse-header-font-size) * 2);
    }
    &-not_collapse_item {
      display: flex;
      align-items: center;
      background-color: var(--el-collapse-header-bg-color);
      color: var(--el-collapse-header-text-color);
      font-size: var(--el-collapse-header-font-size);
      font-weight: 400;
      transition: border-bottom-color var(--el-transition-duration);
      outline: none;
      margin-bottom: 24px;
      padding: 8px;
    }
  }
}
</style>

<style lang="scss">
.a-fullscreen {
  .aFrame_layout_menu {
    z-index: 10000;
  }
}
</style>

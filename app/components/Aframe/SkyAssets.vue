<script setup>
import { useAFrameStore } from '@app/store/aFrameStore';

const aFrameStore = useAFrameStore();

onMounted(async () => {
  if (
    Array.isArray(aFrameStore.aFrameSetting) === false ||
    aFrameStore.aFrameSetting?.length <= 0
  ) {
    const [{ default: _aFrameSetting }, { default: _aFrameData }] =
      await Promise.all([
        import('@app/assets/vr-data/vrSetting'),
        import('@app/assets/vr-data/vrData')
      ]);
    aFrameStore.setAFrameSetting(_aFrameSetting);
    aFrameStore.setAFrameData(_aFrameData);
  }
});
</script>
<template>
  <div class="a_frame_sky_assets">
    <template v-for="(_aFrameSetting, index) in aFrameStore.aFrameSetting">
      <img
        v-if="
          typeof _aFrameSetting.sky === 'string' && _aFrameSetting.sky !== ''
        "
        :id="`sky-${_aFrameSetting.name}`"
        :key="index"
        :src="_aFrameSetting.sky"
        :alt="`sky-${_aFrameSetting.name}`"
      />
      <video
        v-if="
          typeof _aFrameSetting.sky_video === 'string' &&
          _aFrameSetting.sky_video !== ''
        "
        :id="`sky_video-${_aFrameSetting.name}`"
        :key="index"
        :src="_aFrameSetting.sky_video"
        :alt="`sky_video-${_aFrameSetting.name}`"
      />
      <template v-for="(item, itemIndex) in _aFrameSetting?.list || []">
        <img
          v-if="typeof item.sky === 'string' && item.sky !== ''"
          :id="`sky-${item.name}`"
          :key="`${index}-${itemIndex}`"
          :src="item.sky"
          :alt="`sky-${item.name}`"
        />
        <video
          v-if="typeof item.sky_video === 'string' && item.sky_video !== ''"
          :id="`sky_video-${item.name}`"
          :key="`${index}-${itemIndex}`"
          :src="item.sky_video"
          :alt="`sky_video-${item.name}`"
        />
        <template v-for="(subItem, subItemIndex) in item?.sub_list || []">
          <img
            v-if="typeof subItem.sky === 'string' && subItem.sky !== ''"
            :id="`sky-${subItem.name}`"
            :key="`${index}-${itemIndex}-${subItemIndex}`"
            :src="subItem.sky"
            :alt="`sky-${subItem.name}`"
          />
          <video
            v-if="
              typeof subItem.sky_video === 'string' && subItem.sky_video !== ''
            "
            :id="`sky_video-${subItem.name}`"
            :key="`${index}-${itemIndex}-${subItemIndex}`"
            :src="subItem.sky_video"
            :alt="`sky_video-${subItem.name}`"
          />
        </template>
      </template>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.a_frame_sky_assets {
  display: none;
}
</style>

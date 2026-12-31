<script>
import { useAframe } from '@app/aframe/composables/useAframe';
import { useAframeSlideTrigger } from '@app/aframe/composables/useAframeSlideTrigger';
</script>
<script setup>
import { AFRAME_ASSET_ELEMENT_ID } from '@app/aframe/constants';

const aframe = useAframe();
useAframeSlideTrigger(aframe);

const props = defineProps({
  htmlTemplateSeletor: { type: String, default: '' },
  iconPosition: { type: String, default: '-1.65 0 0' },
  iconRotation: { type: String, default: '0 0 0' },
  iconScale: { type: String, default: null },
  // iconOpacity: { type: String, default: "0.730" },
  iconOpacity: { type: String, default: null },
  titlePosition: { type: String, default: '0 0 0' },
  titleRotation: { type: String, default: '0 0 0' },
  triggerLabelScale: { type: String, default: null },
  slideImgList: { type: Array, default: () => [] },
  height: { type: String, default: '80px' }
});
const cssVariable = computed(() => {
  const _cssVariable = {};

  if (typeof props.height === 'string' && props.height !== '') {
    _cssVariable['--aframe_slide_trigger_height'] = props.height;
  }

  return _cssVariable;
});
</script>

<template>
  <!-- aframe-slide-trigger若綁定在 a-entity，會因為 a-plane不會將 a-entity 撐開，導致無法觸擊 a-entity ，若要優化事件邦定需直接綁訂於a-plane上-->
  <a-entity v-bind="$attrs" class="aframe_slide_trigger" :style="cssVariable">
    <slot
      template-class="aframe_slide_trigger-template"
      title-class="aframe_slide_trigger-template-title"
      title-tw-class="aframe_slide_trigger-template-title-tw"
      title-en-class="aframe_slide_trigger-template-title-en"
    />
    <a-plane
      v-if="src"
      :src="src"
      :aframe-slide-trigger="`slideImgList:${JSON.stringify(slideImgList)}`"
      data-raycastable=""
    />
    <template v-else>
      <a-plane
        src="#slide-icon"
        :position="iconPosition"
        :rotation="iconRotation"
        :scale="iconScale"
        :opacity="iconOpacity"
        :aframe-slide-trigger="`slideImgList:${JSON.stringify(slideImgList)}`"
        data-raycastable=""
      />
      <a-plane
        v-if="htmlTemplateSeletor"
        :position="titlePosition"
        :rotation="titleRotation"
        :scale="triggerLabelScale"
        :material="`shader:html;target:${htmlTemplateSeletor};transparent:true;ratio:height;fps:1;`"
        :aframe-slide-trigger="`slideImgList:${JSON.stringify(slideImgList)}`"
        data-raycastable=""
      />
    </template>

    <ClientOnly>
      <Teleport :to="`#${AFRAME_ASSET_ELEMENT_ID}`">
        <img id="slide-icon" src="/a-frame/img/icons/image.svg" />
      </Teleport>
    </ClientOnly>
  </a-entity>
</template>

<style lang="scss">
.aframe_slide_trigger {
  --aframe_slide_trigger_height: 80px;
  width: auto;
  // max-width: unset;
  white-space: nowrap;
  &-template {
    position: fixed;
    left: 0;
    top: 0;
    z-index: -2;
    overflow: hidden;
    &-title {
      // height: 80px;
      height: var(--aframe_slide_trigger_height);
      padding: 4px 8px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.6);
      backdrop-filter: blur(2px);
      color: #fff;
      font-size: 4rem;
      font-weight: 700;
      font-style: normal;
      padding-left: 70px;
      p {
        padding: 0;
        margin: 0;
      }
      &-tw {
        font-size: 32px;
        // font-weight: 700;
      }
      &-en {
        font-size: 28px;
        font-weight: 400;
      }
    }
  }
}
</style>

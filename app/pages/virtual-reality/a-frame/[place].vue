<script setup>
import { useAFrameStore } from '@app/store/aFrameStore';

const aFrameStore = useAFrameStore();
const route = useRoute();

// const paramsPlace = computed(() => route.params.place);
const linkList = computed(() =>
  (aFrameStore.aFrameData?.[route.params.place]?.link || []).map((link) => ({
    ...link,
    link: aFrameStore.aframePathPrefix + link.route_name
  }))
);
// const dialogList = computed(
//   () => aFrameStore.aFrameData?.[route.params.place]?.dialog || []
// );
// const slideList = computed(
//   () => aFrameStore.aFrameData?.[route.params.place]?.slide || []
// );
const videoList = computed(
  () => aFrameStore.aFrameData?.[route.params.place]?.video || []
);
// const dialogVideoList = computed(
//   () => aFrameStore.aFrameData?.[route.params.place]?.dialogVideo || []
// );
useHeadMataData({
  title: aFrameStore.aFramePageSetting.title
});
</script>

<template>
  <a-entity class="vr_engine_page">
    <template v-if="aFrameStore.aframeLoad === true">
      <AframeLink
        v-for="(linkItem, linkIndex) in linkList"
        :key="`${linkItem.id}-${linkIndex}`"
        height="110px"
        :src="linkItem.src"
        :position="linkItem.position"
        :rotation="linkItem.rotation"
        :scale="linkItem.scale"
        :icon-rotation="linkItem.iconRotation"
        :icon-position="linkItem.iconPosition"
        :icon-scale="linkItem.iconScale"
        :title-rotation="linkItem.titleRotation"
        :title-position="linkItem.titlePosition"
        :title-scale="linkItem.titleScale"
        :html-template-seletor="`#${linkItem.id}-${linkIndex}`"
        :link-path="linkItem.link"
      >
        <template
          #default="{ templateClass, titleClass, titleTwClass, titleEnClass }"
        >
          <div :class="templateClass">
            <div :id="`${linkItem.id}-${linkIndex}`" :class="titleClass">
              <p :class="titleTwClass">{{ linkItem.zh_name }}</p>
              <p :class="titleEnClass">{{ linkItem.en_name }}</p>
            </div>
          </div>
        </template>
      </AframeLink>

      <!-- <AframeDialogTrigger
        v-for="(dialogItem, dialogIndex) in dialogList"
        :key="`dialog-${paramsPlace}-${dialogIndex}`"
        height="110px"
        :src="dialogItem.src"
        :html-template-seletor="`#dialog-${paramsPlace}-${dialogIndex}`"
        :position="dialogItem.position"
        :rotation="dialogItem.rotation"
        :scale="dialogItem.scale"
        :icon-rotation="dialogItem.iconRotation"
        :icon-position="dialogItem.iconPosition"
        :icon-scale="dialogItem.iconScale"
        :icon-opacity="dialogItem.iconOpacity"
        :trigger-label-scale="dialogItem.triggerLabelScale"
        :dialog-title="dialogItem.title"
        :dialog-content="dialogItem.content"
        :dialog-img="dialogItem.img"
        :window-top="dialogItem.windowTop"
      >
        <template
          #default="{ templateClass, titleClass, titleTwClass, titleEnClass }"
        >
          <div :class="templateClass">
            <div
              :id="`dialog-${paramsPlace}-${dialogIndex}`"
              :class="titleClass"
            >
              <p :class="titleTwClass">{{ dialogItem.zh_trigger_label }}</p>
              <p :class="titleEnClass">{{ dialogItem.en_trigger_label }}</p>
            </div>
          </div>
        </template>
      </AframeDialogTrigger>

      <AframeSlideTrigger
        v-for="(slideItem, slideIndex) in slideList"
        :key="`slide-${paramsPlace}-${slideIndex}`"
        height="110px"
        :src="slideItem.src"
        :html-template-seletor="`#slide-${paramsPlace}-${slideIndex}`"
        :position="slideItem.position"
        :rotation="slideItem.rotation"
        :scale="slideItem.scale"
        :icon-rotation="slideItem.iconRotation"
        :icon-position="slideItem.iconPosition"
        :icon-scale="slideItem.iconScale"
        :icon-opacity="slideItem.iconOpacity"
        :trigger-label-scale="slideItem.triggerLabelScale"
        :slide-img-list="slideItem.imgList"
      >
        <template
          #default="{ templateClass, titleClass, titleTwClass, titleEnClass }"
        >
          <div :class="templateClass">
            <div :id="`slide-${paramsPlace}-${slideIndex}`" :class="titleClass">
              <p :class="titleTwClass">{{ slideItem.zh_trigger_label }}</p>
              <p :class="titleEnClass">{{ slideItem.en_trigger_label }}</p>
            </div>
          </div>
        </template>
      </AframeSlideTrigger> -->

      <!-- <a-video
      v-for="(video, index) in videoList"
      :key="index"
      :src="`#${video.id}`"
      :position="video.position"
      :rotation="video.rotation"
      :scale="video.scale"
      video-control="autoplay: true;"
    /> -->
      <AframeVideo
        v-for="(video, index) in videoList"
        :key="index"
        height="110px"
        :title="video.title"
        :video-id="video.id"
        :video-src="video.videoSrc"
        :position="video.position"
        :rotation="video.rotation"
        :scale="video.scale"
        :icon-rotation="video.iconRotation"
        :icon-position="video.iconPosition"
        :icon-scale="video.iconScale"
        :title-position="video.titlePosition"
        :title-rotation="video.titleRotation"
        :title-scale="video.titleScale"
        :video-position="video.videoPosition"
        :video-rotation="video.videoRotation"
        :video-scale="video.videoScale"
        :autoplay="video.autoplay"
        :loop="video.loop"
      />
      <!-- <AframeDialogVideo
        v-for="(dialogVideo, dialogVideoIndex) in dialogVideoList"
        :key="`dialog-video-${paramsPlace}-${dialogVideoIndex}`"
        height="110px"
        :src="dialogVideo.src"
        :html-template-seletor="`#dialog-video-${paramsPlace}-${dialogVideoIndex}`"
        :position="dialogVideo.position"
        :rotation="dialogVideo.rotation"
        :scale="dialogVideo.scale"
        :icon-rotation="dialogVideo.iconRotation"
        :icon-position="dialogVideo.iconPosition"
        :icon-scale="dialogVideo.iconScale"
        :icon-opacity="dialogVideo.iconOpacity"
        :trigger-label-scale="dialogVideo.triggerLabelScale"
        :dialog-video-title="dialogVideo.title"
        :video-src="dialogVideo.videoSrc"
        :youtube-id="dialogVideo.youtubeId"
      >
        <template
          #default="{ templateClass, titleClass, titleTwClass, titleEnClass }"
        >
          <div :class="templateClass">
            <div
              :id="`dialog-video-${paramsPlace}-${dialogVideoIndex}`"
              :class="titleClass"
            >
              <p :class="titleTwClass">{{ dialogVideo.zh_trigger_label }}</p>
              <p :class="titleEnClass">{{ dialogVideo.en_trigger_label }}</p>
            </div>
          </div>
        </template>
      </AframeDialogVideo> -->
    </template>
  </a-entity>
</template>

<style lang="scss" scoped>
.vr_engine_page {
}
</style>

import { useAframe } from '@app/aframe/composables/useAframe';
import { useAFrameStore } from '@app/store/aFrameStore';

export function useAframeDialogVideo(aframeConfig) {
  const aframe = useAframe(aframeConfig);
  const aFrameStore = useAFrameStore();
  const componentName = 'aframe-dialog-video-trigger';

  watch(
    () => aframe.value.api,
    (newAframe) => {
      handleRegister(newAframe);
    },
    { deep: true }
  );

  function handleRegister(newAframe) {
    if (
      newAframe === null ||
      newAframe.components[componentName] !== undefined
    ) {
      return;
    }

    newAframe.registerComponent(componentName, {
      schema: {
        dialogVideoTitle: { type: 'string', default: '' },
        videoSrc: { type: 'string', default: '' },
        youtubeId: { type: 'string', default: '' },
        vrDialogVideoId: { type: 'string', default: '' }
      },
      init: function () {
        this.aFrameStore = aFrameStore;
        this.el.setAttribute('data-raycastable', '');

        const { dialogVideoTitle, videoSrc, youtubeId } = this.data;

        this.dialogVideoTitle = dialogVideoTitle;
        this.videoSrc = videoSrc;
        this.youtubeId = youtubeId;

        this.onTriggerClick = this.onTriggerClick.bind(this);

        this.el.addEventListener('click', this.onTriggerClick);
      },
      onTriggerClick: function () {
        if (this.aFrameStore.isAFrameArMode === false) {
          this.aFrameStore.setVideoTrigger(true);
        } else {
          const vrDialogId = this.data.vrDialogId;
          if (import.meta.dev) {
            console.log({ vrDialogId });
          }
        }

        this.aFrameStore.setVideoTitle(this.dialogVideoTitle);
        this.aFrameStore.setVideoSrc(this.videoSrc);
        this.aFrameStore.setYoutubeId(this.youtubeId);
      }
    });
  }

  return { handleRegister, aframe };
}

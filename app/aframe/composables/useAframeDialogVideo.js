import { AFRAME_KEY, AFRAME_DIALOG_VIDEO_KEY } from '@app/aframe/constants';

import { useAFrameStore } from '@app/store/aFrameStore';

export function useAframeDialogVideo(aframe) {
  const currentAframe = inject(AFRAME_KEY, aframe);
  const aFrameStore = useAFrameStore();

  watch(
    () => currentAframe.api.value,
    (newAframe) => {
      handleRegister(newAframe);
    },
    { deep: true }
  );

  function handleRegister(newAframe) {
    if (
      newAframe === null ||
      newAframe.components[AFRAME_DIALOG_VIDEO_KEY] !== undefined
    ) {
      return;
    }

    newAframe.registerComponent(AFRAME_DIALOG_VIDEO_KEY, {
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

  return { handleRegister, aframe: currentAframe };
}

import { AFRAME_KEY, AFRAME_SLIDE_KEY } from '@app/aframe/constants';

import { useAFrameStore } from '@app/store/aFrameStore';

export function useAframeSlideTrigger(aframe) {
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
      newAframe.components[AFRAME_SLIDE_KEY] !== undefined
    ) {
      return;
    }

    newAframe.registerComponent(AFRAME_SLIDE_KEY, {
      schema: {
        slideImgList: { type: 'string', default: '[]' }
      },
      init: function () {
        this.aFrameStore = aFrameStore;
        this.el.setAttribute('data-raycastable', '');

        const { slideImgList } = this.data;

        try {
          this.slideImgList = JSON.parse(slideImgList);
        } catch (_error) {
          this.slideImgList = [];
        }
        this.onTriggerClick = this.onTriggerClick.bind(this);

        this.el.addEventListener('click', this.onTriggerClick);
      },
      onTriggerClick: function () {
        if (this.aFrameStore.isAFrameArMode === false) {
          this.aFrameStore.setSlideTrigger(true);
        }
        this.aFrameStore.setSlideImgList(this.slideImgList);
      }
    });
  }

  return { handleRegister, aframe: currentAframe };
}

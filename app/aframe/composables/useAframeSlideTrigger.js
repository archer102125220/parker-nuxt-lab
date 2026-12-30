import { useAframe } from '@app/aframe/composables/useAframe';
import { useAFrameStore } from '@app/store/aFrameStore';

export function useAframeSlideTrigger(aframeConfig) {
  const aframe = useAframe(aframeConfig);
  const aFrameStore = useAFrameStore();
  const componentName = 'aframe-slide-trigger';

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
        slideImgList: { type: 'string', default: '[]' }
      },
      init: function () {
        this.aFrameStore = aFrameStore;
        this.el.setAttribute('data-raycastable', '');

        const { slideImgList } = this.data;

        try {
          this.slideImgList = JSON.parse(slideImgList);
        } catch (error) {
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

  return { handleRegister, aframe };
}

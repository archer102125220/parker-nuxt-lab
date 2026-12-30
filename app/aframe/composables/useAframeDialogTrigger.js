import { useAframe } from '@app/aframe/composables/useAframe';
import { useAFrameStore } from '@app/store/aFrameStore';

export function useAframeDialogTrigger(aframeConfig) {
  const aframe = useAframe(aframeConfig);
  const aFrameStore = useAFrameStore();
  const componentName = 'aframe-dialog-trigger';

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
        dialogTitle: { type: 'string', default: '' },
        dialogContent: { type: 'string', default: '' },
        dialogImg: { type: 'string', default: '' },
        windowTop: { type: 'string', default: '' }
      },
      init: function () {
        this.aFrameStore = aFrameStore;
        this.el.setAttribute('data-raycastable', '');

        const { dialogTitle, dialogContent, dialogImg, windowTop } = this.data;

        this.dialogTitle = dialogTitle;
        this.dialogContent = dialogContent;
        this.dialogImg = dialogImg;
        this.windowTop = windowTop;

        this.onTriggerClick = this.onTriggerClick.bind(this);

        this.el.addEventListener('click', this.onTriggerClick);
      },
      onTriggerClick: function () {
        if (this.aFrameStore.isAFrameArMode === true) {
          return;
        }

        this.aFrameStore.setDialogTrigger(true);
        this.aFrameStore.setDialogTitle(this.dialogTitle);
        this.aFrameStore.setDialogContent(this.dialogContent);
        this.aFrameStore.setDialogImg(this.dialogImg);
        this.aFrameStore.setDialogWindowTop(this.windowTop);
      }
    });
  }

  return { handleRegister, aframe };
}

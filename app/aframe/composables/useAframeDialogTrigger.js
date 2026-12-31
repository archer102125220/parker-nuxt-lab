import { AFRAME_KEY, AFRAME_DIALOG_KEY } from '@app/aframe/constants';

import { useAFrameStore } from '@app/store/aFrameStore';

export function useAframeDialogTrigger(aframe) {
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
      newAframe.components[AFRAME_DIALOG_KEY] !== undefined
    ) {
      return;
    }

    newAframe.registerComponent(AFRAME_DIALOG_KEY, {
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

  return { handleRegister, aframe: currentAframe };
}

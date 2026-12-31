import { AFRAME_KEY, AFRAME_LINK_KEY } from '@app/aframe/constants';

import { useAFrameStore } from '@app/store/aFrameStore';

export function useAframeLink(aframe) {
  const currentAframe = inject(AFRAME_KEY, aframe);
  const aFrameStore = useAFrameStore();
  const router = useRouter();
  const route = useRoute();

  watch(
    () => currentAframe.api.value,
    (newAframe) => {
      handleRegister(newAframe);
    },
    { deep: true }
  );
  watch(
    () => route,
    () => {
      aFrameStore.setAFrameLoading(false);
    },
    { deep: true }
  );

  function handleRegister(newAframe) {
    if (
      newAframe === null ||
      newAframe.components[AFRAME_LINK_KEY] !== undefined
    ) {
      return;
    }

    newAframe.registerComponent(AFRAME_LINK_KEY, {
      schema: {
        linkPath: { type: 'string', default: '' },
        linkQyery: { type: 'string', default: '{}' }
      },
      init: function () {
        this.aFrameStore = aFrameStore;
        this.el.setAttribute('data-raycastable', '');

        const { linkPath, linkQyery } = this.data;

        this.linkPath = linkPath;
        try {
          this.linkQyery = JSON.parse(linkQyery);
        } catch (error) {
          if (import.meta.dev) {
            console.error(error);
          }
          this.linkQyery = {};
        }
        this.onLinkButtonClick = this.onLinkButtonClick.bind(this);

        this.el.addEventListener('click', this.onLinkButtonClick);
      },
      onLinkButtonClick: async function () {
        this.aFrameStore.setAFrameLoading(true);
        const skyDom = document.querySelector(
          '.' + currentAframe.api.value.skyAnimationClassName
        );
        await skyDom.onFadeout();
        router.push({ path: this.linkPath, query: this.linkQyery });
      }
    });
  }

  return { handleRegister, aframe: currentAframe };
}

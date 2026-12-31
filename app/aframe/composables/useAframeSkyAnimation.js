import {
  AFRAME_KEY,
  AFRAME_SKY_ANIMATION_KEY,
  AFRAME_SKY_ANIMATION_CLASS_NAME
} from '@app/aframe/constants';

import { useAFrameStore } from '@app/store/aFrameStore';

/**
 * 註冊後在 A-Frame 的 a-sky 元件上加上 aframe-sky-animation，即可觸發。
 * EX：\<a-sky src="skyImg" aframe-sky-animation \/\>
 */
export function useAframeSkyAnimation(aframe) {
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
      newAframe.components[AFRAME_SKY_ANIMATION_KEY] !== undefined
    ) {
      return;
    }

    newAframe.registerComponent(AFRAME_SKY_ANIMATION_KEY, {
      schema: {},
      init: function () {
        const src = this.el.getAttribute('src');
        const dur = 200;
        this.dur = dur;
        this.oldSrc = src;
        this.aFrameStore = aFrameStore;

        // https://aframe.io/docs/1.4.0/components/animation.html
        this.el.setAttribute('animation__001', {
          property: 'material.opacity',
          from: 1,
          to: 0,
          dur,
          easing: 'easeOutQuad',
          loop: false,
          startEvents: 'fadeout'
        });
        this.el.setAttribute('animation__002', {
          property: 'material.opacity',
          from: 0,
          to: 1,
          dur,
          easing: 'easeInQuad',
          loop: false,
          startEvents: 'fadein'
        });
        currentAframe.api.value.skyAnimationClassName =
          AFRAME_SKY_ANIMATION_CLASS_NAME;
        this.el.classList.add(currentAframe.api.value.skyAnimationClassName);
        this.onFadein = this.onFadein.bind(this);
        this.onFadeout = this.onFadeout.bind(this);
        this.el.onFadein = this.onFadein.bind(this);
        this.el.onFadeout = this.onFadeout.bind(this);
        this.el.onFadeout();
        this.el.onFadein();
      },
      onFadein(callback) {
        return new Promise((resolve, _reject) => {
          this.el.emit('fadein', null, false);
          setTimeout(() => {
            resolve();
            if (typeof callback === 'function') {
              callback();
            }
            this.aFrameStore.setAFrameLoading(false);
          }, this.dur - 40);
        });
      },
      onFadeout(callback) {
        this.aFrameStore.setAFrameLoading(true);
        return new Promise((resolve, _reject) => {
          this.el.emit('fadeout', null, false);
          setTimeout(() => {
            resolve();
            if (typeof callback === 'function') {
              callback();
            }
          }, this.dur - 40);
        });
      },
      tock: function () {
        const src = this.el.getAttribute('src');
        if (this.oldSrc !== src) {
          this.onFadein();
          this.oldSrc = src;
        }
      }
    });
  }

  return { handleRegister, aframe: currentAframe };
}

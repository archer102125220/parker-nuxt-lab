// https://github.com/aframevr/aframe-inspector
import { AFRAME_KEY } from '@app/aframe/constants';

export function useAframe({
  beforeAframeLoad,
  getAframe,
  afterAframeLoad,
  autoInit = false
} = {}) {
  async function aframeInit() {
    try {
      if (
        window.AFRAME !== undefined &&
        (process.env.IS_DEV === 'true' ||
          process.env.NODE_ENV === 'development' ||
          import.meta?.env?.IS_DEV === 'true' ||
          import.meta?.dev === true)
      ) {
        console.log('%cAFrame has been loaded.', 'color: #ef9b00;');
      }

      if (typeof beforeAframeLoad === 'function') {
        await beforeAframeLoad();
      }

      const { default: aframeModule } = await import('aframe');

      handleModule(aframeModule);

      await Promise.all([
        import('aframe-event-set-component'),
        import('aframe-environment-component'),
        import('aframe-extras'),
        import('aframe-text-geometry-component'),
        import('aframe-html-shader')
      ]);

      if (typeof getAframe === 'function') {
        await getAframe(aframeModule);
      }

      const html = document.querySelector('html');
      const hasClassName = html.classList.value.includes('a-fullscreen');
      if (hasClassName === false) {
        html.classList.add('a-fullscreen');
      }

      aframe.api.value = aframeModule;

      await nextTick();

      if (typeof afterAframeLoad === 'function') {
        await afterAframeLoad(aframeModule);
      }
    } catch (error) {
      console.error(error);
    }

    return aframe.api.value;
  }

  const aframe = inject(AFRAME_KEY, { init: aframeInit, api: ref(null) });
  onMounted(async () => {
    if (autoInit === true) {
      await aframeInit();
    }
  });

  function handleModule(aframeModule) {
    const safeAframe =
      aframeModule ?? (typeof window !== 'undefined' ? window.AFRAME : null);

    if (safeAframe === null) return;

    // console.log('handleModule 1');
    // console.log({ safeAframe, ['safeAframe.THREE']: safeAframe.THREE });
    // // aframe-html-shader所使用的 three.js版本過舊，需做以下處理
    // safeAframe.THREE.Math = {
    //   nearestPowerOfTwo: window.THREE.MathUtils.floorPowerOfTwo
    // };
    // Object.keys(safeAframe.THREE.MathUtils).forEach((key) => {
    //   safeAframe.THREE.Math[key] = safeAframe.THREE.MathUtils[key];
    // });
    // console.log(safeAframe.THREE.PlaneGeometry);
    // safeAframe.THREE.originPlaneGeometry = safeAframe.THREE.PlaneGeometry;
    // console.log(safeAframe.THREE.originPlaneGeometry);
    // safeAframe.THREE.PlaneGeometry = class newPlaneGeometry extends (
    //   safeAframe.THREE.originPlaneGeometry
    // ) {
    //   constructor(...arg) {
    //     super(...arg);
    //     this.metadata = this.metadata || {};
    //     this.metadata.parameters = this.parameters || {
    //       width: 1,
    //       height: 1,
    //       widthSegments: 1,
    //       heightSegments: 1
    //     };
    //   }
    // };
    // console.log(safeAframe.THREE.PlaneGeometry);
    // console.log('handleModule 2');

    // 修改手機停用重力感應裝置下之操作模式並反轉拖動方向
    const PI_2 = Math.PI / 2;
    safeAframe.components['look-controls'].Component.prototype.onTouchMove =
      function (evt) {
        const canvas = this.el.sceneEl.canvas;
        const pitchObject = this.pitchObject;
        const yawObject = this.yawObject;

        if (!this.touchStarted || !this.data.touchEnabled) {
          return;
        }

        const deltaY =
          (2 * Math.PI * (evt.touches[0].pageX - this.touchStart.x)) /
          canvas.clientWidth;
        const deltaX =
          (2 * Math.PI * (evt.touches[0].pageY - this.touchStart.y)) /
          canvas.clientHeight;

        // Allow touch orientaion to both x and y
        const direction = this.data.reverseTouchDrag ? 1 : -1;
        // Limit touch orientaion to to yaw (y axis).
        yawObject.rotation.y -= deltaY * 0.5 * direction;
        pitchObject.rotation.x -= deltaX * 0.5 * direction;
        pitchObject.rotation.x = Math.max(
          -PI_2,
          Math.min(PI_2, pitchObject.rotation.x)
        );
        this.touchStart = {
          x: evt.touches[0].pageX,
          y: evt.touches[0].pageY
        };
      };
    // 反轉拖動方向
    safeAframe.components['look-controls'].Component.prototype.onMouseMove =
      function (evt) {
        let movementX;
        let movementY;
        const pitchObject = this.pitchObject;
        const previousMouseEvent = this.previousMouseEvent;
        const yawObject = this.yawObject;

        // Not dragging or not enabled.
        if (!this.data.enabled || (!this.mouseDown && !this.pointerLocked)) {
          return;
        }

        // Calculate delta.
        if (this.pointerLocked) {
          movementX = evt.movementX || evt.mozMovementX || 0;
          movementY = evt.movementY || evt.mozMovementY || 0;
        } else {
          movementX = evt.screenX - previousMouseEvent.screenX;
          movementY = evt.screenY - previousMouseEvent.screenY;
        }
        this.previousMouseEvent.screenX = evt.screenX;
        this.previousMouseEvent.screenY = evt.screenY;

        // Calculate rotation.
        const direction = this.data.reverseMouseDrag ? 1 : -1;
        yawObject.rotation.y -= movementX * 0.002 * direction;
        pitchObject.rotation.x -= movementY * 0.002 * direction;
        pitchObject.rotation.x = Math.max(
          -PI_2,
          Math.min(PI_2, pitchObject.rotation.x)
        );
      };
  }

  onBeforeUnmount(() => {
    const html = document.querySelector('html');
    const hasClassName = html.classList.value.includes('a-fullscreen');
    if (hasClassName === true) {
      html.classList.remove('a-fullscreen');
    }
  });

  return aframe;
}

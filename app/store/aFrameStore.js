import { defineStore } from 'pinia';

const AFRAME_PATH_PREFIX = '/virtual-reality/a-frame/';
const AFRAME_ASSET_ELEMENT_ID = 'a_frame_assets';

export const useAFrameStore = defineStore('a_frame_store', {
  state: () => ({
    aframeLoad: false,
    assetList: [],
    isAFrameArMode: false,
    dialogTrigger: false,
    dialogImg: '',
    dialogTitle: '',
    dialogContent: '',
    dialogWindowTop: '',
    slideTrigger: false,
    slideImgList: [],
    videoTrigger: false,
    videoSrc: '',
    youtubeId: '',
    videoTitle: '',
    isAFrameLoading: false,
    aFrameSetting: [],
    aFrameData: {}
  }),
  actions: {
    findAFramePageSetting(aFrameSetting) {
      const route = useRoute();
      // if (route.path === AFRAME_PATH_PREFIX + '/matsu-map') {
      //   return {
      //     // title: "探索馬祖(Explore Matsu)",
      //     title: 'aframe_item_title',
      //     route_name: AFRAME_PATH_PREFIX + '/matsu-map',
      //     zh_title: 'a-frame 測試頁',
      //     en_title: 'a-frame test page'
      //   };
      // }
      const safeAFrameSetting = aFrameSetting || this.aFrameSetting || [];
      let aFramePageSettingSubList;
      let aFramePageSettingSubSubList;

      console.log({ route, safeAFrameSetting });

      const resolveAFrameSetting =
        safeAFrameSetting.find((path) => {
          const linkPath = AFRAME_PATH_PREFIX + path.route_name;
          return (
            linkPath === route.path ||
            (aFramePageSettingSubList = (path?.list || []).find((subPath) => {
              const subLinkPath = AFRAME_PATH_PREFIX + subPath.route_name;
              return (
                subLinkPath === route.path ||
                (aFramePageSettingSubSubList = (subPath?.sub_list || []).find(
                  (subSubPath) =>
                    AFRAME_PATH_PREFIX + subSubPath.route_name === route.path
                ))
              );
            }))
          );
        }) || {};
      console.log({ resolveAFrameSetting });
      return (
        aFramePageSettingSubSubList ||
        aFramePageSettingSubList ||
        resolveAFrameSetting
      );
    },

    setAframeLoad(payload = false) {
      this.aframeLoad = payload;
    },
    putAssetList(payload = []) {
      const assetList = this.assetList;
      this.assetList = assetList.concat(payload);
    },
    setAssetList(payload = []) {
      this.assetList = payload;
    },
    setIsAFrameArMode(payload = false) {
      this.isAFrameArMode = payload;
    },
    setDialogTrigger(payload = false) {
      this.dialogTrigger = payload;
    },
    setDialogImg(payload = '') {
      this.dialogImg = payload;
    },
    setDialogTitle(payload = '') {
      this.dialogTitle = payload;
    },
    setDialogContent(payload = '') {
      this.dialogContent = payload;
    },
    setDialogWindowTop(payload = '') {
      this.dialogWindowTop = payload;
    },
    setSlideTrigger(payload = false) {
      this.slideTrigger = payload;
    },
    setSlideImgList(payload = []) {
      this.slideImgList = payload;
    },
    setVideoTrigger(payload = false) {
      this.videoTrigger = payload;
    },
    setVideoSrc(payload = '') {
      this.videoSrc = payload;
    },
    setYoutubeId(payload = '') {
      this.youtubeId = payload;
    },
    setVideoTitle(payload = '') {
      this.videoTitle = payload;
    },
    setAFrameLoading(payload = false) {
      this.isAFrameLoading = payload;
    },
    setAFrameSetting(payload = []) {
      this.aFrameSetting = payload;
    },
    setAFrameData(payload = {}) {
      this.aFrameData = payload;
    }
  },
  getters: {
    aFramePageSetting() {
      return this.findAFramePageSetting(this.aFrameSetting);
    },
    aframePathPrefix() {
      return AFRAME_PATH_PREFIX;
    },
    aframeAssetElementId() {
      return AFRAME_ASSET_ELEMENT_ID;
    }
  }
});

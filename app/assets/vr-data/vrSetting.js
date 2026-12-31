// 免費 sky 素材 https://rosebud.ai/skyboxes

// aFrameSetting
export const vrSetting = [
  {
    title: 'a-frame demo',
    zh_title: 'a-frame 展示',
    en_title: 'A-Frame',
    name: 'a-frame-demo',
    map_img: '/a-frame/map/aurora.png',
    list: [
      {
        // title: "媽祖巨神像(The Matsu Giant Statue)",
        title: 'a-frame aurora sky',
        name: 'aurora',
        sky: '/a-frame/img/sky-img/aurora.png', // sky檔需要注意的是，若往後另存於別的伺服器，需開啟跨域才可使用，因為是透過canvas做圖像處理，若沒有允許跨域，將會出現類似瀏覽器安全政策之問題而無法繪圖
        // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
        img: '/a-frame/map/aurora.png',
        zh_link_lable: '極光場景',
        en_link_lable: 'Aurora Sky',
        route_name: 'aurora',
        sub_list: [
          {
            title: 'a-frame sea sky',
            name: 'sea',
            sky: '/a-frame/img/sky-img/sea-4096x2048.webp',
            img: '/a-frame/map/sea.webp',
            route_name: 'sea',
            listDisplay: false
          }
        ]
      }
      // {
      //   // title: "媽祖天后宮(Matsu Mazu Temple)",
      //   title: '360vr_spot_14',
      //   name: 'matsu_mazu_temple_1',
      //   sky: '/a-frame/img/sky-img/matsu_mazu_temple_1.webp',
      //   img: '/a-frame/map/matsu_mazu_temple.webp',
      //   zh_link_lable: '媽祖天后宮',
      //   en_link_lable: 'Matsu Mazu Temple',
      //   route_name: 'matsu_mazu_temple_1',
      //   sub_list: [
      //     {
      //       // title: "媽祖天后宮(Matsu Mazu Temple)",
      //       title: '360vr_spot_14',
      //       name: 'matsu_mazu_temple_2',
      //       sky: '/a-frame/img/sky-img/matsu_mazu_temple_2.webp',
      //       img: '/a-frame/map/matsu_mazu_temple.webp',
      //       route_name: 'matsu_mazu_temple_2',
      //       listDisplay: false
      //     }
      //   ]
      // }
      //, {
      //   // title: "津沙聚落(Jinsha Settlement)",
      //   title: '360vr_spot_3',
      //   name: 'jinsha_settlement_1',
      //   sky: '/a-frame/img/sky-img/jinsha_settlement_1.webp',
      //   // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
      //   img: '/a-frame/map/jinsha_settlement.webp',
      //   zh_link_lable: '津沙聚落',
      //   en_link_lable: 'Jinsha Settlement',
      //   route_name: 'jinsha_settlement_1',
      //   sub_list: [
      //     {
      //       title: '津沙聚落(Jinsha Settlement)',
      //       name: 'jinsha_settlement_2',
      //       sky: '/a-frame/img/sky-img/jinsha_settlement_2.webp',
      //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
      //       img: '/a-frame/map/jinsha_settlement.webp',
      //       route_name: 'jinsha_settlement_2',
      //       listDisplay: false
      //     }
      //   ]
      // },
      // {
      //   // title: "北海坑道(Beihai Tunnel)",
      //   title: '360vr_spot_4',
      //   name: 'beihai_tunnel',
      //   sky: '/a-frame/img/sky-img/beihai_tunnel.webp',
      //   // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
      //   img: '/a-frame/map/beihai_tunnel.webp',
      //   zh_link_lable: '北海坑道',
      //   en_link_lable: 'Beihai Tunnel',
      //   route_name: 'beihai_tunnel',
      //   sub_list: [
      //     {
      //       // title: "坑道走廊(Beihai Tunnel Corridor)",
      //       title: '360vr_spot_15',
      //       name: 'beihai_tunnel_corridor',
      //       sky: '/a-frame/img/sky-img/beihai_tunnel_corridor.webp',
      //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
      //       route_name: 'beihai_tunnel_corridor'
      //     },
      //     {
      //       // title: "抬著船(Carry The Boat)",
      //       title: '360vr_spot_16',
      //       name: 'carry_the_boat',
      //       sky: '/a-frame/img/sky-img/carry_the_boat.webp',
      //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
      //       route_name: 'carry_the_boat'
      //     },
      //     {
      //       // title: "乘船處(Boarding Point)",
      //       title: '360vr_spot_17',
      //       name: 'boarding_point',
      //       sky: '/a-frame/img/sky-img/boarding_point.webp',
      //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
      //       route_name: 'boarding_point'
      //     }
      //   ]
      // }
    ]
  }
  //, {
  //   title: '360vr_6',
  //   zh_title: '北竿',
  //   en_title: 'Beigan',
  //   name: 'beigan',
  //   map_img: '/a-frame/map/map_beigan.webp',
  //   list: [
  //     {
  //       // title: "大坵(Daqiu)",
  //       title: '360vr_spot_7',
  //       name: 'daqiu',
  //       sky: '/a-frame/img/sky-img/daqiu.webp',
  //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
  //       img: '/a-frame/map/daqiu.webp',
  //       zh_link_lable: '大坵',
  //       en_link_lable: 'Daqiu',
  //       route_name: 'daqiu'
  //     },
  //     {
  //       // title: "芹壁聚落(Qinbi Village)",
  //       title: '360vr_spot_5',
  //       name: 'qinbi_village',
  //       sky: '/a-frame/img/sky-img/qinbi_village.webp',
  //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
  //       img: '/a-frame/map/qinbi_village.webp',
  //       zh_link_lable: '芹壁聚落',
  //       en_link_lable: 'Qinbi Village',
  //       route_name: 'qinbi_village'
  //     },
  //     {
  //       // title: "坂里大宅(Shangli Mansion)",
  //       title: '360vr_spot_6',
  //       name: 'shangli_mansion',
  //       sky: '/a-frame/img/sky-img/shangli_mansion.webp',
  //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
  //       img: '/a-frame/map/shangli_mansion.webp',
  //       zh_link_lable: '坂里大宅',
  //       en_link_lable: 'Banli Village',
  //       route_name: 'shangli_mansion'
  //     }
  //   ]
  // },
  // {
  //   title: '360vr_7',
  //   zh_title: '東引',
  //   en_title: 'Dongyin',
  //   name: 'dongyin',
  //   map_img: '/a-frame/map/map_dongyin.webp',
  //   list: [
  //     {
  //       // title: "國之北疆(Northernmost Frontier)",
  //       title: '360vr_spot_12',
  //       name: 'northernmost_frontier',
  //       sky: '/a-frame/img/sky-img/northernmost_frontier.webp',
  //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
  //       img: '/a-frame/map/northernmost_frontier.webp',
  //       zh_link_lable: '國之北疆',
  //       en_link_lable: 'Northernmost Frontier',
  //       route_name: 'northernmost_frontier'
  //     },
  //     {
  //       // title: "安東坑道(Andong Tunnel)",
  //       title: '360vr_spot_13',
  //       name: 'andong_tunnel_1',
  //       sky: '/a-frame/img/sky-img/andong_tunnel_1.webp',
  //       img: '/a-frame/map/andong_tunnel.webp',
  //       zh_link_lable: '安東坑道',
  //       en_link_lable: 'Andong Tunnel',
  //       route_name: 'andong_tunnel_1',
  //       sub_list: [
  //         {
  //           title: '安東坑道(Andong Tunnel)',
  //           name: 'andong_tunnel_2',
  //           sky: '/a-frame/img/sky-img/andong_tunnel_2.webp',
  //           img: '/a-frame/map/andong_tunnel.webp',
  //           route_name: 'andong_tunnel_2',
  //           listDisplay: false
  //         }
  //       ]
  //     },
  //     {
  //       // title: "東引島燈塔(Dongyin Lighthouse)",
  //       title: '360vr_spot_11',
  //       name: 'dongyin_lighthouse',
  //       sky: '/a-frame/img/sky-img/dongyin_lighthouse.webp',
  //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
  //       img: '/a-frame/map/dongyin_lighthouse.webp',
  //       zh_link_lable: '東引島燈塔',
  //       en_link_lable: 'Dongyin Lighthouse',
  //       route_name: 'dongyin_lighthouse',
  //       guidedTourDialog: {
  //         // title: "東引島燈塔",
  //         // img: "/a-frame/dialog-img/東引/老師413東湧燈塔-8542.webp",
  //         // content: `<p>東引島燈塔，亦稱東湧燈塔，位於世尾山的山腰上，這是馬祖列島最東端的地方，也被譽為北方邊境的燈塔。</p>
  //         // <p>外觀為純白色的磚砌塔身，高度達13公尺，充滿著18世紀歐洲建築風格，它傲立在懸崖峭壁之上。</p>
  //         // <p>這座燈塔在1988年被文化部評定為國家三級古蹟，並於2016年提升為國定古蹟，成為台灣及閩南地區最北端的古蹟。</p>`,
  //       },
  //       sub_list: [
  //         {
  //           // title: "一線天(A Thread of Sky)",
  //           title: '360vr_spot_18',
  //           name: 'a_thread_of_sky',
  //           sky: '/a-frame/img/sky-img/a_thread_of_sky.webp',
  //           route_name: 'a_thread_of_sky',
  //           guidedTourDialog: {
  //             // title: "一線天",
  //             // img: "/a-frame/dialog-img/東引/老師411一線天2J2A9993.webp",
  //             // content: `<p>一線天座落於東引島東側，位於天王澳的左側岬角。</p>
  //             // <p>這個景點是一個陡峭的海蝕溝地形，兩片岩壁垂直相鄰，形成上窄下寬的通道，從天空延伸到海面，當海水灌入時，海浪撞擊著岩石，宛如萬馬奔騰的聲音，在岩壁間迴盪。在這兩座山崖之間，有一條坑道，並建有一座水泥橋相連，橋面離海面只有數十公尺，卻展現出超過百公尺的宏偉氣勢。</p>`,
  //           }
  //         },
  //         {
  //           // title: "烈女義坑(The Martyrs' Cliff)",
  //           title: '360vr_spot_19',
  //           name: 'the_martyrs_cliff',
  //           sky: '/a-frame/img/sky-img/the_martyrs_cliff.webp',
  //           route_name: 'the_martyrs_cliff',
  //           guidedTourDialog: {
  //             // title: "一線天",
  //             // img: "/a-frame/dialog-img/東引/老師411一線天2J2A9993.webp",
  //             // content: `<p>一線天座落於東引島東側，位於天王澳的左側岬角。</p>
  //             // <p>這個景點是一個陡峭的海蝕溝地形，兩片岩壁垂直相鄰，形成上窄下寬的通道，從天空延伸到海面，當海水灌入時，海浪撞擊著岩石，宛如萬馬奔騰的聲音，在岩壁間迴盪。在這兩座山崖之間，有一條坑道，並建有一座水泥橋相連，橋面離海面只有數十公尺，卻展現出超過百公尺的宏偉氣勢。</p>`,
  //           }
  //         },
  //         {
  //           // title: "太白天聲(Taibai Echo Cliff)",
  //           title: '360vr_spot_20',
  //           name: 'taibai_echo_cliff',
  //           sky: '/a-frame/img/sky-img/taibai_echo_cliff.webp',
  //           route_name: 'taibai_echo_cliff',
  //           guidedTourDialog: {
  //             // title: "太白天聲",
  //             // img: "/a-frame/dialog-img/東引/馬祖網站415太白天聲FileArtPic.webp",
  //             // content: `<p>前往東引島燈塔的路上，太白天聲的牌坊以紅底白字醒目地豎立在路旁，成為了一處能夠站在高大巨石上，享受優美視野的觀景台。</p>
  //             // <p>站在觀景台上，可遠眺岩石點綴的海岸線，以及崎嶇的地勢，廣闊的海洋景緻盡收眼底。特別是在春夏交接的霧季，濛濛雨霧籠罩，石頭隱約隱現，風聲和海浪撞擊岩石的聲音此起彼落，營造出幽靜幻幽的太虛氛圍，因此得名。</p>`,
  //           }
  //         }
  //       ]
  //     }
  //   ]
  // },
  // {
  //   title: '360vr_8',
  //   zh_title: '莒光',
  //   en_title: 'Ju Guang',
  //   name: 'ju_guang',
  //   map_img: '/a-frame/map/map_ju_guang.webp',
  //   list: [
  //     {
  //       // title: "有榕路(Banyan tree tunnel)",
  //       title: '360vr_spot_10',
  //       name: 'banyan_tree_tunnel',
  //       sky: '/a-frame/img/sky-img/banyan_tree_tunnel.webp',
  //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
  //       // img: "/a-frame/map/banyan_tree_tunnel.jpg",
  //       img: '/a-frame/dialog-img/莒光/有榕路.webp',
  //       zh_link_lable: '有榕路',
  //       en_link_lable: 'Banyan Tree Tunnel',
  //       route_name: 'banyan_tree_tunnel'
  //     },
  //     {
  //       // title: "福正聚落(Fuzheng Village)",
  //       title: '360vr_spot_9',
  //       name: 'fuzheng_village',
  //       sky: '/a-frame/img/sky-img/fuzheng_village.webp',
  //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
  //       img: '/a-frame/map/fuzheng_village.webp',
  //       zh_link_lable: '福正聚落',
  //       en_link_lable: 'Fuzheng Village',
  //       route_name: 'fuzheng_village'
  //     },
  //     {
  //       // title: "東莒燈塔(Dongquan Lighthouse)",
  //       title: '360vr_spot_8',
  //       name: 'dongquan_lighthouse',
  //       sky: '/a-frame/img/sky-img/dongquan_lighthouse.webp',
  //       // sky_video: "/a-frame/sky-video/beihai_tunnel_video.mp4",
  //       img: '/a-frame/map/dongquan_lighthouse.webp',
  //       zh_link_lable: '東莒燈塔',
  //       en_link_lable: 'Dongju Lighthouse',
  //       route_name: 'dongquan_lighthouse'
  //     }
  //   ]
  // }
];

export default vrSetting;

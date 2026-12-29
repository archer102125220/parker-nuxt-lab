export const vrData = {
  beihai_tunnel: {
    guidedTourDialog: {},
    // 影片測試
    video: [
      // {
      //   id: "beihai_tunnel-video",
      //   title: "北海坑道",
      //   position: "-3.6 1.2 -5",
      //   rotation: "0 45 0",
      //   scale: "2 2 2",
      //   videoSrc: "/vr-assets/sky-video/beihai_tunnel_video.mp4",
      // },
    ],
    // 影片測試
    fixedVideo: [
      // {
      //   id: "beihai_tunnel-fixed_video",
      //   title: "北海坑道",
      //   position: "-1.5 -0.5 -2",
      //   scale: "2 2 2",
      //   videoSrc: "/vr-assets/sky-video/beihai_tunnel_video.mp4",
      // },
    ],
    link: [
      {
        id: 'beihai_tunnel_corridor',
        zh_name: '坑道走廊',
        en_name: 'Beihai Tunnel Corridor',
        // titleScale: "2 2 0",
        position: '-15 0 -1.9',
        rotation: '0 90 0',
        scale: '2 2 0',
        route_name: 'beihai_tunnel_corridor'
      }
    ],
    dialog: [
      {
        position: '15 1 -1',
        rotation: '0 -90 0',
        iconPosition: '-1.65 0 0.1',
        // iconScale: "2 2 0",
        title: '北海坑道(Beihai Tunnel)',
        content: `<p>1968年，為了軍事需要啟動「北海計畫」，在馬祖地區挖掘多座「地下碼頭」，專門供游擊戰艇停泊。在軍方開放後，這些地下碼頭成為馬祖地區特殊的「戰地景觀」，來馬祖若未曾造訪北海坑道，就好像未曾到過馬祖一般。</p>
        <p>北海坑道座落於鐵板海岸線，深入山體，穿越岩壁，形成「井」字型的水道網絡。水道高18公尺，寬10公尺，長640公尺。潮汐上升時水位可達8公尺，退潮時則為4公尺。步道全長700公尺，一圈走完約需30分鐘，但需根據潮汐的漲退情況而定。</p>
        <p lang_first_en>In 1968, the ROC military launched the "Beihai Project" to build a series of underground docks in Matsu for guerrilla warfare. After the military opened these tunnels to the public, they became a unique war-time landscape in Matsu. If you have never visited Beihai Tunnels, it is as if you have never been to Matsu.</p>
        <p>Beihai Tunnels are located on the Iron Plate coast line, extending deep into the mountain and through the rock wall, forming a "well" shaped network of waterways. The water channels are 18 meters high, 10 meters wide, and 640 meters long. The water level can rise up to 8 meters during high tide and drop to 4 meters during low tide. The trail is 700 meters long and takes about 30 minutes to walk around, depending on the tides.</p>`,
        img: '/360vr/map/beihai_tunnel.webp',
        zh_trigger_label: '北海坑道',
        en_trigger_label: 'Beihai Tunnel',
        triggerLabelScale: '2 2 0'
      }
    ],
    slide: [],
    dialogVideo: [
      {
        position: '15 -1.2 -1.1',
        rotation: '0 -90 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '北海坑道環景影片(Beihai Tunnel Panoramic Video)',
        // videoSrc: "/vr-assets/video/南竿/北海坑道/北海坑道2改.mp4",
        // https://www.youtube.com/watch?v=yQr0b31A7LQ
        youtubeId: 'yQr0b31A7LQ',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  beihai_tunnel_corridor: {
    guidedTourDialog: {},
    video: [],
    fixedVideo: [],
    link: [
      {
        id: 'beihai_tunnel',
        zh_name: '北海坑道',
        en_name: 'Beihai Tunnel',
        // titleScale: "2 2 0",
        position: '-20 3 0',
        rotation: '0 90 0',
        scale: '3 3 0',
        route_name: 'beihai_tunnel'
      },
      {
        id: 'carry_the_boat',
        zh_name: '抬著船',
        en_name: 'Carry The Boat',
        titleScale: '2 2 0',
        position: '65 -10 17',
        rotation: '-2 -100 1',
        scale: '5 5 0',
        iconPosition: '0 -1 -0.1',
        route_name: 'carry_the_boat'
      },
      {
        id: 'boarding_point',
        zh_name: '乘船處',
        en_name: 'Boarding Point',
        titleScale: '2 2 0',
        position: '56 -9 -2',
        rotation: '-2 -95 1',
        scale: '4 4 0',
        iconPosition: '0 -1 -0.1',
        route_name: 'boarding_point'
      }
    ],
    dialog: [],
    slide: [],
    dialogVideo: []
  },
  carry_the_boat: {
    guidedTourDialog: {},
    video: [],
    fixedVideo: [],
    link: [
      {
        id: 'beihai_tunnel_corridor',
        zh_name: '坑道走廊',
        en_name: 'Beihai Tunnel Corridor',
        // titleScale: "2 2 0",
        position: '-5.5 3.5 15.5',
        rotation: '0 162 0',
        scale: '2 2 0',
        route_name: 'beihai_tunnel_corridor'
      },
      {
        id: 'boarding_point',
        zh_name: '乘船處',
        en_name: 'Boarding Point',
        titleScale: '2 2 0',
        position: '-8 -0.7 -26',
        rotation: '0 6 1',
        scale: '2 2 0',
        iconPosition: '0 -1 -0.1',
        iconRotation: '0 20 0',
        route_name: 'boarding_point'
      }
    ],
    dialog: [
      // {
      //   position: "12 4 1",
      //   rotation: "0 -90 0",
      //   iconPosition: "-3.8 0 0",
      //   iconScale: "2 2 0",
      //   title:
      //     "海陸健兒--馬祖兩棲偵察隊(Sea And Land Warriors -- Matsu Amphibious Reconnaissance Team)",
      //   content: `<p>民國43年12月,駐防在左營的海軍兩棲部隊司令部為策定「晨犧」及「常山」等作戰計畫,特派該部中校組長李傑等3員來馬祖守備區指揮部索用南、北竿塘、高登、白犬、東引等島嶼一萬分之一陸圖及五萬分之一兩棲圖,以利編配兩棲偵察隊人員。</p>
      //   <p lang_first_en>In December 1954, the Naval Amphibious Force Command, based in Zuoying, was tasked with planning the "Chenxi" and "Changshan" operations. For this purpose, the command sent three officers, led by Lieutenant Colonel Li Jie, to the Matsu Defense Command to request one-tenth-of-a-mile land maps and five-tenths-of-a-mile amphibious maps of the islands of Nan, Beigantang, Gaodeng, Baiquan, and Dongyin.</p>
      //   <p>The maps were used to select personnel for the amphibious reconnaissance team. The team was formed in January 1955, with members drawn from the Navy's Underwater Demolition Team and the Army's Success Teams. The team was initially based in Nan'ao, Matsu, and was tasked with conducting reconnaissance missions in the waters around the Matsu Islands.</p>`,
      //   img: "/vr-assets/dialog-img/南竿/海陸健兒.webp",
      //   zh_trigger_label: "海陸健兒",
      //   en_trigger_label: "Sea And Land Warriors",
      //   triggerLabelScale: "2 2 0",
      // },
    ],
    slide: [],
    dialogVideo: []
  },
  boarding_point: {
    guidedTourDialog: {},
    video: [],
    fixedVideo: [],
    link: [
      {
        id: 'beihai_tunnel_corridor',
        zh_name: '坑道走廊',
        en_name: 'Beihai Tunnel Corridor',
        // titleScale: "2 2 0",
        position: '-1.7 6 -17',
        rotation: '6 13 0',
        scale: '2 2 0',
        route_name: 'beihai_tunnel_corridor'
      }
    ],
    dialog: [],
    slide: [
      // {
      //   position: "12 4 1",
      //   rotation: "0 -90 0",
      //   iconPosition: "-2.7 0 0",
      //   iconScale: "2 2 0",
      //   imgList: [
      //     "/vr-assets/slide/南竿/北海坑道/01boarding_point.jpeg",
      //     "/vr-assets/slide/南竿/北海坑道/02boarding_point.jpeg",
      //     "/vr-assets/slide/南竿/北海坑道/03boarding_point.jpeg",
      //     "/vr-assets/slide/南竿/北海坑道/04boarding_point.jpeg",
      //   ],
      //   zh_trigger_label: "照片特輯",
      //   en_trigger_label: "Photo gallery",
      //   triggerLabelScale: "2 2 0",
      // },
    ],
    dialogVideo: [
      {
        position: '16 0 1',
        rotation: '0 -87 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '乘船處環景影片(Boarding Point Panoramic Video)',
        // videoSrc: "/vr-assets/video/南竿/北海坑道/北海坑道1改.mp4",
        // https://www.youtube.com/watch?v=iqls--bqtuI
        youtubeId: 'iqls--bqtuI',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  dongyin_lighthouse: {
    guidedTourDialog: {},
    link: [
      {
        id: 'dongyin_lighthouse-taibai_echo_cliff',
        iconRotation: '20 0 150',
        zh_name: '太白天聲',
        en_name: 'Taibai Echo Cliff',
        // titleScale: "2 2 0",
        position: '-10 6 -10',
        rotation: '0 55 0',
        scale: '2 2 0',
        route_name: 'taibai_echo_cliff'
      }
    ],
    dialog: [
      {
        position: '18 1 -0.5',
        rotation: '0 -80 0',
        iconPosition: '-2.4 0 0.1',
        title: '東引島燈塔(Dongyin Lighthouse)',
        img: '/vr-assets/dialog-img/東引/老師413東湧燈塔-8542.webp',
        content: `<p>東引島燈塔，亦稱東湧燈塔，位於世尾山的山腰上，這是馬祖列島最東端的地方，也被譽為北方邊境的燈塔。</p>
        <p>外觀為純白色的磚砌塔身，高度達13公尺，充滿著18世紀歐洲建築風格，它傲立在懸崖峭壁之上。</p>
        <p>這座燈塔在1988年被文化部評定為國家三級古蹟，並於2016年提升為國定古蹟，成為台灣及閩南地區最北端的古蹟。</p>
        <p lang_first_en>Dongyin Lighthouse, also known as Dongyong Lighthouse, is located on the mountainside of Shiwei Mountain, the easternmost point of Matsu Islands. It is also known as the lighthouse of the northern border. </p>
        <p>The exterior is a pure white brick tower, 13 meters high, full of 18th-century European architectural style, standing on the cliff.</p>
        <p>In 1988, the lighthouse was rated as a national third-class historical site by the Ministry of Culture, and was upgraded to a national monument in 2016. It became the northernmost historical site in Taiwan and the Minnan region.</p>`,
        zh_trigger_label: '東引島燈塔',
        en_trigger_label: 'Dongyin Lighthouse',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '-4.5 1.3 -17',
        rotation: '0 27.32 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '東引島燈塔環景影片(Dongyin Lighthouse Panoramic Video)',
        // videoSrc:
        //   "/vr-assets/video/東引/東引島燈塔/東引島燈塔_animation_preset1.mp4",
        // https://www.youtube.com/watch?v=5U9gyj1TGtw
        youtubeId: '5U9gyj1TGtw',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  a_thread_of_sky: {
    guidedTourDialog: {},
    link: [
      // {
      //   id: "a_thread_of_sky-taibai_echo_cliff",
      //   zh_name: "太白天聲",
      //   en_name: "Taibai Echo Cliff",
      //   //   titleScale: "2 2 0",
      //   position: "15 0 10",
      //   rotation: "0 -130 0",
      //   scale: "2 2 0",
      //   route_name: "taibai_echo_cliff",
      // },
      {
        id: 'a_thread_of_sky-the_martyrs_cliff',
        zh_name: '烈女義坑',
        en_name: "The Martyrs' Cliff",
        // titleScale: "2 2 0",
        position: '13 0 8',
        rotation: '0 -130 0',
        scale: '2 2 0',
        route_name: 'the_martyrs_cliff'
      }
    ],
    dialog: [
      {
        position: '-15 0.5 2.8',
        rotation: '0 90 0',
        iconPosition: '-1.880 0 0.1',
        title: '一線天(A Thread of Sky)',
        img: '/vr-assets/dialog-img/東引/老師411一線天2J2A9993.webp',
        content: `<p>一線天座落於東引島東側，位於天王澳的左側岬角。</p>
        <p>這個景點是一個陡峭的海蝕溝地形，兩片岩壁垂直相鄰，形成上窄下寬的通道，從天空延伸到海面，當海水灌入時，海浪撞擊著岩石，宛如萬馬奔騰的聲音，在岩壁間迴盪。在這兩座山崖之間，有一條坑道，並建有一座水泥橋相連，橋面離海面只有數十公尺，卻展現出超過百公尺的宏偉氣勢。</p>
        <p lang_first_en>One-Line Sky is located on the east side of Dongyin Island, on the left side of Tianwang Bay.</p>
        <p>This attraction is a steep sea cave, with two vertical cliffs that form a narrow passage from the sky to the sea. When the tide comes in, the waves crash against the rocks, creating a thunderous sound that echoes off the cliffs. A tunnel has been built between the two cliffs, and a concrete bridge connects them. The bridge is only a few meters above the sea, but it offers a spectacular view of the towering cliffs.</p>`,
        zh_trigger_label: '一線天',
        en_trigger_label: 'A Thread of Sky',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '-5.7 4 -15',
        rotation: '0 10 0',
        title: '一線天環景影片(A Thread of Sky Panoramic Video)',
        // videoSrc:
        //   "/vr-assets/video/東引/東引島燈塔/一線天_animation_preset1.mp4",
        // https://www.youtube.com/watch?v=xNGB2VY_T_M
        youtubeId: 'xNGB2VY_T_M',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  the_martyrs_cliff: {
    guidedTourDialog: {},
    link: [
      {
        id: 'the_martyrs_cliff-taibai_echo_cliff',
        zh_name: '太白天聲',
        en_name: 'Taibai Echo Cliff',
        titleScale: '2 2 0',
        position: '26 0 -1',
        rotation: '0 280 0',
        scale: '2 2 0',
        iconPosition: '0 -1 0.1',
        route_name: 'taibai_echo_cliff'
      },
      {
        id: 'the_martyrs_cliff-a_thread_of_sky',
        zh_name: '一線天',
        en_name: 'A Thread of Sky',
        titleScale: '2 2 0',
        position: '26 0 8',
        rotation: '0 250 0',
        scale: '2 2 0',
        iconPosition: '0 -1 0.1',
        route_name: 'a_thread_of_sky'
      }
    ],
    dialog: [
      {
        position: '-14 0.5 7',
        rotation: '0 110 0',
        iconPosition: '-2 0 0.1',
        title: "烈女義坑(The Martyrs' Cliff)",
        img: '/vr-assets/dialog-img/東引/410烈女義坑2J2A0065.webp',
        content: `<p>烈女義坑位於東引島的東側，天王澳的後方。這是一座近百公尺高、近乎垂直的天然海蝕崖，其巍峨的壯麗景象給人一種威嚴的感覺。</p>
        <p>相傳在清末年間，閩南海域時常受到海盜侵擾，人民生活困苦。有一天，海盜襲擊了東引，並殺害了一名漁民。該漁民的妻子在被海盜追趕下逃到了這座天然海蝕崖，面臨無法逃脫的局面，為了避免遭受海盜的凌辱，她選擇跳下懸崖自盡，表達了她的貞烈之情。後人為了紀念她的英勇行為，將這個地方稱為「烈女義坑」。</p>
        <p>烈女義坑的地形非常險峻，山牆上刻有「忠烈傳千古」五個大字。山牆的中央有一條步道通往海灣，遊客可以沿著欄杆步道前進，到達觀景台欣賞景色。</p>
        <p lang_first_en>The Martyrs' Cliff is located on the east side of Dongyin Island, behind Tianwang Bay. It is a towering, nearly vertical natural sea cliff that is over 100 meters high. Its majestic and magnificent scenery gives people a sense of awe.</p>
        <p>According to legend, during the Qing Dynasty, the seas around Fujian were often raided by pirates, and the people lived in hardship. One day, pirates attacked Dongyin and killed a fisherman. The fisherman's wife was chased by the pirates and fled to this natural sea cliff. Facing a situation where she could not escape, she chose to jump off the cliff to avoid being humiliated by the pirates, expressing her chastity. In order to commemorate her heroic act, later generations named this place "The Martyrs' Cliff"</p>
        <p>The terrain of The Martyrs' Cliff is very dangerous. The wall of the cliff is engraved with the five characters "Loyalty and Chastity Live Forever". In the center of the wall, there is a path leading to the bay. Tourists can follow the railings to the viewing platform to enjoy the scenery.</p>`,
        zh_trigger_label: '烈女義坑',
        en_trigger_label: "The Martyrs' Cliff",
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '-13 0.5 -13',
        rotation: '0 50 0',
        title: "烈女義坑環景影片(The Martyrs' Cliff Panoramic Video)",
        // videoSrc: "/vr-assets/video/東引/東引島燈塔/東引 烈女義坑(改).mp4",
        // https://www.youtube.com/watch?v=lMCU_LAQJ7A
        youtubeId: 'lMCU_LAQJ7A',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  taibai_echo_cliff: {
    guidedTourDialog: {},
    link: [
      {
        id: 'taibai_echo_cliff-dongyin_lighthouse',
        zh_name: '東引島燈塔',
        en_name: 'Dongyin Lighthouse',
        titleScale: '2 2 0',
        position: '-27 -1 4.4',
        rotation: '0 91 0',
        scale: '2 2 0',
        iconPosition: '0 -1 -0.1',
        route_name: 'dongyin_lighthouse'
      },
      // {
      //   id: "taibai_echo_cliff-a_thread_of_sky",
      //   zh_name: "一線天",
      //   en_name: "A Thread of Sky",
      //   titleScale: "2 2 0",
      //   position: "17 -2 3.5",
      //   rotation: "0 -90 0",
      //   scale: "2 2 0",
      //   route_name: "a_thread_of_sky",
      // },
      {
        id: 'taibai_echo_cliff-the_martyrs_cliff',
        zh_name: '烈女義坑',
        en_name: "The Martyrs' Cliff",
        titleScale: '2 2 0',
        position: '27 -2 5',
        rotation: '0 -93.3 0',
        scale: '2 2 0',
        iconPosition: '0 -1 -0.1',
        route_name: 'the_martyrs_cliff'
      }
    ],
    dialog: [
      {
        position: '8 1.6 -13',
        rotation: '0 -30 0',
        iconPosition: '-1.9 0 0.1',
        title: '太白天聲(Taibai Echo Cliff)',
        img: '/vr-assets/dialog-img/東引/馬祖網站415太白天聲FileArtPic.webp',
        content: `<p>前往東引島燈塔的路上，太白天聲的牌坊以紅底白字醒目地豎立在路旁，成為了一處能夠站在高大巨石上，享受優美視野的觀景台。</p>
        <p>站在觀景台上，可遠眺岩石點綴的海岸線，以及崎嶇的地勢，廣闊的海洋景緻盡收眼底。特別是在春夏交接的霧季，濛濛雨霧籠罩，石頭隱約隱現，風聲和海浪撞擊岩石的聲音此起彼落，營造出幽靜幻幽的太虛氛圍，因此得名。</p>
        <p lang_first_en>Taibai Tiansheng is a scenic spot located on Dongyin Island, Taiwan. It is a popular destination for visitors who want to enjoy the beautiful views of the island.</p>
        <p>The name Taibai Tiansheng is derived from the Chinese poet Li Bai, who wrote a poem about the beauty of the island. The name means "The Sound of the Sky at Taibai Mountain."</p>
        <p>The scenic spot is located on a high cliff overlooking the ocean. Visitors can walk up to the cliff to enjoy the views. From the top of the cliff, visitors can see the rocky coastline, the rugged terrain, and the vast ocean.</p>
        <p>In the spring and summer, the area is often shrouded in fog. The fog creates a mysterious and ethereal atmosphere, which is why the place is named Taibai Tiansheng. </p>
        <p>Taibai Tiansheng is a great place to relax and enjoy the natural beauty of Dongyin Island. It is also a popular spot for hiking and photography. </p>`,
        zh_trigger_label: '太白天聲',
        en_trigger_label: 'Taibai Echo Cliff',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '2.5 2 -15',
        rotation: '0 -10 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '太白天聲環景影片(Taibai Echo Cliff Panoramic Video)',
        // videoSrc:
        //   "/vr-assets/video/東引/東引島燈塔/太白天聲_animation_preset1.mp4",
        // https://www.youtube.com/watch?v=DJ4NFXZElXw
        youtubeId: 'DJ4NFXZElXw',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  jinsha_settlement_1: {
    guidedTourDialog: {},
    link: [
      {
        id: 'jinsha_settlement_1-jinsha_settlement_2',
        zh_name: '往前走',
        en_name: 'Next map',
        titleScale: '2 2 0',
        position: '-18 -1 21',
        rotation: '0 145 0',
        scale: '2 2 0',
        iconPosition: '0 -1 -0.1',
        route_name: 'jinsha_settlement_2'
      }
    ],
    dialog: [
      {
        position: '-0.2 -1.5 -17',
        rotation: '0 5.5 0',
        iconPosition: '-2.15 0 0.1',
        // iconScale: "2 2 0",
        title: '津沙聚落(Jinsha Settlement)',
        img: '/vr-assets/dialog-img/南竿/沐雄老師116 津沙聚落IMG_4291.webp',
        content: `<p>聚落分成澳中、東邊山、西邊山、溪底等四個區域。從清末開始，連江、長樂、琅岐島等地的居民陸續移入，成為馬祖最多原籍大陸連江縣移民的村莊。</p>
        <p>早年漁業興盛，居民不僅從事海上捕撈，還兼營釀酒、藥鋪、商號、煙館等行業，使津沙成為南竿島第二大村。</p>
        <p lang_first_en>Tsingsha Hamlet is a historic village located on the south coast of Nan'ao Island, Taiwan. The village is divided into four districts: Aochung, Dongbianshan, Xibianshan, and Xidi.</p>
        <p>The village was founded in the Qing Dynasty, and it was originally inhabited by people from the nearby islands of Lienchiang, Changle, and Lanqi. Over time, the village grew and became a thriving fishing village. In addition to fishing, the villagers also engaged in other businesses, such as brewing, pharmacy, commerce, and tobacco.</p>
        <p>Tsingsha Hamlet is a historic village located on the south coast of Nan'ao Island, Taiwan. The village is divided into four districts: Aochung, Dongbianshan, Xibianshan, and Xidi.</p>`,
        zh_trigger_label: '津沙聚落',
        en_trigger_label: 'Jinsha Settlement',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '15 -2.2 1',
        rotation: '-13 -100 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '津沙聚落環景影片(Jinsha Settlement Panoramic Video)',
        // videoSrc:
        //   "/vr-assets/video/南竿/津沙聚落/VR1津沙聚落5_animation_preset1.mp4",
        // https://www.youtube.com/watch?v=mGDpybWz4lk
        youtubeId: 'mGDpybWz4lk',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  jinsha_settlement_2: {
    guidedTourDialog: {},
    link: [
      {
        id: 'jinsha_settlement_2-jinsha_settlement_1',
        zh_name: '回到導覽入口',
        en_name: 'Return to the tour entrance',
        titleScale: '2 2 0',
        position: '-30 -1 0',
        rotation: '0 90 0',
        scale: '2 2 0',
        iconPosition: '0 -1 0.1',
        route_name: 'jinsha_settlement_1'
      }
    ],
    dialog: [
      {
        position: '0 1 -13',
        rotation: '0 0 0',
        iconPosition: '-0.74 0 0.1',
        // iconScale: "2 2 0",
        windowTop: '10vh',
        title: '',
        img: '/vr-assets/dialog-img/南竿/沐雄老師116 津沙聚落IMG_5732.webp',
        content: '<p></p>',
        zh_trigger_label: '照片',
        en_trigger_label: 'photo',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  northernmost_frontier: {
    guidedTourDialog: {},
    link: [],
    dialog: [
      {
        position: '12 0 -12',
        rotation: '0 -40 0',
        iconPosition: '-2.7 0 0.1',
        // iconScale: "2 2 0",
        title: '國之北疆(Northernmost Frontier)',
        img: '/vr-assets/dialog-img/東引/沐雄老師401國之北疆IMG_2514.webp',
        content: `<p>國之北疆，位於馬祖東引島上，是台灣最北處，中華民國國境最南達南沙群島的曾母暗沙，而國境的最北點實際上位於馬祖的東引，也就是國之北疆。</p>
        <p>為了紀念國之北疆這個特殊的地點，並讓遊客欣賞這個景觀，馬祖國家風景區管理處在后澳岬角建立了觀景台，並豎立了一塊石牌，上面寫著「國之北疆」，供遊客拍照留念。</p>
        <p>往清水澳管制哨的西北方向沿著道路前進，爬過山頭直走到底，就能抵達中華民國的國之北疆。</p>
        <p>然而，真正的台灣最北端極點則位於羅漢坪岬角外海的一塊小礁石上，這塊礁石被稱為「北固礁」，位於西引后澳上方約600公尺處。這座礁島目前無人居住，根據潮汐的變化，有時會浮現在水面上，有時又會被海水淹沒。</p>
        <p lang_first_en>The Northernmost Frontier is a scenic spot located on Dongyin Island, Mazu, Taiwan. It is the northernmost point of Taiwan, and is a symbol of the country's sovereignty.</p>
        <p>To commemorate the Northernmost Frontier, the Mazu National Scenic Area Administration built a viewing platform and erected a stone tablet with the words "The Northernmost Frontier". Visitors can come to the viewing platform to take pictures and enjoy the view.</p>
        <p>To get to the Northernmost Frontier, visitors can follow the road to the northwest of the Qingshui Bay checkpoint. After climbing the mountain, you will reach the end of the road, which is the Northernmost Frontier of the Republic of China.</p>
        <p>However, the actual northernmost point of Taiwan is located on a small reef called "Beigu Reef", which is about 600 meters above the Hou'ao area of Xiyin Island. The reef is currently uninhabited and is exposed or submerged by the tides.</p>`,
        zh_trigger_label: '國之北疆',
        en_trigger_label: 'Northernmost Frontier',
        triggerLabelScale: '2 2 0'
      },
      {
        position: '-9 2 15',
        rotation: '0 150 0',
        iconPosition: '-1.6 0 0.1',
        // iconScale: "2 2 0",
        title: '羅漢坪(Arhat Terrace)',
        img: '/vr-assets/dialog-img/東引/沐雄老師418_羅漢坪20140902LR-8794.webp',
        content: `<p>位於西引島的西北角，坐落在北方的礁石群上，當地居民稱之為「羅漢坪笨」。這裡的「坪笨」之名取自於該處平坦的礁石、海蝕溝以及海蝕柱的獨特地形。</p>
        <p>從海上遠望礁石群，你可以欣賞到林立的海蝕柱，它們排列得宛如「十八羅漢」，因此當地居民將之稱為「羅漢柱」，這也是此地名稱的由來。當你前來參觀，別忘了發揮想像力，尋找那十八尊羅漢的身影！</p>
        <p>羅漢坪是一個軍事據點，周邊有軍隊駐守。提醒遊客在拍照時要注意不要讓營區進入畫面中。</p>
        <p lang_first_en>Located on the northwest corner of Xiyin Island, Lohanping is a group of sea rocks that rise up from the ocean. The name "Lohanping" is derived from the unique terrain of the area, which includes flat rocks, sea caves, and sea stacks.</p>
        <p>From the sea, visitors can see the sea stacks lined up like "eighteen arhats," hence the name "Lohanping." Visitors are encouraged to use their imagination to find the figures of the eighteen arhats.</p>
        <p>Lohanping is a military outpost, and there are soldiers stationed in the area. Visitors are reminded to be careful not to photograph the military facilities.</p>`,
        zh_trigger_label: '羅漢坪',
        en_trigger_label: 'Arhat Terrace',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  daqiu: {
    dialog: [
      {
        position: '11 4 11',
        rotation: '0 -140 0',
        iconPosition: '-3.45 0 0.1',
        // iconScale: "2 2 0",
        title: '大坵島介紹(Introduction to Daji Island)-1',
        img: '/vr-assets/dialog-img/北竿/沐雄老師214大坵島IMG_1248.webp',
        content: `<p>大坵島被稱為「梅花鹿島」，位於北竿北方，鄰近高登島。</p>
        <p>前往大坵島需要搭乘島際交通船隻，昔日曾有居民居住且軍隊駐守，當時島上最繁榮時有超過三百人居住。然而隨著時代變遷和人口外移至南北竿，大坵島漸漸成為無人島。如今，它是馬祖唯一可以登島遊覽的無人島。</p>
        <p lang_first_en>Daji Island, also known as the "Deer Island," is located in the north of Nangan Island, near Gaodeng Island.</p>
        <p>To get to Daji Island, you need to take a ferry between the islands. In the past, the island was inhabited and garrisoned by the military. At its peak, the island had over 300 residents. However, with the changes of the times and the outmigration of the population to Nangan and Beigang, Daji Island gradually became a deserted island. Today, it is the only uninhabited island in Mazu that can be visited.</p>`,
        zh_trigger_label: '大坵島介紹-1',
        en_trigger_label: 'Introduction to Daji Island - 1',
        triggerLabelScale: '2 2 0'
      },
      {
        position: '11.6 1.8 11',
        rotation: '0 -140 0',
        iconPosition: '-3.45 0 0.1',
        // iconScale: "2 2 0",
        title: '大坵島介紹(Introduction to Daji Island)-2',
        img: '/vr-assets/dialog-img/北竿/沐雄老師214大坵島IMG_0317.webp',
        content: `<p>島上有一長約400-500公尺的大坵生態步道，漫步其間可以欣賞各種百態的梅花鹿，還有軍事設施的場景。</p>
        <p>除了梅花鹿，夏天時還有可能看到飛翔的燕鷗。造訪馬祖時，別忘了前往大坵島，體驗獨特的生態環境，留下難以忘懷的回憶。</p>
        <p lang_first_en>A 400-500-meter eco-trail winds through the island, providing visitors with the opportunity to observe the island's wildlife and natural beauty. The trail is also a great place to go birdwatching, as Daji Island is a popular stopover for migratory birds.</p>
        <p>Daji Island is a must-visit for any visitor to Mazu. The island offers a unique opportunity to experience the natural beauty and cultural heritage of the region.</p>`,
        zh_trigger_label: '大坵島介紹-2',
        en_trigger_label: 'Introduction to Daji Island - 2',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '11 -0.5 11',
        rotation: '0 -140 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '大坵環景影片(Daji Cliff Panoramic Video)',
        // videoSrc: "/vr-assets/video/北竿/大坵/大坵改.mp4",
        // https://www.youtube.com/watch?v=jleG10fsl50
        youtubeId: 'jleG10fsl50',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  shangli_mansion: {
    guidedTourDialog: {},
    link: [],
    dialog: [
      {
        position: '-5.5 4 -16',
        rotation: '0 40 0',
        iconPosition: '-2 0 0.1',
        // iconPosition: "-2.51 0 0",
        // iconScale: "2 2 0",
        title: '坂里大宅(Shangli Mansion)',
        img: '/vr-assets/dialog-img/北竿/坂里大宅.webp',
        content: `<p>坂里大宅古厝原為清同治年間遷居馬祖北竿的王氏宗親所有，在戰地政務時，曾被徵調成為軍方住所。</p>
        <p>多年來，坂里大宅經歷了多次修復和保護工作，2009年馬祖國家風景區管理處為保存閩東式建築聚落、轉化為文化觀光用途，在王氏宗親支持下，採用傳統建築工法完成修繕。</p>
        <p lang_first_en>Shangri Mansion is a historic Hakka residence located in the village of Shangri, Taiwan. The mansion was built in the Qing Dynasty by the Wang family, who migrated to Mazu from mainland China.</p>
        <p>During the period of martial law, the mansion was requisitioned by the military. In recent years, the mansion has undergone several restorations and preservation efforts.</p>
        <p>In 2009, the Mazu National Scenic Area Administration, with the support of the Wang family, restored the mansion using traditional construction methods. The mansion is now a popular tourist destination and a testament to the rich history and culture of Mazu.</p>`,
        zh_trigger_label: '坂里大宅',
        en_trigger_label: 'Shangli Mansion',
        triggerLabelScale: '2 2 0'
      },
      {
        position: '-5.5 1 -16',
        rotation: '0 40 0',
        iconPosition: '-3.02 0 0.1',
        // iconPosition: "-3.35 0 0",
        // iconScale: "2 2 0",
        title: '北竿遊客中心(North Gan Tourist Center)',
        img: '/vr-assets/dialog-img/北竿/馬祖204.webp',
        content: `<p>北竿遊客中心位於坂里村大街上，距離白沙港僅需三分鐘車程。遊客中心提供多種旅遊諮詢、播放景點影片以及導覽服務。讓遊客能夠快速獲取北竿觀光資訊的地方，是北竿旅行的首要站點。</p>
        <p lang_first_en>The North Island Tourist Center is located in the village of Shangri, just a three-minute drive from Baisha Harbor. The center offers a variety of tourist services, including information, guided tours, and video presentations.</p>
        <p>The center is a great place to start your trip to North Island. Here, you can learn about the island's history, culture, and natural attractions. You can also book guided tours and purchase souvenirs.</p>`,
        zh_trigger_label: '北竿遊客中心',
        en_trigger_label: 'North Gan Tourist Center',
        triggerLabelScale: '2 2 0'
      },
      {
        position: '-14 2 -8',
        rotation: '0 45 0',
        iconPosition: '-1.38 0 0.1',
        // iconPosition: "-2.27 0 0",
        // iconScale: "2 2 0",
        title: '坂里沙灘(Banli Beach)',
        img: '/vr-assets/dialog-img/北竿/203坂里沙灘_20140608LR檔-7176.webp',
        content: `<p>坂里沙灘，閃爍著白色光芒的柔軟沙灘，在馬祖這多為岩岸的地方，坂里的白色沙灘顯得非常珍貴。坂里沙灘位於開口朝東南的海灣，每年夏季都受到季風的影響，加上洋流帶來的沙泥，逐漸累積形成寬廣平坦的沙灘，靜躺於蔚藍海天之間。</p>
        <p lang_first_en>Shangri Beach is a rare white sand beach located in Mazu, Taiwan. The beach is characterized by its soft, white sand, which contrasts sharply with the rocky coastline that is common in Mazu.</p>
        <p>The beach is located in a bay that faces southeast. During the summer, the beach is exposed to the influence of the monsoon winds, which bring sand and mud from the ocean. Over time, these deposits have accumulated to form a wide, flat beach that stretches between the azure sea and sky.</p>
        <p>Shangri Beach is a popular tourist destination, and it is a great place to relax and enjoy the natural beauty of Mazu. The beach is also a popular spot for swimming, sunbathing, and birdwatching.</p>`,
        zh_trigger_label: '坂里沙灘',
        en_trigger_label: 'Banli Beach',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '10 2 -10',
        rotation: '0 -50 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '坂里大宅環景影片(Shangli Mansion Panoramic Video)',
        // videoSrc:
        //   "/vr-assets/video/北竿/坂里大宅/北竿-坂里大宅-1_animation_preset1.mp4",
        // https://www.youtube.com/watch?v=FZg6ref7t7U
        youtubeId: 'FZg6ref7t7U',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  picture_of_statue_of_mazu: {
    guidedTourDialog: {},
    link: [],
    dialog: [
      {
        position: '-18 0 -5.5',
        rotation: '0 87 0',
        // iconPosition: "-3.15 0 0",
        // iconScale: "2 2 0",
        title: '媽祖巨神像(The Matsu Giant Statue)',
        img: '/vr-assets/dialog-img/南竿/媽祖巨神像.webp',
        content: `<p>在馬祖境天后宮右側的山上，矗立著一座媽祖巨神像，媽祖巨神像主體由365塊花崗岩雕琢而成，象徵著「365天、天天平安」。媽祖巨神像從提案到正式完成，耗時超過十年，於2009年10月完工。</p>
        <p>它矗立在臨海山丘上，顯得更加雄偉，法相慈悲，讓人深感驚嘆。媽祖巨神像周圍展示了十二幅雕塑，講述了媽祖得道成仙的故事。媽祖巨神像前的觀景台在遠處看起來像是一艘船，若從遠處觀看媽祖巨神像，彷彿媽祖乘坐著船在海上航行，庇佑著當地居民。</p>
        <p lang_first_en>A giant statue of Mazu, the Chinese goddess of the sea, stands on the mountainside to the right of the Matsu Mazu Temple in Nangan, Matsu, Taiwan. The statue is made of 365 blocks of granite, representing the hope for 365 days of peace. The statue took over 10 years to complete, from conception to completion, and was inaugurated in October 2009.</p>
        <p>The statue stands majestically on the hill overlooking the sea, with a compassionate expression that is awe-inspiring. Around the statue are twelve sculptures depicting the story of Mazu's ascension to heaven. The viewing platform in front of the statue looks like a ship from a distance, and from a distance, it is as if Mazu is sailing on the sea, protecting the local residents.</p>`,
        zh_trigger_label: '媽祖巨神像',
        en_trigger_label: 'The Matsu Giant Statue',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '-18 0 2',
        // position: "-8.2 0.76 1.5",
        rotation: '0 90 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '媽祖巨神像環景影片(The Matsu Giant Statue Panoramic Video)',
        // videoSrc: "/vr-assets/video/南竿/媽祖巨神像/媽祖巨神像改.mp4",
        // https://www.youtube.com/watch?v=nlEeC14qknQ
        youtubeId: 'nlEeC14qknQ',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  qinbi_village: {
    dialog: [
      {
        position: '-1.3 -1.5 -18',
        rotation: '0 3.7 0',
        iconPosition: '-1.57 0 0.1',
        // iconScale: "2 2 0",
        title: '芹壁聚落(Qinbi Village)',
        img: '/vr-assets/dialog-img/北竿/201芹壁聚落_20150627-20150627-IMG_0709.webp',
        content: `<p>芹壁聚落具有地中海風情的最美石頭屋聚落，如果你想欣賞地中海的美景，不必飛到國外，只需前往馬祖北竿的芹壁聚落，就能欣賞到與歐洲石頭山城媲美的浪漫風情！</p>
        <p>芹壁聚落是馬祖列島中保存最完整、最具代表性的傳統閩東建築之一，因此深受國內外建築、文化和藝術界人士的喜愛。早期芹壁聚落的村民以捕蝦皮(馬祖人稱「蝦皮」為「蝦米」)為生，70年代漁業沒落後，許多人外遷謀生，造成了空屋群。</p>
        <p>經由政府相關單位的協助之下，這些空屋得以修繕，轉變成民宿和藝文空間，讓石頭屋重新展現昔日的多樣風貌。在這蜿蜒的山城中，有各式各樣斑駁褪色的特色標語，讓人有穿越時光隧道的感受。</p>
        <p lang_first_en>If you want to enjoy the beauty of the Mediterranean without flying overseas, just head to Qinbi Village in Nangan, Matsu. This village has a romantic atmosphere that rivals European stone towns.</p>
        <p>Qinbi Village is one of the most well-preserved and representative traditional Min Dong architectures in the Matsu Islands. It is therefore well-loved by architects, cultural, and artistic professionals from Taiwan and abroad.</p>
        <p>In the early days, the villagers of Qinbi Village made a living by catching shrimp paste (known locally as "shrimp"). After the fishing industry declined in the 1970s, many people moved away in search of work, leaving behind a number of empty houses.</p>
        <p>With the help of government agencies, these empty houses were restored and converted into guesthouses and art spaces, allowing the stone houses to regain their former diversity. The winding mountain town is home to a variety of faded signs with unique characteristics, giving visitors the feeling of traveling through a time tunnel.</p>`,
        zh_trigger_label: '芹壁聚落',
        en_trigger_label: 'Qinbi Village',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '-1 1.1 -15',
        rotation: '0 3.7 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '芹壁聚落環景影片(Qinbi Village Panoramic Video)',
        // videoSrc: "/vr-assets/video/北竿/芹壁聚落/芹壁聚落改.mp4",
        // https://www.youtube.com/watch?v=YuN1yiHJOrw
        youtubeId: 'YuN1yiHJOrw',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  andong_tunnel_1: {
    guidedTourDialog: {},
    link: [
      {
        id: 'andong_tunnel_1-andong_tunnel_2',
        zh_name: '進入坑道',
        en_name: 'Enter the Andong Tunnel',
        // titleScale: "2 2 0",
        position: '-15 -1 5.7',
        rotation: '0 110 0',
        scale: '2 2 0',
        route_name: 'andong_tunnel_2'
      }
    ],
    dialog: [
      {
        position: '-7 -0.75 15',
        rotation: '0 140 0',
        iconPosition: '-1.8 0 0.1',
        // iconScale: "2 2 0",
        title: '安東坑道(Andong Tunnel)',
        img: '/vr-assets/dialog-img/東引/安東坑道1.webp',
        content: `<p>安東坑道是東引島必遊的軍事景點之一 ，貫穿東引指揮部所在地-二重山的大型戰備坑道。坑道的建造始於約1971年的冷戰時期，原為軍事用途，軍方於2002年釋出，由馬祖國家風景區管理處進行修復，並於2004年對外開放參觀。</p>
        <p>坑道入口的外觀採用迷彩色，位於幹訓班旁。從入口處進入，先經過一段陡峭的坡道，再往下走約464階的階梯，便可以進入成樹枝狀分岔、充滿驚喜的安東坑道。 </p>
        <p lang_first_en>Andong Tunnel is a large military bunker that runs through the Double Mountain, the site of the Dongyin Command. The tunnel was built around 1971 during the Cold War, originally for military purposes. The military released the tunnel in 2002, and the Matsu National Scenic Area Administration restored it and opened it to the public in 2004.</p>
        <p>The exterior of the tunnel entrance is camouflaged and located next to the training center. From the entrance, you will first pass a steep slope, then walk down about 464 steps to enter the Andong Tunnel, which branches out like a tree and is full of surprises.</p>
        <p>Inside the tunnel, you can see a variety of military facilities, including command posts, barracks, storage rooms, and ammunition bunkers. You can also learn about the history of the tunnel and the Cold War.</p>
        <p>The Andong Tunnel is a fascinating place to learn about the history and culture of Dongyin. It is also a great place to experience the unique beauty of the island.</p>`,
        zh_trigger_label: '安東坑道',
        en_trigger_label: 'Andong Tunnel',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '-14 1 -10',
        rotation: '0 47 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '安東坑道環景影片(Andong Tunnel Panoramic Video)',
        // videoSrc: "/vr-assets/video/東引/安東坑道/安東坑道1改.mp4",
        // https://www.youtube.com/watch?v=s02CD6RnFKk
        youtubeId: 's02CD6RnFKk',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  andong_tunnel_2: {
    guidedTourDialog: {},
    link: [
      {
        id: 'andong_tunnel_2-andong_tunnel_1',
        zh_name: '回到導覽入口',
        en_name: 'Return to the tour entrance',
        // titleScale: "2 2 0",
        position: '-15 2 0',
        rotation: '0 90 0',
        scale: '2 2 0',
        route_name: 'andong_tunnel_1'
      }
    ],
    dialog: [
      {
        position: '13 2.5 -7',
        rotation: '0 300 0',
        iconPosition: '-1.8 0 0.1',
        title: '安東坑道(Andong Tunnel)',
        img: '/vr-assets/dialog-img/東引/安東坑道2.webp',
        content: `<p>安東坑道總長約300公尺。坑道內共有八個孔道，包括指揮室、寢室、作戰室、彈藥庫、盥洗室，甚至還有一個豬舍。每條孔道通向海邊，其中一個觀測洞口位於海崖邊，昔日是砲口，現在則成為了欣賞海景、觀賞海鷗、賞析峽灣的絕佳觀景台。 </p>
        <p lang_first_en>The tunnel is approximately 300 meters long and has eight branches. Each branch leads to the sea. One of the branches has an observation hole located on the cliffside. This hole was once used as a gun port, but it is now a great spot for viewing the sea, watching seagulls, and enjoying the beauty of the strait.</p>
        <p>Inside the tunnel, visitors can see a variety of military facilities, including command posts, barracks, storage rooms, and ammunition bunkers. They can also learn about the history of the tunnel and the Cold War.</p>`,
        zh_trigger_label: '安東坑道',
        en_trigger_label: 'Andong Tunnel',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '13 0 -7',
        rotation: '0 300 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '安東坑道環景影片(Andong Tunnel Panoramic Video)',
        // videoSrc: "/vr-assets/video/東引/安東坑道/安東坑道2改.mp4",
        // https://www.youtube.com/watch?v=zh6emaI-MUA
        youtubeId: 'BGvkuA9auwc',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  banyan_tree_tunnel: {
    guidedTourDialog: {},
    dialog: [
      {
        position: '-12 2.5 12',
        rotation: '0 145 0',
        iconPosition: '-2.3 0 0.1',
        title: '有榕路(Banyan tree tunnel)',
        img: '/vr-assets/dialog-img/莒光/有榕路.webp',
        content: `<p>位於西莒的有容路，又稱為有榕路，是三十多年前駐軍弟兄送給馬祖的一份珍貴禮物。當初，這條道路一片荒涼，為了巧妙掩護軍事設施和大型軍用車輛，在有容路兩側種下了一整排樹苗。這些榕樹隨著歲月的推移逐漸茁壯成長，如今已經成為一條頗具風情的綠色隧道。</p>
        <p lang_first_en>Yongrong Road, also known as Yourong Road, is located in Xizhu, Matsu. It is a precious gift from the military to Matsu, planted over 30 years ago.</p>
        <p>Originally, the road was barren, and in order to cleverly conceal military facilities and large military vehicles, a row of saplings were planted on both sides of Yongrong Road. These banyan trees gradually grew strong and lush with the passage of time, and now it has become a charming green tunnel.</p>
        <p>Yongrong Road is a popular tourist destination in Matsu. Visitors can enjoy the shade of the banyan trees, the fresh air, and the beautiful scenery of the surrounding mountains and sea.</p>`,
        zh_trigger_label: '有榕路',
        en_trigger_label: 'Banyan tree tunnel',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '-12 0 12',
        rotation: '0 145 0',
        title: '有榕路環景影片(Banyan tree tunnel Panoramic Video)',
        // videoSrc: "/vr-assets/video/莒光/有榕路/有榕路改.mp4",
        // https://www.youtube.com/watch?v=5EPtNEE0glY
        youtubeId: '5EPtNEE0glY',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  fuzheng_village: {
    guidedTourDialog: {},
    dialog: [
      {
        position: '-14 1 -3',
        rotation: '0 81 0',
        iconPosition: '-1.9 0 0.1',
        title: '福正聚落(Fuzheng Village)',
        img: '/vr-assets/dialog-img/莒光/303福正聚落IMG_4015.webp',
        content: `<p>福正聚落位於東莒島，有句當地俗諺說：「夏福正，冬大浦」，因為大浦村位於南端，冬天可避開東北風，夏天則可抵禦西南風，所以東莒島北端的福正村成為最適合居住的地方，讓早期的島民隨著季節在兩個村莊間來回捕魚。</p>
        <p>福正聚落曾經是東莒最繁華的地方，隨著漁獲量減少、居民遷徙和軍事駐紮減少，逐漸失去了昔日的繁榮。目前保有一些殘缺的石屋，與後方的東莒島燈塔相伴，以及守護村莊的白馬尊王廟。建築多採用簡單的閩東風格，如二落水和亂石砌，與馬祖其他地區的建築風格不同，為這個寧靜純樸的村落增添了獨特的風情。 </p>
        <p lang_first_en>Fuzheng Village is located on Dongyin Island. There is a local saying that goes, "Summer in Fuzheng, winter in Dapu." This is because Dapu Village is located in the south of the island, which is sheltered from the northeast wind in winter and the southwest wind in summer. This makes Fuzheng Village, located at the north of the island, the most ideal place to live. Early islanders would travel between the two villages to fish according to the season.</p>
        <p>Fuzheng Village was once the most prosperous place on Dongyin. However, with the decline of fishing, the migration of residents, and the reduction of military garrisons, the village has gradually lost its former glory. Today, only a few dilapidated stone houses remain, along with the Dongyin Island Lighthouse and the Baimasiongwang Temple, which protects the village. The architecture is mostly simple Min Dong style, such as erlou-shui (two-story) and ranshishai (random stone masonry), which is different from the architecture of other areas in Matsu. This adds a unique charm to this tranquil and simple village.</p>`,
        zh_trigger_label: '福正聚落',
        en_trigger_label: 'Fuzheng Village',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '14 -1 6',
        rotation: '-10 250 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '福正聚落環景影片(Fuzheng Village Panoramic Video)',
        // videoSrc: "/vr-assets/video/莒光/福正聚落/福正聚落改.mp4",
        // https://www.youtube.com/watch?v=zh6emaI-MUA
        youtubeId: 'zh6emaI-MUA',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  dongquan_lighthouse: {
    guidedTourDialog: {},
    dialog: [
      {
        position: '-5 1 -16',
        rotation: '0 10 0',
        iconPosition: '-2.6 0 0.1',
        title: '東莒燈塔(Dongquan Lighthouse)',
        img: '/vr-assets/dialog-img/莒光/東莒島燈塔2.webp',
        content: `<p>東莒燈塔，又稱「東犬燈塔」，位於東莒島的東北方，至今歷經百年歲月，矗立在碧海藍天之下。</p>
        <p>在清朝因鴉片戰爭後與英國簽訂南京條約後，為了區分福州的方向，同治年間英人要求建造燈塔，於清同治11年（1872年）興建而成。</p>
        <p>東莒島燈塔於1988年被內政部列為國定古蹟，是台閩地區現存的洋式燈塔中，第一座以花崗石建造的燈塔。這座燈塔外觀雪白，高約19.5公尺，經過蚌型水晶透鏡的光線折射，其照射距離可達16.7浬（約31公里）。</p>
        <p lang_first_en>Dongyin Lighthouse, also known as Dongquan Lighthouse, is located on the northeast side of Dongyin Island. It has stood for over a hundred years, overlooking the azure sea and sky.</p>
        <p>After the Opium War, the Qing Dynasty signed the Treaty of Nanjing with Britain, which opened up coastal trade. In order to distinguish the direction of Fuzhou, the British requested the construction of a lighthouse during the Tongzhi period. It was completed in 1872.</p>
        <p>In 1988, Dongyin Lighthouse was designated as a national monument by the Ministry of the Interior. It is the first lighthouse in the Taiwan-Fujian region that was built with granite. The lighthouse is white in color and is about 19.5 meters tall. The light, which is refracted through a bivalve crystal lens, can be seen from up to 16.7 nautical miles (about 31 kilometers).</p>`,
        zh_trigger_label: '東莒燈塔',
        en_trigger_label: 'Dongquan Lighthouse',
        triggerLabelScale: '2 2 0'
      }
    ],
    dialogVideo: [
      {
        position: '10 0 -10',
        rotation: '0 -45 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '東莒燈塔環景影片(Dongquan Lighthouse Panoramic Video)',
        // videoSrc: "/vr-assets/video/莒光/東莒燈塔/東莒島燈塔改.mp4",
        // https://www.youtube.com/watch?v=px68oVNnc2E
        youtubeId: 'px68oVNnc2E',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  matsu_mazu_temple_1: {
    guidedTourDialog: {},
    link: [
      {
        id: 'matsu_mazu_temple_1-matsu_mazu_temple_2',
        zh_name: '進入天后宮',
        en_name: 'Go to the Tianhou Temple',
        position: '-16 5 -3.5',
        rotation: '10 90 0',
        scale: '2 2 0',
        route_name: 'matsu_mazu_temple_2'
      }
    ],
    dialog: [
      {
        position: '3.5 -2.5 15',
        rotation: '-10 190 0',
        iconPosition: '-2.4 0 0.1',
        // iconScale: "2 2 0",
        title: '媽祖天后宮(Matsu Mazu Temple)',
        img: '/vr-assets/dialog-img/南竿/110馬祖境天后宮_J2A7533.webp',
        content: `<p>馬祖境天后宮被譽為馬祖地區最為盛大且氣勢非凡的廟宇，別名馬港天后宮。柱頭由四千多塊斗形木塊組成，在清朝嘉慶年間已經開始興建，每隔約20年進行修繕。</p>
        <p>2002年，全新的境天后宮落成，宮殿式建築格局，宏偉壯麗，融合兩岸三地的工匠共同創造，宮內的龍柱石刻和浮雕門神等裝飾手法精湛華麗，展現了華麗的閩東美學。</p>
        <p lang_first_en>Matsu Mazu Temple, also known as Magang Tianhou Temple, is located in the Matsu Islands of Taiwan. It is one of the largest and most impressive temples in the region.</p>
        <p>The temple was first built in the Qing Dynasty during the Jiaqing era, and it has been renovated every 20 years or so since then. The current temple, which was completed in 2002, is a grand and imposing structure that combines the skills of craftsmen from both sides of the Taiwan Strait.</p>
        <p>The temple's pillars are made up of over 4,000 pieces of carved wood, and its interior is decorated with elaborately carved dragons and other mythical creatures. The temple's architecture and decoration reflect the rich and vibrant culture of the Matsu Islands.</p>`,
        zh_trigger_label: '媽祖天后宮',
        en_trigger_label: 'Matsu Mazu Temple',
        triggerLabelScale: '2 2 0'
      }
    ]
  },
  matsu_mazu_temple_2: {
    guidedTourDialog: {},
    link: [
      {
        id: 'matsu_mazu_temple_2-matsu_mazu_temple_1',
        zh_name: '回到導覽入口',
        en_name: 'Return to the tour entrance',
        // titleScale: "2 2 0",
        position: '14 -5 0',
        rotation: '-20 -90 0',
        scale: '2 2 0',
        route_name: 'matsu_mazu_temple_1'
      }
    ],
    dialogVideo: [
      {
        position: '1 -3.5 -12',
        rotation: '-20 0 0',
        // iconPosition: "-2.55 0 0",
        // iconScale: "2 2 0",
        title: '媽祖天后宮環景影片(Matsu Mazu Temple Panoramic Video)',
        // videoSrc: "/vr-assets/video/南竿/媽祖天后宮/馬祖天后宮改.mp4",
        // https://www.youtube.com/watch?v=LHDIf8ZyqNM
        youtubeId: 'LHDIf8ZyqNM',
        zh_trigger_label: '環景影片',
        en_trigger_label: 'Panoramic Video',
        triggerLabelScale: '2 2 0'
      }
    ]
  }
};

export default vrData;

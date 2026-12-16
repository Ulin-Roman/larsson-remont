const mediaHost='https://remont-pod-kluch-v-dom.ru/larsson-remont/albums-26/';
function hydrate(w){
  w.photos=w.photos.map(([id,path,label],i)=>{
    const backup='https://larsson.pro/wp-content/uploads/'+path;
    if(id.startsWith('fresh-real-')){
      return {full:'/larsson-remont/hq-'+id+'.webp',source:'/larsson-remont/hq-preview-'+id+'.webp',backup,caption:label};
    }
    const full=mediaHost+id+'.webp';
    return {full,source:full,thumb:mediaHost+id+'-t.webp',backup,caption:(label ? label+' · ' : '') + w.title+' · '+(i+1)};
  });
  w.poster=w.photos[0].source;return w;
}

const WORKS=[{"id":"fresh-real-00","title":"ЖК «Столичные Поляны»","rooms":3,"area":80,"days":180,"price":1601000,"sections":["all","design","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Remont_po_dizayn-proektu_s_avtorskim_nadzorom_Larsson.Treshka_dlya_semi_s_dvumya_dochkami.mp4","photos":[["fresh-real-00-1-ac0a4f55ad4d","2024/04/dsc01368-1024x683.jpg","Гостиная · ЖК «Столичные Поляны»"],["fresh-real-00-2-0ff0a0e30b39","2024/04/dsc01396-1024x683.jpg","Кухня с обеденной зоной · ЖК «Столичные Поляны»"],["fresh-real-00-3-255a0c737db9","2024/04/dsc01427-1024x683.jpg","Спальня · ЖК «Столичные Поляны»"],["fresh-real-00-4-ab655556d4d5","2024/04/dsc01433-1024x683.jpg","Комната с панорамными окнами · ЖК «Столичные Поляны»"],["719d83eac43fb0c9","2024/04/dsc01375-1024x683.jpg",""],["d490134f4e68c872","2024/04/dsc01373-683x1024.jpg",""],["a39b10937ac02006","2024/04/dsc01362-1024x683.jpg",""],["8319fabf2548c134","2024/04/dsc01360-1024x683.jpg",""],["0aaa5d666fec8406","2024/04/dsc01358-1024x683.jpg",""],["82b63a356dc94d37","2024/04/dsc01354_1-683x1024.jpg",""],["409ff9f59e46e21d","2024/04/dsc01392-1024x683.jpg",""],["14abfda9e1bca294","2024/04/dsc01393-1024x683.jpg",""],["d23a81e98431ac6f","2024/04/dsc01414-1024x683.jpg",""],["f1b5472719f87f19","2024/04/dsc01409-683x1024.jpg",""],["d2e06e2f0d3a427a","2024/04/dsc01404-683x1024.jpg",""],["226287bce5c7a18a","2024/04/dsc01422-1024x683.jpg",""],["762712fd386fc191","2024/04/dsc01430-1024x683.jpg",""],["480849e333168909","2024/04/dsc01432-1024x683.jpg",""]]},{"id":"fresh-real-01","title":"ЖК «Резиденция Архитекторов»","rooms":2,"area":62,"days":247,"price":3500000,"sections":["all","design","new-building","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Rezidentsiya_Arkhitektorov_4k.mp4","photos":[["fresh-real-01-1-62291cb3d8a2","2024/08/dsc05163-1024x683.jpg","Кухня с островом · ЖК «Резиденция Архитекторов»"],["fresh-real-01-2-c1b033cf5af4","2024/08/dsc05130-1024x683.jpg","Спальня · ЖК «Резиденция Архитекторов»"],["fresh-real-01-3-694142ae3eaa","2024/08/dsc05139-1024x683.jpg","Гостиная · ЖК «Резиденция Архитекторов»"],["fresh-real-01-4-c357656ef7dc","2024/08/dsc05189-1024x683.jpg","Ванная комната · ЖК «Резиденция Архитекторов»"],["2775e85ff294f479","2024/08/dsc05160-1024x683.jpg",""],["6bd361b3642c0bc4","2024/08/dsc05158-1024x683.jpg",""],["04225dc39ce35bd8","2024/08/dsc05155-1024x683.jpg",""],["f4c65a7883f903ef","2024/08/dsc05153-1024x683.jpg",""],["def1f83a74b1a5e6","2024/08/dsc05166-1024x683.jpg",""],["16c4b524c8d60273","2024/08/dsc05148-1024x683.jpg",""],["bb1bb58c1ea81937","2024/08/dsc05146-1024x683.jpg",""],["6d07bc618ec5b28c","2024/08/dsc05177-1024x683.jpg",""],["eb14bc28afe7c040","2024/08/dsc05180-1024x683.jpg",""],["9c0165a51e196255","2024/08/dsc05144-1024x683.jpg",""],["434e9751351ecfee","2024/08/dsc05173-1024x683.jpg",""],["38189c328cc045f6","2024/08/dsc05135-1024x683.jpg",""],["1c649e7817c22612","2024/08/dsc05133-1024x683.jpg",""],["a5466d2db36451ff","2024/08/dsc05125-1024x683.jpg",""],["910aaf2efbc54ca5","2024/08/dsc05124-1024x683.jpg",""],["77fdce429642abe1","2024/08/dsc05187-1024x683.jpg",""],["55f9c6d74dcbcaaa","2024/08/dsc05185-1024x683.jpg",""],["1e7647b08dfd80e3","2024/08/dsc05184-1024x683.jpg",""],["a7fc4386949773d3","2024/08/dsc05172-1024x683.jpg",""],["f8440ae8b00db80a","2024/08/dsc05170-1024x683.jpg",""]]},{"id":"fresh-real-02","title":"ЖК «Метрополия»","rooms":4,"area":80,"days":203,"price":2400000,"sections":["all","materials","design","new-building"],"video":"https://storage.yandexcloud.net/videos-site/ls/Nezhnaya_4khkomnatnaya_kvartira_80kvm_s_master-spalney_Dizayner_pokazyvaet_remont_po_svoemu_proektu.mp4","photos":[["fresh-real-02-1-2ad1ca5bab4b","2024/05/dsc02870-1024x683.jpg","Кухня-гостиная · ЖК «Метрополия»"],["fresh-real-02-2-4d5fa544817c","2024/05/dsc02814-1024x683.jpg","Спальня · ЖК «Метрополия»"],["fresh-real-02-3-bc123966c548","2024/05/dsc02842-1024x683.jpg","Зона отдыха · ЖК «Метрополия»"],["fresh-real-02-4-c52a3bfc606f","2024/05/dsc02805-1024x683.jpg","Санузел с душевой · ЖК «Метрополия»"],["81cb38a4070aa8e7","2024/05/dsc02875-1024x683.jpg",""],["68087d4fa1ca8535","2024/05/dsc02863-1024x683.jpg",""],["cef511ba9d5bbc58","2024/05/dsc02855-1024x683.jpg",""],["e5e2e813667a1793","2024/05/dsc02849-1024x683.jpg",""],["3587dae27eed5975","2024/05/dsc02846-683x1024.jpg",""],["47caa910d43f2643","2024/05/dsc02843-1024x683.jpg",""],["4afea811e15a2e8f","2024/05/dsc02840-1024x683.jpg",""],["c14a0fab44c3f91b","2024/05/dsc02833-1024x683.jpg",""],["ceb7543b3a36a63d","2024/05/dsc02827-1024x683.jpg",""],["8401f9ee973bb60f","2024/05/dsc02816-1024x683.jpg",""],["5ef26eb75da7b559","2024/05/dsc02817-1024x683.jpg",""],["9c62523fc2b08e08","2024/05/dsc02873-1024x683.jpg",""],["1fca72a0f75a4f3d","2024/05/dsc02877-1024x683.jpg",""]]},{"id":"fresh-real-03","title":"ЖК «Павелецкая Сити»","rooms":2,"area":50,"days":245,"price":3201000,"sections":["all","design","materials","new-building","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/ZHK_9_Lars.mp4","photos":[["fresh-real-03-1-6438de608696","2024/07/0c2a1240-1024x683.jpg","Гостиная · ЖК «Павелецкая Сити»"],["fresh-real-03-2-bc0b8d988e3c","2024/07/0c2a1303-1024x683.jpg","Спальня · ЖК «Павелецкая Сити»"],["fresh-real-03-3-b5c40bf0a0bf","2024/07/0c2a1273-1024x683.jpg","Кухонная зона · ЖК «Павелецкая Сити»"],["fresh-real-03-4-903efa364a58","2024/07/0c2a1285-1024x683.jpg","Ванная комната · ЖК «Павелецкая Сити»"],["0a6fa57b5bf23cdf","2024/07/0c2a1297-1024x683.jpg",""],["64da4769b1dcd36d","2024/07/0c2a1270-1024x683.jpg",""],["816e23a8f7e9a600","2024/07/0c2a1271-1024x683.jpg",""],["31b41dc2d81cda68","2024/07/0c2a1269-1024x683.jpg",""],["5aed211fd4a9a76d","2024/07/0c2a1261-1024x683.jpg",""],["92fc1c0fab82fa99","2024/07/0c2a1259-1024x683.jpg",""],["8b97711252cbcf9e","2024/07/0c2a1251-1024x683.jpg",""],["43cdb351b4aca33c","2024/07/0c2a1254-1024x683.jpg",""],["8d25004420323c4b","2024/07/0c2a1263-1024x683.jpg",""],["b1b1a1f43d90c934","2024/07/0c2a1318-1024x683.jpg",""],["58d7283fcc0fbbb3","2024/07/0c2a1244-1024x683.jpg",""],["514a1c8871c49fc0","2024/07/0c2a1268-1024x683.jpg",""],["63b3fe74d7bea9df","2024/07/0c2a1247-1024x683.jpg",""],["c4c6b36b76702883","2024/07/0c2a1249-1024x683.jpg",""],["0975ab6c652a5f42","2024/07/0c2a1255-1024x683.jpg",""],["5de547b4df1d15bf","2024/07/0c2a1256-1024x683.jpg",""],["38410c3ba8e10185","2024/07/0c2a1246-1024x683.jpg",""],["d5b35908237b2207","2024/07/0c2a1267-1024x683.jpg",""],["42301ebc2f8ae069","2024/07/0c2a1265-1024x683.jpg",""],["05c1247ce966692f","2024/07/0c2a1242-1024x683.jpg",""],["38f4144bc5f410b7","2024/07/0c2a1310-1024x683.jpg",""],["c1374666543e08b1","2024/07/0c2a1316-1024x683.jpg",""],["7a55ca8faf2fe61b","2024/07/0c2a1258-1024x683.jpg",""],["796b4516abd4cd03","2024/07/0c2a1314-1024x683.jpg",""],["fa92a960553fada2","2024/07/0c2a1294-1024x683.jpg",""],["c113a86156de1894","2024/07/0c2a1284-1024x683.jpg",""],["e8ad606d0ed458fc","2024/07/0c2a1289-1024x683.jpg",""],["885a2a791cf29556","2024/07/0c2a1290-1024x683.jpg",""],["7e4effc4586f35c6","2024/07/0c2a1293-1024x683.jpg",""],["c89429c0b830d2e3","2024/07/0c2a1321-1024x683.jpg",""]]},{"id":"fresh-real-04","title":"ЖК «Михайловский парк»","rooms":2,"area":45,"days":40,"price":450000,"sections":["all","new-building","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/2s-kvartira_45m2_ZHK_Mikhaylovskiy_Park_(PIK)Dizayner_sdelala_klientu_remont_i_snyala_kvartiru_sama.mp4","photos":[["fresh-real-04-1-78e2e7505e53","2024/08/dsc_4217-1024x681.jpg","Кухня · ЖК «Михайловский парк»"],["fresh-real-04-2-4b4320510d7d","2024/08/dsc_4281-1024x681.jpg","Спальня · ЖК «Михайловский парк»"],["fresh-real-04-3-7619ca46708b","2024/08/dsc_4224-1024x681.jpg","Гостиная · ЖК «Михайловский парк»"],["fresh-real-04-4-4943bc43fd8e","2024/08/dsc_4286-681x1024.jpg","Ванная комната · ЖК «Михайловский парк»"],["8257a346844c2b1a","2024/08/dsc_4227-1024x681.jpg",""],["01b5478ca83d52bc","2024/08/dsc_4240-1024x681.jpg",""],["151f52616e1c17c5","2024/08/dsc_4247-681x1024.jpg",""],["c739eed7e580caec","2024/08/dsc_4318-681x1024.jpg",""],["6df337b5ae7b8ffe","2024/08/dsc_4264-1024x681.jpg",""],["dd3959cb34be538f","2024/08/dsc_4272-1024x681.jpg",""],["85ff499f6d3e5311","2024/08/dsc_4292-681x1024.jpg",""],["31b76dd44fea8ad9","2024/08/dsc_4304-681x1024.jpg",""],["cd202021de715e2d","2024/08/dsc_4315-681x1024.jpg",""]]},{"id":"fresh-real-05","title":"ЖК «Испанские Кварталы»","rooms":2,"area":44,"days":85,"price":706400,"sections":["all","capital","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Otzyv_o_remonte_kvartiry_44_m2_v_ZHK_Ispanskie_kvartaly.mp4","photos":[["fresh-real-05-1-3ac0a76de2a8","2021/07/3-1-1024x768.jpg","Гостиная · ЖК «Испанские Кварталы»"],["fresh-real-05-2-a78179fa3c16","2021/07/5-1-1024x768.jpg","Спальня · ЖК «Испанские Кварталы»"],["fresh-real-05-3-efd77fdfe57c","2021/07/8-1-1024x768.jpg","Санузел · ЖК «Испанские Кварталы»"],["fresh-real-05-4-e1f798f04839","2021/07/2-1-1024x768.jpg","Обеденная зона · ЖК «Испанские Кварталы»"],["6c7480b93b02bc58","2021/07/1-1-1024x768.jpg",""],["69febc05c6c3335f","2021/07/4-1-1024x768.jpg",""],["95761805b7db13a7","2021/07/6-1-1024x768.jpg",""],["72fa750d4d1c4de7","2021/07/7-1-1024x768.jpg",""],["e305602bef389505","2021/07/9-1-1024x768.jpg",""],["c3abeae7d2c86442","2021/07/10-1-1024x768.jpg",""]]},{"id":"fresh-real-06","title":"ЖК «Джаз»","rooms":1,"area":25,"days":57,"price":580325,"sections":["all","one-room","new-building"],"video":"https://storage.yandexcloud.net/videos-site/ls/Remont_Larsson-komfort_v_studii_25kvm_v_ZHK_Dzhaz._Kak_umestit_vse_zony_v_malenkoy_odnushke.mp4","photos":[["fresh-real-06-1-e6f2a1342f80","2024/03/dsc00033-1024x683.jpg","Гостиная · ЖК «Джаз»"],["fresh-real-06-2-ee7a6a52946c","2024/03/dsc00034-1024x683.jpg","Мини-кухня · ЖК «Джаз»"],["fresh-real-06-3-42c68e16951a","2024/03/dsc09999-1024x683.jpg","Ванная комната · ЖК «Джаз»"],["fresh-real-06-4-72be0e8ac5e1","2024/03/dsc00018-1024x683.jpg","Подсветка стены · ЖК «Джаз»"],["0cf5bfce3e9fbda3","2024/03/dsc00036-1024x683.jpg",""],["00b39b24229ff60e","2024/03/dsc00061-1024x683.jpg",""],["37f65cedb7469d8c","2024/03/dsc00028-1024x683.jpg",""],["4d37d23bddf0b4eb","2024/03/dsc00025-1024x683.jpg",""],["4020c78af8923f60","2024/03/dsc00046-1024x683.jpg",""],["04232a7e4aee3f2d","2024/03/dsc00043-1024x683.jpg",""],["73c5efc7bd74130c","2024/03/dsc00059-1024x683.jpg",""],["e9b1f9558962f9bc","2024/03/dsc00040-1024x683.jpg",""],["c0966833dcda5777","2024/03/dsc00050-1024x683.jpg",""],["713d1afae90a1b53","2024/03/dsc00023-1024x683.jpg",""],["7ad090a2c5513f56","2024/03/dsc09989-1024x683.jpg",""],["8ccb4d35b2cf0de3","2024/03/dsc00015-1024x683.jpg",""],["401672248b1abaa4","2024/03/dsc00014-1024x683.jpg",""],["5c0ffb7f26d754e5","2024/03/dsc00011-1024x683.jpg",""],["1b0d2924cb917475","2024/03/dsc00009-1024x683.jpg",""],["757acee122447d0e","2024/03/dsc00007-1024x683.jpg",""],["f5666bb028b86736","2024/03/dsc00001-1024x683.jpg",""]]},{"id":"fresh-real-07","title":"ул. Лобачевского, 68","rooms":1,"area":33,"days":46,"price":598000,"sections":["all","one-room","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Obzor_remonta_kvartiry_na_ul_Lobachevskogo.mp4","photos":[["fresh-real-07-1-53534f336d14","2022/08/dsc00772-1024x683.jpg","Гостиная · ул. Лобачевского, 68"],["fresh-real-07-2-34dcf1703d76","2022/08/dsc00782-1024x683.jpg","Кухня · ул. Лобачевского, 68"],["fresh-real-07-3-eb5c7b1551c3","2022/08/dsc00805-1024x683.jpg","Спальня · ул. Лобачевского, 68"],["fresh-real-07-4-7c89d49a9853","2022/08/dsc00791-1024x683.jpg","Прихожая · ул. Лобачевского, 68"],["ef27192e943a08c3","2022/08/dsc00762-1024x683.jpg",""],["9f2ecc39b39301ec","2022/08/dsc00780-1024x683.jpg",""],["4fbe3b360f5485e6","2022/08/dsc00786-1024x683.jpg",""],["ae5a91683454b24c","2022/08/dsc00788-1024x683.jpg",""],["2660f5128c886d98","2022/08/dsc00799-1024x683.jpg",""],["afac97fa1d014e7d","2022/08/dsc00813-1024x683.jpg",""]]},{"id":"fresh-real-08","title":"ЖК «Фонвизинский»","rooms":null,"area":42,"days":53,"price":615000,"sections":["all"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Obzor_remonta_kvartiry_v_ZHK_Fonvizinskiy_42_m2.mp4","photos":[["fresh-real-08-1-00e3bfb44844","2022/01/3-5-1024x768.jpg","Кухня с барной стойкой · ЖК «Фонвизинский»"],["fresh-real-08-2-c94e73111144","2022/01/5-4-1024x768.jpg","Гостиная · ЖК «Фонвизинский»"],["fresh-real-08-3-c008d71c450c","2022/01/4-5-1024x768.jpg","Отделка стен · ЖК «Фонвизинский»"],["fresh-real-08-4-61dc9ea6f5af","2022/01/6-4-1024x768.jpg","Душевая · ЖК «Фонвизинский»"],["69e7c4eeefce5e36","2022/01/1-5-1024x768.jpg",""],["bc62c63c6e3b3e5f","2022/01/2-5-1024x768.jpg",""],["5926c5c49c50e2a3","2022/01/7-4-1024x768.jpg",""],["ac44bc00ed84fcad","2022/01/8-4-1024x768.jpg",""],["98c1510fcc09857e","2022/01/9-4-1024x768.jpg",""],["58575aac61ff7dfc","2022/01/10-4-1024x768.jpg",""]]},{"id":"fresh-real-09","title":"ЖК «Андерсен»","rooms":2,"area":64,"days":70,"price":699600,"sections":["all","two-room","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Otzyv_o_remonte_kvartiry_v_ZHK_Andersen.mp4","photos":[["fresh-real-09-1-b0812420a3b2","2022/08/dsc09478-scaled-1-1024x683.jpg","Гостиная · ЖК «Андерсен»"],["fresh-real-09-2-ba080d7c901b","2022/08/dsc09521-1024x683.jpg","Кухня · ЖК «Андерсен»"],["fresh-real-09-3-20d8bfeadf22","2022/08/dsc09495-1024x683.jpg","Спальня · ЖК «Андерсен»"],["fresh-real-09-4-974828d7f207","2022/08/dsc09481-1024x683.jpg","Ванная комната · ЖК «Андерсен»"],["bdeeea978ad3dcd3","2022/08/dsc09473-scaled-1-1024x683.jpg",""],["c655dec2cfe9fb3f","2022/08/dsc09515-1024x683.jpg",""],["a6fe32c54dec0b83","2022/08/dsc09479-1024x683.jpg",""],["403c0747c12991e7","2022/08/dsc09507-1024x683.jpg",""],["7a30330b272fd0b2","2022/08/dsc09487-1024x683.jpg",""]]},{"id":"fresh-real-10","title":"м. «Фрунзенская»","rooms":2,"area":53,"days":97,"price":715500,"sections":["all","secondary","capital","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Dizayn_i_remont_kvartiry_v_Khamovnikakh_Kak_rasshiritsanuzel_v_sovetskoy_kirpichnoy_vtorichke.mp4","photos":[["fresh-real-10-1-1fba45743f0d","2020/09/3-1-1024x768.jpg","Гостиная · м. «Фрунзенская»"],["fresh-real-10-2-a163a6b34bbc","2020/09/2-1-1024x768.jpg","Спальня · м. «Фрунзенская»"],["fresh-real-10-3-7da5bb2c7a0f","2020/09/6-1-1024x768.jpg","Кухня · м. «Фрунзенская»"],["fresh-real-10-4-056f6da04c36","2020/09/4-1-1024x768.jpg","Обеденная зона · м. «Фрунзенская»"],["7800a2352e433c28","2020/09/1-1-1024x768.jpg",""],["8bdf66b1fa32ad83","2020/09/5-1-1024x768.jpg",""],["be743dac894a1c96","2020/09/7-1-1024x768.jpg",""],["f7d8d1de0b1123d8","2020/09/9-1-1024x768.jpg",""],["71efe12d71edbc1c","2020/09/10-1-1024x768.jpg",""],["bf26fe707b2f3992","2020/09/8-1-1024x768.jpg",""]]},{"id":"fresh-real-11","title":"г. Дзержинский","rooms":2,"area":55,"days":78,"price":738375,"sections":["all","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_otzyv_o_remonte_v_Dzerzhinskom.mp4","photos":[["fresh-real-11-1-1e95f846c852","2020/09/10-5-1024x768.jpg","Кухня · г. Дзержинский"],["fresh-real-11-2-8c22706f1f2f","2020/09/8-5-1024x768.jpg","Жилая комната · г. Дзержинский"],["fresh-real-11-3-4ce92cfe7e3f","2020/09/9-5-1024x768.jpg","Прихожая · г. Дзержинский"],["fresh-real-11-4-adffa7028a70","2020/09/7-5-1024x768.jpg","Ванная комната · г. Дзержинский"],["72213805c0914d80","2020/09/1-5-1024x768.jpg",""],["cfcc2081ba41ec03","2020/09/2-5-1024x768.jpg",""],["de6af34037389dac","2020/09/3-5-1024x768.jpg",""],["c9d9cc5e8908a33c","2020/09/4-5-1024x768.jpg",""],["76388f369cfdd20b","2020/09/5-5-1024x768.jpg",""],["bd3dbf53c456278e","2020/09/6-5-1024x768.jpg",""]]},{"id":"fresh-real-12","title":"пос. Коммунарка","rooms":2,"area":54,"days":54,"price":740934,"sections":["all","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_otzyv_i_obzor_remonta_dvushki_54kvm_v_Kommunarke_po_dizayn-proektu.mp4","photos":[["fresh-real-12-1-c8b1fa167b46","2020/09/dsc01148-1024x683.jpg","Кухня · пос. Коммунарка"],["fresh-real-12-2-f10adae92ac2","2020/09/6-2-1024x768.jpg","Коридор · пос. Коммунарка"],["fresh-real-12-3-16460d8d55ea","2020/09/dsc01060-1024x683.jpg","Зона отдыха · пос. Коммунарка"],["fresh-real-12-4-e5d4e6d717f6","2020/09/dsc01081-1024x683.jpg","Прихожая · пос. Коммунарка"],["0f10ea948198daab","2020/09/1-2-1024x768.jpg",""],["8eda240d8dbe0ebc","2020/09/2-2-1024x768.jpg",""],["ec3348ff41fd4a81","2020/09/3-2-1024x768.jpg",""],["6d11f89da2b72cc2","2020/09/4-2-1024x768.jpg",""],["97f83d8d4f8bf96b","2020/09/5-2-1024x768.jpg",""],["6383e8fde3462f4e","2020/09/7-2-1024x768.jpg",""],["46b4c761ceb5408f","2020/09/8-2-1024x768.jpg",""],["3eb4a5c4a8f3f6e8","2020/09/9-2-1024x768.jpg",""],["58abafda223a8fe0","2020/09/10-2-1024x768.jpg",""],["2bb9f4d14c26ff80","2020/09/dsc00994-1024x683.jpg",""],["946354f6fbfd6d1c","2020/09/dsc00984-1024x683.jpg",""],["8a1d7bbe0314b6b1","2020/09/dsc00998-1024x683.jpg",""],["4065e65adc33c0ea","2020/09/dsc01015-1024x683.jpg",""],["c56a1ab625a9e3f6","2020/09/dsc01024-1024x683.jpg",""],["69cc46ff94fa0cac","2020/09/dsc01041-1024x683.jpg",""],["689949feac17887a","2020/09/dsc01049-1024x683.jpg",""],["96030da471b27021","2020/09/dsc01063-1024x683.jpg",""],["d9ea79774a80446d","2020/09/dsc01075-1024x683.jpg",""],["1f6656a957609a92","2020/09/dsc00991-1024x683.jpg",""],["f80483c519aa18d8","2020/09/dsc01186-1024x683.jpg",""],["43d0df2fb1db6b55","2020/09/dsc01176_1-1024x683.jpg",""],["3872d440b083ac54","2020/09/dsc01168-1024x683.jpg",""],["4904886b1f9325e8","2020/09/dsc01163-1024x683.jpg",""],["d5d15aa0dcd7ae03","2020/09/dsc01159-1024x683.jpg",""],["7071ca89ea76890d","2020/09/dsc01151-1024x683.jpg",""],["fabaa49b21a43220","2020/09/dsc01136-1024x683.jpg",""],["847a9c7b3861f035","2020/09/dsc01131-1024x683.jpg",""],["1a856fbcdecdaeba","2020/09/dsc01094-1024x683.jpg",""],["8efa57383b87b09f","2020/09/dsc01090-1024x683.jpg",""]]},{"id":"fresh-real-13","title":"ул. Липовый Парк","rooms":2,"area":55,"days":61,"price":802600,"sections":["all","two-room","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Otzyv_o_remonte_kvartiry_na_ul.Lipovyy_park.mp4","photos":[["fresh-real-13-1-32feebd9a040","2021/12/2-2.jpg","Жилая комната · ул. Липовый Парк"],["fresh-real-13-2-b3599f9ed587","2021/12/4-2.jpg","Ванная комната · ул. Липовый Парк"],["fresh-real-13-3-5045a1a9c0f6","2021/12/3-2.jpg","Отделка комнаты · ул. Липовый Парк"],["fresh-real-13-4-da36d2fb59d4","2021/12/9-2.jpg","Коридор · ул. Липовый Парк"],["674fbf6a638a17f2","2021/12/1-2.jpg",""],["fba72fdf46987265","2021/12/5-2.jpg",""],["c6f04cb9039b4eb3","2021/12/6-2.jpg",""],["fa842a6a3d098036","2021/12/7-2.jpg",""],["ebbc9fa29e24b395","2021/12/8-2.jpg",""],["515724acc212a778","2021/12/10-2.jpg",""]]},{"id":"fresh-real-14","title":"ЖК «Парк Легенд»","rooms":1,"area":40,"days":48,"price":803200,"sections":["all","one-room","design","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Dizaynerskiy_LOFT_remont_v_kvartire-apartamentakh_ZHK_Park_Legend._Remont_novostroyki_s_Larsson.mp4","photos":[["fresh-real-14-1-221a999391a5","2022/08/dsc09641-1024x683.jpg","Кухня в стиле лофт · ЖК «Парк Легенд»"],["fresh-real-14-2-9d1f5b945490","2022/08/dsc09645-1024x683.jpg","Общая зона · ЖК «Парк Легенд»"],["fresh-real-14-3-7c96b144e9db","2022/08/dsc09684-1024x683.jpg.jpg","Ванная комната · ЖК «Парк Легенд»"],["fresh-real-14-4-bac8c14491b6","2022/08/dsc09673-1024x683.jpg","Комната с панорамным окном · ЖК «Парк Легенд»"],["d1a478bcfd818f6b","2022/08/dsc09658-1024x683.jpg",""],["788c709557143d4e","2022/08/dsc09643-1024x683.jpg",""],["dcb3aef6a6a865a8","2022/08/dsc09676-1024x683.jpg",""],["a41fb9fce00ceedc","2022/08/dsc09679-1024x683.jpg",""],["12aec532ba0807a7","2022/08/dsc09667-1024x683.jpg",""]]},{"id":"fresh-real-15","title":"ЖК «LIFE Ботанический Сад»","rooms":2,"area":55,"days":63,"price":887500,"sections":["all","capital","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_otzyv_o_remonte_v_ZHK_LIFE-Botanicheskiy_sad.mp4","photos":[["fresh-real-15-1-0b4fe01a1a37","2021/02/7-1024x768.jpg","Ванная комната · ЖК «LIFE Ботанический Сад»"],["fresh-real-15-2-af932101d75e","2021/02/8-1024x768.jpg","Коридор · ЖК «LIFE Ботанический Сад»"],["fresh-real-15-3-d8b38af3a16f","2021/02/5-1024x768.jpg","Жилая комната · ЖК «LIFE Ботанический Сад»"],["fresh-real-15-4-b3e29cf9a8ea","2021/02/3-1024x768.jpg","Зона кухни · ЖК «LIFE Ботанический Сад»"],["a00b2b5ee9209419","2021/02/1-1024x768.jpg",""],["9e8d6c26fbdd9af5","2021/02/2-1024x768.jpg",""],["4aae4de96ab8dd82","2021/02/4-1024x768.jpg",""],["63cdddb3d9a3e7a9","2021/02/6-1024x768.jpg",""],["8abc3783e3b34f83","2021/02/9-1024x768.jpg",""],["334bc7a63fa2aedf","2021/02/10-1024x768.jpg",""]]},{"id":"fresh-real-16","title":"ЖК «Discovery»","rooms":3,"area":78,"days":65,"price":911000,"sections":["all","three-room","design","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Obzor_remonta_kvartiry_v_ZHK_Discovery_78_m2.mp4","photos":[["fresh-real-16-1-461a0123d6c0","2022/01/8-3-1024x768.jpg","Кухонная зона · ЖК «Discovery»"],["fresh-real-16-2-5ced2312d1c0","2022/01/4-4-1024x768.jpg","Комната с эркером · ЖК «Discovery»"],["fresh-real-16-3-9368cc6208e0","2022/01/10-3-1024x768.jpg","Санузел · ЖК «Discovery»"],["fresh-real-16-4-48f06cd8e4a3","2022/01/2-4-1024x768.jpg","Жилая комната · ЖК «Discovery»"],["2c5e96d55b8eb745","2022/01/1-4-1024x768.jpg",""],["35bbe61e5030a297","2022/01/3-4-1024x768.jpg",""],["38a39f0115ad914a","2022/01/5-3-1024x768.jpg",""],["0ed905513f37920c","2022/01/6-3-1024x768.jpg",""],["f5020ac8dfb1ee87","2022/01/7-3-1024x768.jpg",""],["2dd0b01c8626b49c","2022/01/9-3-1024x768.jpg",""]]},{"id":"fresh-real-17","title":"проезд Шокальского","rooms":3,"area":78,"days":139,"price":930560,"sections":["all","three-room","design","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Obzor_remonta_po_dizayn-proektu_kvartiry_78_m2_v_P-44t.mp4","photos":[["fresh-real-17-1-0402828b3bd6","2021/05/2-1-1024x768.jpg","Жилая комната · проезд Шокальского"],["fresh-real-17-2-f0dc1f8f31dc","2021/05/6-1-1024x768.jpg","Отделка стен · проезд Шокальского"],["fresh-real-17-3-ecb21854da2d","2021/05/10-1-1024x768.jpg","Душевая · проезд Шокальского"],["fresh-real-17-4-4c2044f09bf9","2021/05/7-1-1024x768.jpg","Межкомнатные двери · проезд Шокальского"],["d52efc2339ebdd5d","2021/05/1-1-1024x768.jpg",""],["68b17af03c2eaa6a","2021/05/3-1-1024x768.jpg",""],["ba2da0485e6353e0","2021/05/4-1-1024x768.jpg",""],["128f89e5f97d8293","2021/05/5-1-1024x768.jpg",""],["b0bf35cd0204d23c","2021/05/8-1-1024x768.jpg",""],["2c2c56d9fd3d4aa2","2021/05/9-1-1024x768.jpg",""]]},{"id":"fresh-real-18","title":"ЖК «Люберецкий»","rooms":1,"area":58,"days":60,"price":965020,"sections":["all","one-room","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_obzor_remonta_v_ZHK_Lyubereckiy.mp4","photos":[["fresh-real-18-1-9b9d5042da39","2020/09/2-4-1024x768.jpg","Кухня · ЖК «Люберецкий»"],["fresh-real-18-2-0c5671694d37","2020/09/5-4-1024x768.jpg","Спальня · ЖК «Люберецкий»"],["fresh-real-18-3-2d489659d18b","2020/09/10-4-1024x768.jpg","Ванная комната · ЖК «Люберецкий»"],["fresh-real-18-4-d9508af57bc9","2020/09/7-4-1024x768.jpg","Прихожая · ЖК «Люберецкий»"],["1c24b1ffe6dd0170","2020/09/1-4-1024x768.jpg",""],["a959afebb0c1205c","2020/09/3-4-1024x768.jpg",""],["d03b62d24798b4b6","2020/09/4-4-1024x768.jpg",""],["eca0b96330775083","2020/09/6-4-1024x768.jpg",""],["6888afc9a90a4674","2020/09/9-4-1024x768.jpg",""],["33c79d0b509ee373","2020/09/8-4-1024x768.jpg",""]]},{"id":"fresh-real-19","title":"Апартаменты на Нижегородской","rooms":2,"area":40,"days":99,"price":1020000,"sections":["all","new-building","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Adaptirovali_odnushku_40kvm_v_apartamentakh_dlya_molodoy_devushki.Remont_i_dizayn-proekt_Larsson.mp4","photos":[["fresh-real-19-1-0fecc27a5c3a","2024/05/dsc03112-1024x683.jpg","Кухонная зона · Апартаменты на Нижегородской"],["fresh-real-19-2-e7bf58473972","2024/05/dsc03107-1024x683.jpg","Гостиная · Апартаменты на Нижегородской"],["fresh-real-19-3-5963ec238bef","2024/05/dsc03096-1024x683.jpg","Спальня · Апартаменты на Нижегородской"],["fresh-real-19-4-7da8526f49cb","2024/05/dsc03073-1024x683.jpg","Ванная комната · Апартаменты на Нижегородской"],["bbe80ed7cf26895c","2024/05/dsc03118-1024x683.jpg",""],["4e1c197d7e722148","2024/05/dsc03117-1024x683.jpg",""],["132ed9e11af7317c","2024/05/dsc03116-1024x683.jpg",""],["90d9e534877cee46","2024/05/dsc03106-1024x683.jpg",""],["919cd7315f498571","2024/05/dsc03085-1024x683.jpg",""],["60d0a5de75e8ffc5","2024/05/dsc03084-1024x683.jpg",""],["604c5ee097905351","2024/05/dsc03081-1024x683.jpg",""],["334f09173b586c1e","2024/05/dsc03079-1024x683.jpg",""],["0835eec98986acaa","2024/05/dsc03075-1024x683.jpg",""],["ddb72bb72d9b945e","2024/05/dsc03074-1024x683.jpg",""]]},{"id":"fresh-real-20","title":"ЖК «Мишино»","rooms":3,"area":90,"days":165,"price":1129590,"sections":["all","design","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_obzor_dizaynerskogo_remonta_v_ZHK_Mishino_90_kvm.mp4","photos":[["fresh-real-20-1-3438248b5106","2021/02/7-1-1024x768.jpg","Жилая комната · ЖК «Мишино»"],["fresh-real-20-2-b7c9acf4f765","2021/02/1-1-1024x768.jpg","Акцентная стена · ЖК «Мишино»"],["fresh-real-20-3-59e40117fad8","2021/02/9-1-1024x768.jpg","Душевая · ЖК «Мишино»"],["fresh-real-20-4-a26754be2ade","2021/02/10-1-1024x768.jpg","Прихожая · ЖК «Мишино»"],["e72160cc9c3caffd","2021/02/5-1-1024x768.jpg",""],["8b0b80b852f7b7a8","2021/02/8-1-1024x768.jpg",""],["aeb99976e394193f","2021/02/2-1-1024x768.jpg",""],["4771b98d5faaec7d","2021/02/3-1-1024x768.jpg",""],["3ce2c8e2e20b9615","2021/02/6-1-1024x768.jpg",""],["7952e049b282c69e","2021/02/4-1-1024x768.jpg",""]]},{"id":"fresh-real-21","title":"ЖК «Discovery Park»","rooms":2,"area":50,"days":68,"price":1158800,"sections":["all","materials","capital","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Otzyv_o_remonte_kvartiry_50_kvmv_ZHK_Discovery_Park.mp4","photos":[["fresh-real-21-1-3f11d6750c4d","2021/12/3-1.jpg","Спальня · ЖК «Discovery Park»"],["fresh-real-21-2-a7a2ba65bd45","2021/12/4-1.jpg","Кухня · ЖК «Discovery Park»"],["fresh-real-21-3-ff54025d3d46","2021/12/7-1.jpg","Детская · ЖК «Discovery Park»"],["fresh-real-21-4-b4db02de370d","2021/12/9-1.jpg","Ванная комната · ЖК «Discovery Park»"],["23a92a00ca6d05ee","2021/12/1-1.jpg",""],["4e0bdae6e7a74730","2021/12/2-1.jpg",""],["3689cefa4189e8f0","2021/12/5-1.jpg",""],["2a0ab9c221b5e7dc","2021/12/6-1.jpg",""],["c741cc483e3ce839","2021/12/8-1.jpg",""],["f810d3dc7cf00961","2021/12/10-1.jpg",""]]},{"id":"fresh-real-22","title":"ЖК «Нормандия»","rooms":3,"area":70,"days":137,"price":1173700,"sections":["all","design","three-room"],"video":null,"photos":[["fresh-real-22-1-cf4ab8032870","2021/06/1-1024x768.jpg","Кухня · ЖК «Нормандия»"],["fresh-real-22-2-df8173698e91","2021/06/6-1024x768.jpg","Ванная комната · ЖК «Нормандия»"],["fresh-real-22-3-a2239081ec48","2021/06/5-1024x768.jpg","Прихожая · ЖК «Нормандия»"],["fresh-real-22-4-f2b9e4a2789b","2021/06/10-1024x768.jpg","Стык напольных покрытий · ЖК «Нормандия»"],["c26c30f643ce214a","2021/06/2-1024x768.jpg",""],["2becc73730ee79f7","2021/06/3-1024x768.jpg",""],["58e10d7db873ebeb","2021/06/4-1024x768.jpg",""],["39eeb9eef3070f2b","2021/06/7-1024x768.jpg",""],["f5a8825d5665fc40","2021/06/8-1024x768.jpg",""],["e784fba10f9fc130","2021/06/9-1024x768.jpg",""]]},{"id":"fresh-real-23","title":"Ремонт вторичной квартиры в Москве","rooms":3,"area":64,"days":100,"price":1208000,"sections":["all","secondary","capital","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/GLYANTSEVYY_LOFT_S_DZHAKUZi_Evrodvushka_64_kv.m.iz_vtorichki-remont_s_Larsson_po_dizayn-proektu.mp4","photos":[["fresh-real-23-1-b36ca3e66da9","2024/04/dsc04093-1024x683.jpg","Кухня со столовой · Ремонт вторичной квартиры в Москве"],["fresh-real-23-2-5bcd593d3890","2024/04/dsc04100-1024x683.jpg","Зона отдыха · Ремонт вторичной квартиры в Москве"],["fresh-real-23-3-0950bd4ce51c","2024/04/dsc04131-1024x683.jpg","Спальня · Ремонт вторичной квартиры в Москве"],["fresh-real-23-4-560f35f6ba28","2024/04/dsc04117-1024x683.jpg","Коридор · Ремонт вторичной квартиры в Москве"],["cb1bdf1f9f9885c9","2024/04/dsc04085-1024x683.jpg",""],["bd150fedd110a77e","2024/04/dsc04103-1024x683.jpg",""],["c64b3bc9173af1ff","2024/04/dsc04089-1024x683.jpg",""],["f778500868a87d18","2024/04/dsc04096-1024x683.jpg",""],["a0f618f61dfe3650","2024/04/dsc04109-683x1024.jpg",""],["7c8a400a9332f5e1","2024/04/dsc04119-1024x683.jpg",""],["dfce4e1cb3137aa0","2024/04/dsc04120-683x1024.jpg",""],["af178f2fe6b2a1af","2024/04/dsc04140-1024x683.jpg",""]]},{"id":"fresh-real-24","title":"ЖК «ЛОФТ на Волоколамском шоссе»","rooms":1,"area":24,"days":73,"price":1220000,"sections":["all","one-room","new-building"],"video":"https://storage.yandexcloud.net/videos-site/ls/STUDIYA_ZHK_LOFT_Volokolamka.mp4","photos":[["fresh-real-24-1-3b06533b9871","2024/11/dsc06164-1024x683.jpg","Жилая комната · ЖК «ЛОФТ на Волоколамском шоссе»"],["fresh-real-24-2-cfbc2227861a","2024/11/dsc06195-1024x683.jpg","Кухня · ЖК «ЛОФТ на Волоколамском шоссе»"],["fresh-real-24-3-f62998f5019e","2024/11/dsc06169-1024x683.jpg","Обеденная зона · ЖК «ЛОФТ на Волоколамском шоссе»"],["fresh-real-24-4-28947da2c681","2024/11/dsc06187-1024x683.jpg","Ванная комната · ЖК «ЛОФТ на Волоколамском шоссе»"],["9f621f8e1ce62abf","2024/11/dsc06163-1-1024x683.jpg",""],["094a960c2449c0cb","2024/11/dsc06172-1024x683.jpg",""],["6aa1d6a9daa97fe7","2024/11/dsc06176-1024x683.jpg",""],["aaf17518321ab887","2024/11/dsc06174-1024x683.jpg",""],["b4bae72f5e96300e","2024/11/dsc06167-1024x683.jpg",""],["0507e8202c28ff74","2024/11/dsc06179-683x1024.jpg",""],["eaaf6794558837bb","2024/11/dsc06181-683x1024.jpg",""],["b77e2ab90a239b4f","2024/11/dsc06182-1024x683.jpg",""],["9e50f892a86438fd","2024/11/dsc06184-683x1024.jpg",""],["7a0e9fda72f4b624","2024/11/dsc06189-683x1024.jpg",""],["c97b3b4e2be0dcc7","2024/11/dsc06191-683x1024.jpg",""],["5a8d6d9cecf2ad73","2024/11/dsc06193-1024x683.jpg",""],["67a9dc50d9a4896a","2024/11/dsc06201-1024x683.jpg",""]]},{"id":"fresh-real-25","title":"ул. Люсиновская","rooms":3,"area":74,"days":197,"price":1245000,"sections":["all","materials","secondary","design","capital","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Lyusinovskaya_74kv.mp4","photos":[["fresh-real-25-1-572c1d155ded","2024/07/dsc04199-1024x683.jpg","Кухня · ул. Люсиновская"],["fresh-real-25-2-8b46ac681761","2024/07/dsc04211-1024x683.jpg","Ванная комната · ул. Люсиновская"],["fresh-real-25-3-e50070ecd223","2024/07/dsc04191-1024x683.jpg","Прихожая · ул. Люсиновская"],["fresh-real-25-4-f6f8cd3b0e5f","2024/07/dsc04204-1024x683.jpg","Кухонный фартук · ул. Люсиновская"],["bfbf868898c11006","2024/07/dsc04174-1024x683.jpg",""],["3027973e278f9747","2024/07/dsc04176-683x1024.jpg",""],["f5cafaca35211921","2024/07/dsc04177-683x1024.jpg",""],["b009ac74d876fd68","2024/07/dsc04178-1024x683.jpg",""],["4faf757e30042491","2024/07/dsc04183-683x1024.jpg",""],["90b200ccd02885c8","2024/07/dsc04186-1024x683.jpg",""],["f0690f5fd04a382d","2024/07/dsc04188-1024x683.jpg",""],["bbe3919d9680e423","2024/07/dsc04196-1024x683.jpg",""],["c6ac6ab707ff22c7","2024/07/dsc04197-1024x683.jpg",""],["2dc236783da1b29e","2024/07/dsc04201-1024x683.jpg",""],["e4ace393019b0c52","2024/07/dsc04203-1024x683.jpg",""],["13ede4d5b2ca22e2","2024/07/dsc04207-1024x683.jpg",""],["21eeb03bac5127ac","2024/07/dsc04209-1024x683.jpg",""],["17e7cf1edc022f58","2024/07/dsc04213-1024x683.jpg",""],["e648bde90705d131","2024/07/dsc04215-1024x683.jpg",""],["c32641e15651c6a6","2024/07/dsc04217-1024x683.jpg",""],["a99d0c3881783c6f","2024/07/dsc04220-1024x683.jpg",""],["e220778674f31317","2024/07/dsc04222-1024x683.jpg",""],["5f07d2889b835fde","2024/07/dsc04224-1024x683.jpg",""],["5262398c4899d8c9","2024/07/dsc04227-1024x683.jpg",""],["99b9056561def238","2024/07/dsc04228-1024x683.jpg",""],["bb23ddab5f0460a7","2024/07/dsc04230-1024x683.jpg",""],["86b43735aee654ff","2024/07/dsc04232-1024x683.jpg",""],["3b39d770593a3ce8","2024/07/dsc04233-1024x683.jpg",""],["537f6dea2d661485","2024/07/dsc04234-1024x683.jpg",""]]},{"id":"fresh-real-26","title":"ЖК «Маяковский»","rooms":3,"area":85,"days":137,"price":1298750,"sections":["all","capital","materials","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Remont_kvartiry_v_ZHK_Mayakovskiy_ot_kompanii_Larsson._Chast_3._Oknchanie_remonta_i_otzyv_klienta.mp4","photos":[["fresh-real-26-1-58771d08439d","2020/09/10-6-1024x768.jpg","Кухня · ЖК «Маяковский»"],["fresh-real-26-2-7b1c5d6576ce","2020/09/7-6-1024x768.jpg","Рабочее место · ЖК «Маяковский»"],["fresh-real-26-3-5f3f70e9c8af","2020/09/1-7-1024x768.jpg","Спальня · ЖК «Маяковский»"],["fresh-real-26-4-d96ac452c990","2020/09/6-7-1024x768.jpg","Ванная комната · ЖК «Маяковский»"],["1f929262af37acef","2020/09/8-6-1024x768.jpg",""],["a9889c55b4719113","2020/09/9-6-1024x768.jpg",""],["b5988d7452cbd6d2","2020/09/3-7-1024x768.jpg",""],["3aa8f2c67604c06e","2020/09/4-7-1024x768.jpg",""],["cbd9871d0e354c0e","2020/09/5-7-1024x768.jpg",""],["7f65387ccee35a5f","2020/09/2-7-1024x768.jpg",""]]},{"id":"fresh-real-27","title":"ЖК «ФоРест»","rooms":3,"area":64,"days":97,"price":1344500,"sections":["all","new-building","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Remont_trekhkomnatnoy_kvartiry_v_sovremennom_stile_pod_klyuch_ot_Larsson._Universalnyy_legkiy_dizayn.mp4","photos":[["fresh-real-27-1-2c241acb7492","2024/04/dsc02668-1024x683.jpg","Кухня · ЖК «ФоРест»"],["fresh-real-27-2-3fb8b764693d","2024/04/dsc02645-1024x683.jpg","Спальня · ЖК «ФоРест»"],["fresh-real-27-3-a126ba0d6791","2024/04/dsc02679-1024x683.jpg","Ванная комната · ЖК «ФоРест»"],["fresh-real-27-4-232a636c23fa","2024/04/dsc02686-1024x683.jpg","Кабинет · ЖК «ФоРест»"],["20d1672d139e5f60","2024/04/dsc02644-1024x683.jpg",""],["07966561a2bdc521","2024/04/dsc02647-1024x683.jpg",""],["20fbdae4a1c45ff4","2024/04/dsc05211-1024x683.jpg",""],["d52cf220873ad7fd","2024/04/dsc02650-1024x683.jpg",""],["1648cc0c81aec72a","2024/04/dsc02665-1024x683.jpg",""],["8954314b4b3ae390","2024/04/dsc02691-1024x683.jpg",""],["6bc6f4f49b6beea6","2024/04/dsc02698-1024x683.jpg",""],["4f2b88043b7c4e13","2024/04/dsc02694-1024x683.jpg",""],["2bf44ba6a8f1a7d0","2024/04/dsc02675-1024x683.jpg",""],["ef7905a425baf8eb","2024/04/dsc02674-1024x683.jpg",""]]},{"id":"fresh-real-28","title":"ЖК «Царская Площадь»","rooms":2,"area":70,"days":167,"price":1405140,"sections":["all","capital","two-room","design"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Otzyv_o_dizaynerskom_remonte_kvartiry_70_m2_v_ZHK_TSarskaya_ploshchad.mp4","photos":[["fresh-real-28-1-ba6f46e495ae","2021/07/4-1024x768.jpg","Гостиная · ЖК «Царская Площадь»"],["fresh-real-28-2-cd87e05955c5","2021/07/3-1024x768.jpg","Отделка стен · ЖК «Царская Площадь»"],["fresh-real-28-3-a029ece8dfb5","2021/07/9-1024x768.jpg","Ванная комната · ЖК «Царская Площадь»"],["fresh-real-28-4-90b0ff501715","2021/07/10-1024x768.jpg","Жилая комната · ЖК «Царская Площадь»"],["dc7d24e9921e745d","2021/07/1-1024x768.jpg",""],["2bf44ff1ac5bea04","2021/07/2-1024x768.jpg",""],["83dfd6a46d104aad","2021/07/5-1024x768.jpg",""],["4c7ed68bba378bd9","2021/07/6-1024x768.jpg",""],["19c53a0fd19b013d","2021/07/7-1024x768.jpg",""],["c955f500e06a7cf1","2021/07/8-1024x768.jpg",""]]},{"id":"fresh-real-29","title":"Евродвушка в новостройке","rooms":2,"area":48,"days":85,"price":1487100,"sections":["all","new-building","two-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Evrodvushka_48kvm_5_universalnykh_resheniy_dlya_remonta_kvartiry.Remont_novostroyki_s_Larsson.mp4","photos":[["fresh-real-29-1-f4280f4a052c","2024/04/dsc03862-1024x683.jpg","Кухня-гостиная · Евродвушка в новостройке"],["fresh-real-29-2-84044da46e7a","2024/04/dsc03888-1024x683.jpg","Кухонная зона · Евродвушка в новостройке"],["fresh-real-29-3-32b6c624530f","2024/04/dsc03946-1024x683.jpg","Спальня · Евродвушка в новостройке"],["fresh-real-29-4-5442b134d932","2024/04/dsc03861-1024x683.jpg","Зона отдыха · Евродвушка в новостройке"],["f1b3d7adc37013b8","2024/04/dsc03860-1024x683.jpg",""],["b82fb24787fe1cd5","2024/04/dsc03866-1024x683.jpg",""],["6c51a8aa446f4c85","2024/04/dsc03872-1024x683.jpg",""],["384d53f0a5ab2729","2024/04/dsc03879-1024x683.jpg",""],["3c2a54609f9ebffd","2024/04/dsc03882-1024x683.jpg",""],["50f26d808a2c6ef6","2024/04/dsc03891-1024x683.jpg",""],["1140689c3dbda57b","2024/04/dsc03895-1024x683.jpg",""],["45ed919c42ffc254","2024/04/dsc03900-1024x683.jpg",""],["cb814b695ee00d01","2024/04/dsc03905-1024x683.jpg",""],["021131490d1ffcdc","2024/04/dsc03906-1024x683.jpg",""],["8e11909d673c013f","2024/04/dsc03922-683x1024.jpg",""],["7a8a17385d617515","2024/04/dsc03931-683x1024.jpg",""],["bcec00315d6450aa","2024/04/dsc03942-683x1024.jpg",""],["fdca371b264e075c","2024/04/dsc03955-1024x683.jpg",""],["87874933bb4cce94","2024/04/dsc03953-1024x683.jpg",""],["30a5eac2e07ec053","2024/04/dsc03950-1024x683.jpg",""],["78c3c733da6e75b5","2024/04/dsc03912-1024x683.jpg",""],["b71f39756630c6f5","2024/04/dsc03909-1024x683.jpg",""],["bc6245a8dc58e00d","2024/04/dsc03875-1024x683.jpg",""],["3870a1e6f834e5fd","2024/04/dsc03868-1024x683.jpg",""],["e25d924b8dbe7592","2024/04/dsc03865-1024x683.jpg",""]]},{"id":"fresh-real-30","title":"Кронштадтский бульвар","rooms":3,"area":70,"days":73,"price":1549000,"sections":["all","capital","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Obzor_remonta_kvartiry_na_Kronstadskom_bulvare.mp4","photos":[["fresh-real-30-1-c16c121dde7a","2022/08/dsc08796-1024x683.jpg","Гостиная · Кронштадтский бульвар"],["fresh-real-30-2-f315a7b8bd08","2022/08/dsc08808-1024x683.jpg","Кухня · Кронштадтский бульвар"],["fresh-real-30-3-e7dd22f215a5","2022/08/dsc08867-1024x683.jpg","Спальня · Кронштадтский бульвар"],["fresh-real-30-4-11a615055a76","2022/08/dsc08853-1024x683.jpg","Ванная комната · Кронштадтский бульвар"],["3430d6de8336c059","2022/08/dsc08792-1024x683.jpg",""],["8902041f304cf55e","2022/08/dsc08811-1024x683.jpg",""],["45256cb2725942dd","2022/08/dsc08817-1024x683.jpg",""],["7fde49174fc7b771","2022/08/dsc08884-1024x683.jpg",""],["86d3d99676c3739a","2022/08/dsc08831-1024x683.jpg",""],["aa82ff92cd021cd0","2022/08/dsc08882-1024x683.jpg",""]]},{"id":"fresh-real-31","title":"Двухкомнатная квартира в новостройке","rooms":2,"area":50,"days":95,"price":1605000,"sections":["all","new-building","two-room"],"video":null,"photos":[["fresh-real-31-1-40e523556335","2024/04/dsc04073-1024x683.jpg","Кухня · Двухкомнатная квартира в новостройке"],["fresh-real-31-2-54e7e816a88f","2024/04/dsc04048-1024x683.jpg","Гостиная · Двухкомнатная квартира в новостройке"],["fresh-real-31-3-b482710f4700","2024/04/dsc03997-1024x683.jpg","Спальня · Двухкомнатная квартира в новостройке"],["fresh-real-31-4-6fa54f616256","2024/04/dsc03973-1024x683.jpg","Ванная комната · Двухкомнатная квартира в новостройке"],["2890b6ea2a8e36d3","2024/04/dsc04022-1-1024x683.jpg",""],["4685e2606fba7451","2024/04/dsc04034-683x1024.jpg",""],["a8a7ba26204f3731","2024/04/dsc04026-1024x683.jpg",""],["99f975d91df93df1","2024/04/dsc04077-1024x683.jpg",""],["79debd5cfa5c5377","2024/04/dsc04045-1024x683.jpg",""],["271ab54a66af65a1","2024/04/dsc04013-1-1024x683.jpg",""],["54f89f4c18d03f36","2024/04/dsc04014-1024x683.jpg",""],["54b97f4358f9ed5a","2024/04/dsc04002-1024x683.jpg",""],["3ce3c4dc7607836a","2024/04/dsc04020-683x1024.jpg",""],["18d927d44a13a9ff","2024/04/dsc04080-1024x683.jpg",""],["1a2690954f71768c","2024/04/dsc04057-683x1024.jpg",""],["36880cd370c27dfd","2024/04/dsc03991-683x1024.jpg",""],["a2efbc8cb15b9d3d","2024/04/dsc03977-1024x683.jpg",""],["53cc2832571876cc","2024/04/dsc03972-1024x683.jpg",""]]},{"id":"fresh-real-32","title":"Северное Чертаново","rooms":3,"area":73,"days":240,"price":1785000,"sections":["all","secondary","design","capital","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Skandinavskaia_treshka_73m_kapitalnyi_remont_kvartiry_v_panelke_v_Severnom_Chertanovo_ot_Larsson.mp4","photos":[["fresh-real-32-1-7f916c1fd6fa","2024/07/dsc04958-1024x683.jpg","Гостиная · Северное Чертаново"],["fresh-real-32-2-fc4874de45f8","2024/07/dsc04999-1024x683.jpg","Столовая · Северное Чертаново"],["fresh-real-32-3-090b553ce692","2024/07/dsc04975-1024x683.jpg","Детская · Северное Чертаново"],["fresh-real-32-4-392de4b0952b","2024/07/dsc04937-1024x683.jpg","Прихожая · Северное Чертаново"],["b990cecbe1c1ce00","2024/07/dsc04948-1024x683.jpg",""],["333417803041db0f","2024/07/dsc04934-1024x683.jpg",""],["b0a654f83a518061","2024/07/dsc04956-1024x683.jpg",""],["9209824dddaabff3","2024/07/dsc04952-1024x683.jpg",""],["acbb6cfe3d3c79f7","2024/07/dsc04950-1024x683.jpg",""],["8395d6dbbca5c2f8","2024/07/dsc04939-683x1024.jpg",""],["577aaf60413d6b9b","2024/07/dsc04940-1024x683.jpg",""],["45bbceae526d400a","2024/07/dsc04941-1024x683.jpg",""],["141f0feeab3c7e88","2024/07/dsc04943-1024x683.jpg",""],["2441764feb919d31","2024/07/dsc04944-683x1024.jpg",""],["04119bdddc7d3260","2024/07/dsc04954-1024x683.jpg",""],["1a79b0f3ef9e3f94","2024/07/dsc04959-1024x683.jpg",""],["db2dc19a0ec50ec7","2024/07/dsc04961-1024x683.jpg",""],["372304f27384766b","2024/07/dsc04965-1024x683.jpg",""],["0ecb8397ef879195","2024/07/dsc04966-1024x683.jpg",""],["4ae3af9747a92d4e","2024/07/dsc04967-1024x683.jpg",""],["13a1ba32af62991e","2024/07/dsc04968-1024x683.jpg",""],["64323ed6ad012779","2024/07/dsc04970-1024x683.jpg",""],["94e089f341acb77d","2024/07/dsc04973-1024x683.jpg",""],["b1f847e32467591e","2024/07/dsc04977-1024x683.jpg",""],["f71308c6eebbef25","2024/07/dsc04978-1024x683.jpg",""],["0a9bd2c03ca8104d","2024/07/dsc04979-1024x683.jpg",""],["9ee58b2d07af8c20","2024/07/dsc04981-683x1024.jpg",""],["3f6e47a9a7ac1689","2024/07/dsc04982-1024x683.jpg",""],["03eb496665fd018e","2024/07/dsc04984-683x1024.jpg",""],["b8b1d764f148eeb3","2024/07/dsc04986-1024x683.jpg",""],["e5706e7220d1de3d","2024/07/dsc04987-1024x683.jpg",""],["a09c24d5b8fef106","2024/07/dsc04988-1024x683.jpg",""],["3cdf32875f66142d","2024/07/dsc04990-683x1024.jpg",""],["01788561788409e0","2024/07/dsc04929-1024x683.jpg",""],["68a5caeac0c04a83","2024/07/dsc04995-1024x683.jpg",""],["bf268d2ba563590f","2024/07/dsc04992-1024x683.jpg",""],["9cc5451c8cb25761","2024/07/dsc04996-1024x683.jpg",""],["79726f27fe9dbf46","2024/07/dsc04998-1024x683.jpg",""],["d44c3c18460b2c1e","2024/07/dsc05001-1024x683.jpg",""],["dd4bc2f434505f4b","2024/07/dsc05002-1024x683.jpg",""],["c3686d4991dd82ab","2024/07/dsc05004-1024x683.jpg",""],["e640ecea831a5f12","2024/07/dsc05005-1024x683.jpg",""]]},{"id":"fresh-real-33","title":"Ленинский проспект, 107","rooms":4,"area":89,"days":112,"price":1968000,"sections":["all","design","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Obzor_remonta_kvartiry_na_Leninskom_prospekte_107.mp4","photos":[["fresh-real-33-1-e8ae66c521fa","2022/08/dsc00302-1024x683.jpg","Детская · Ленинский проспект, 107"],["fresh-real-33-2-abb5d24526c0","2022/08/dsc00275-1024x683.jpg","Жилая комната · Ленинский проспект, 107"],["fresh-real-33-3-85657fc3d294","2022/08/dsc00262-1024x683.jpg","Коридор · Ленинский проспект, 107"],["fresh-real-33-4-d474ee25b339","2022/08/dsc00306-1024x683.jpg","Потолочное освещение · Ленинский проспект, 107"],["bc3a6fa3a61075a0","2022/08/dsc00271-1024x683.jpg",""],["7d3d0795b9cb8d22","2022/08/dsc00272-1024x683.jpg",""],["77fb3a2e301043b5","2022/08/dsc00286-1024x683.jpg",""],["01ec0e281d2f3cea","2022/08/dsc00303-1024x683.jpg",""],["cee2167187545fb1","2022/08/dsc00305-1024x683.jpg",""],["a50f91e27f125e90","2022/08/dsc00266-1024x683.jpg",""]]},{"id":"fresh-real-34","title":"ЖК «Redside»","rooms":3,"area":89,"days":149,"price":2006000,"sections":["all","capital","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Obzor_remonta_kvartiry_v_ZHK_Redside.mp4","photos":[["fresh-real-34-1-de03f90fa4b4","2022/01/4-1-1024x768.jpg","Гостиная · ЖК «Redside»"],["fresh-real-34-2-681fe26bc44e","2022/01/10-1-1024x768.jpg","Кухня · ЖК «Redside»"],["fresh-real-34-3-c63500b03d13","2022/01/2-1-1024x768.jpg","Спальня · ЖК «Redside»"],["fresh-real-34-4-5401e1947263","2022/01/8-1-1024x768.jpg.jpg","Ванная комната · ЖК «Redside»"],["2d5e2dae1b0a72b4","2022/01/1-1-1024x768.jpg",""],["9f0b90700dba4fa5","2022/01/3-1-1024x768.jpg.jpg",""],["ed52cac0b2ff46ab","2022/01/5-1-1024x768.jpg.png",""],["6991588c2e6dbb4f","2022/01/6-1-1024x768.jpg",""],["6aedb064f7daf40e","2022/01/7-1-1024x768.jpg",""],["1dd41ee1d932fb6a","2022/01/9-1-1024x768.jpg.jpg",""]]},{"id":"fresh-real-35","title":"ЖК «Можайка»","rooms":3,"area":98,"days":152,"price":2010398,"sections":["all","three-room","design","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Obzor_remonta_dvukh_kvartir_v_ZHK_Mozhayka.mp4","photos":[["fresh-real-35-1-791ba321daf0","2021/05/9-1024x768.jpg","Ванная комната · ЖК «Можайка»"],["fresh-real-35-2-eae092ca2827","2021/05/3-1024x768.jpg","Коридор · ЖК «Можайка»"],["fresh-real-35-3-3f8c597297ac","2021/05/4-1024x768.jpg","Отделка стен · ЖК «Можайка»"],["fresh-real-35-4-ab208e3af387","2021/05/1-1024x768.jpg","Жилая комната · ЖК «Можайка»"],["07f4b252d9682353","2021/05/2-1024x768.jpg",""],["c21a50469487e9a6","2021/05/5-1024x768.jpg",""],["e35a617d88a78508","2021/05/6-1024x768.jpg",""],["66c93078f97b89f0","2021/05/7-1024x768.jpg",""],["df8f720f72a5c30b","2021/05/8-1024x768.jpg",""],["d590aabc8a13c8c3","2021/05/10-1024x768.jpg",""]]},{"id":"fresh-real-36","title":"ЖК «Новое Медведково»","rooms":3,"area":90,"days":160,"price":2076800,"sections":["all","materials","capital","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Otzyv_o_remonte_v_ZHK_Novoe_Medvekovo.mp4","photos":[["fresh-real-36-1-cce841d9e8ea","2022/08/dsc09987-1024x683.jpg","Кухня · ЖК «Новое Медведково»"],["fresh-real-36-2-062084d4f6a1","2022/08/dsc09963-1024x683.jpg","Детская · ЖК «Новое Медведково»"],["fresh-real-36-3-8cdda4b54f1a","2022/08/dsc09968-1024x683.jpg","Рабочая зона · ЖК «Новое Медведково»"],["fresh-real-36-4-95aa098d913b","2022/08/dsc09948-1024x683.jpg","Прихожая · ЖК «Новое Медведково»"],["5719faaed6bbc3f5","2022/08/dsc09934-1024x683.jpg",""],["05427efb0245db67","2022/08/dsc09915-1024x683.jpg",""],["c6d393d74deb4313","2022/08/dsc09917-1024x683.jpg",""],["55233f5e080a7543","2022/08/dsc09926-1024x683.jpg",""],["2db48c035afbdf31","2022/08/dsc09952-1024x683.jpg",""],["97e1d983e3b3a080","2022/08/dsc09979-1024x683.jpg",""]]},{"id":"fresh-real-37","title":"ЖК «Квартал 38А»","rooms":3,"area":132,"days":169,"price":2981500,"sections":["all","three-room","design","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Remont_kvartiry_v_ZHK_Kvartal_38A._Larsson_remont_i_dizayn_kvartir.mp4","photos":[["fresh-real-37-1-82c80efbad1b","2022/01/4-1024x768.jpg","Кухня и прихожая · ЖК «Квартал 38А»"],["fresh-real-37-2-75dcd7babc7b","2022/01/3-1024x768.jpg","Кухонный гарнитур · ЖК «Квартал 38А»"],["fresh-real-37-3-4fcbd0a49be4","2022/01/2-1024x768.jpg","Спальня · ЖК «Квартал 38А»"],["fresh-real-37-4-0da3a912dab1","2022/01/7-1024x768.jpg","Санузел · ЖК «Квартал 38А»"],["cabf0db9ccd33887","2022/01/1-1024x768.jpg",""],["cb896d0be3fd49cd","2022/01/5-1024x768.jpg",""],["16b33dac6ba09d4f","2022/01/6-1024x768.jpg",""],["9e3fa04a7c990fee","2022/01/8-1024x768.jpg",""],["3dd2101f5f2da105","2022/01/9-1024x768.jpg",""],["f6f2e5bdb6d05ae7","2022/01/10-1024x768.jpg",""]]},{"id":"fresh-real-38","title":"Салон красоты в ЖК «Сердце Столицы»","rooms":null,"area":157,"days":190,"price":3102000,"sections":["all"],"video":"https://storage.yandexcloud.net/videos-site/ls/Sdelali_salon_krasoty_ot_planirovki_i_proekta_nagruzok_i_dizayna_do_remonta_pod_klyuch_Larsson.mp4","photos":[["178487d788bb7db6","2024/04/dsc08797-1024x683.jpg",""],["9c52e96610ab074c","2024/04/dsc08793-1024x683.jpg",""],["89fd0a25db174069","2024/04/dsc08780-1024x683.jpg",""],["94d4ce6d917b79da","2024/04/dsc08776-1024x683.jpg",""],["ff3f748c75e3b53e","2024/04/dsc08772-1024x683.jpg",""],["ac981534ca5cdaab","2024/04/dsc08761-1024x683.jpg",""],["3f63990c6db7ffa4","2024/04/dsc08758-1024x683.jpg",""],["0459c10925fb8837","2024/04/dsc08748-1024x683.jpg",""],["6e817a7088832d7f","2024/04/dsc08740-1024x683.jpg",""],["62d24afd42819f11","2024/04/dsc08737-1024x683.jpg",""],["585e7781501879e6","2024/04/dsc08734-1024x683.jpg",""],["fcd0420fefdd3c4e","2024/04/dsc08731-1024x683.jpg",""],["56f49e60ce4bbb9a","2024/04/dsc08730-1024x683.jpg",""],["29aabde1f755946d","2024/04/dsc08720-1024x683.jpg",""],["c9193b01db20c8e3","2024/04/dsc08684-1024x683.jpg",""],["6e93b6e03994cb82","2024/04/dsc08681-1024x683.jpg",""],["75d8bf5d4d5b46f7","2024/04/dsc08665-1024x683.jpg",""],["39c7452be5ada770","2024/04/dsc08691-1024x683.jpg",""],["d8bc632781b61f1f","2024/04/dsc08709-1024x683.jpg",""],["b9170df30d7aa21e","2024/04/dsc08716-1024x683.jpg",""],["4c88c194dcb1173c","2024/04/dsc08746-1024x683.jpg",""],["3bb37dfa02f07744","2024/04/dsc08743-1024x683.jpg",""]]},{"id":"fresh-real-39","title":"г. Реутов","rooms":3,"area":96,"days":150,"price":3167500,"sections":["all","new-building","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/Interesnoe_zonirovanie_i_udobnyy_remont_treshki_dlya_semi_s_detmi_i_kotami_Larsson_dizayn_i_remont.mp4","photos":[["fresh-real-39-1-842c618bec91","2024/04/dsc01008-1024x683.jpg","Гостиная · г. Реутов"],["fresh-real-39-2-68f245903206","2024/04/dsc01041-2-1024x683.jpg","Спальня · г. Реутов"],["fresh-real-39-3-f6b38de31205","2024/04/dsc01004-1024x683.jpg","Кухня-гостиная · г. Реутов"],["fresh-real-39-4-f0c7a62fdf22","2024/04/dsc01054-1-1024x683.jpg","Детская · г. Реутов"],["95502e6c571cfc6c","2024/04/dsc01010-1024x683.jpg",""],["09b3fc4788bca841","2024/04/dsc01051-1-1024x683.jpg",""],["daf828e402b08dcb","2024/04/dsc01043-1-1024x683.jpg",""],["ec14e493c094de3c","2024/04/dsc01005-1024x683.jpg",""],["445153ddf6a30e4b","2024/04/dsc01016-1024x683.jpg",""],["b9345ffe09f2af43","2024/04/dsc00980-1024x683.jpg",""],["ce0c2207ea265fb1","2024/04/dsc00982-1024x683.jpg",""],["5b22addc2a923fc2","2024/04/dsc00986-1024x683.jpg",""],["4eee29dfcc91523e","2024/04/dsc00990-1024x683.jpg",""],["280c011f2761bc8c","2024/04/dsc00991-1-1024x683.jpg",""],["66c6f2fd0dcba0ec","2024/04/dsc00966-1024x683.jpg",""],["2eb2cc68d8938426","2024/04/dsc00984-1-1024x683.jpg",""],["37ecc3834e9625c8","2024/04/dsc00969-1024x683.jpg",""],["290d7d0ea097492b","2024/04/dsc00978-1024x683.jpg",""],["788f5d1839973f28","2024/04/dsc00998-1-1024x683.jpg",""],["9b167109a87d95dd","2024/04/dsc01039-1024x683.jpg",""],["1ad5d449032b9b92","2024/04/dsc01035-1024x683.jpg",""],["7943f75bdd7377a6","2024/04/dsc01030-1024x683.jpg",""],["f58d1bda83662f9f","2024/04/dsc01027-1024x683.jpg",""],["60682ce788cad775","2024/04/dsc01025-1024x683.jpg",""],["20bf016a5e36803a","2024/04/dsc01023-1024x683.jpg",""],["5f7e679dcb556e9d","2024/04/dsc01012-1024x683.jpg",""],["76aa18cd9c671e97","2024/04/dsc00988-1024x683.jpg",""],["f1508508dd48cbd3","2024/04/dsc00972-1024x683.jpg",""],["706695727fef1381","2024/04/dsc00957-1024x683.jpg",""],["54e38b3fd7e62944","2024/04/dsc00955-1024x683.jpg",""],["9a1a711d7098861f","2024/04/dsc00951-1024x683.jpg",""],["179640ec705b2beb","2024/04/dsc00946-1024x683.jpg",""],["180f049ebaf1776a","2024/04/dsc00940-1024x683.jpg",""],["b89bd90c02981442","2024/04/dsc01066-1024x683.jpg",""]]},{"id":"fresh-real-40","title":"ЖК «ВТБ Арена Парк»","rooms":3,"area":155,"days":187,"price":3118000,"sections":["all","design","three-room","capital"],"video":"https://storage.yandexcloud.net/videos-site/ls/Larsson_remont_kvartir_Obzor_remonta_kvartiry-apartamentov_v_stile_LOFT_v_ZHK_VTB_Arena_Park.mp4","photos":[["fresh-real-40-1-1a602130a882","2022/08/dsc00489-1-1024x683.jpg.jpg","Кухня-гостиная · ЖК «ВТБ Арена Парк»"],["fresh-real-40-2-5aaf198f5e97","2022/08/dsc00348-scaled-1-1024x683.jpg","Спальня · ЖК «ВТБ Арена Парк»"],["fresh-real-40-3-15bf4ce12a9c","2022/08/dsc00397-1024x683.jpg","Детская · ЖК «ВТБ Арена Парк»"],["fresh-real-40-4-00e88e82bab0","2022/08/dsc00508-1024x683.jpg","Кухонная зона · ЖК «ВТБ Арена Парк»"],["a4fa53c31bb72004","2022/08/dsc00462-scaled.jpg-1024x683.jpg.jpg",""],["1240eba98481a5f9","2022/08/dsc00372-1024x683.jpg",""],["37b34f247d422de3","2022/08/dsc00357-1024x683.jpg",""],["21c08d6c4dcdc8c2","2022/08/dsc00405-1024x683.jpg",""],["d3e4d541975500fa","2022/08/dsc00415-1024x683.jpg",""],["15db8fdc1af19774","2022/08/dsc00377-1024x683.jpg",""],["002363075d38f393","2022/08/dsc00471-1024x683.jpg",""]]},{"id":"fresh-real-41","title":"ул. Большая Академическая","rooms":1,"area":34,"days":156,"price":3600000,"sections":["all","secondary","one-room","design"],"video":"https://storage.yandexcloud.net/videos-site/ls/B._Akademicheskaya_ITOG.mp4","photos":[["fresh-real-41-1-55edbb27a71b","2024/09/photo_5429360015795414681_w-1024x576.jpg","Рабочая зона · ул. Большая Академическая"],["fresh-real-41-2-b97ae440a3a0","2024/09/photo_5429360015795414680_w-1024x576.jpg","Диванная зона · ул. Большая Академическая"],["fresh-real-41-3-148f4694dd70","2024/09/photo_5429360015795414682_w-1024x576.jpg","Спальное место · ул. Большая Академическая"],["fresh-real-41-4-6699f165579d","2024/09/photo_5429360015795414677_w-1024x576.jpg","Отделка стен · ул. Большая Академическая"],["2e463a554c4499ce","2024/09/photo_5429360015795414683_w-1024x576.jpg",""],["e437af05cda627bd","2024/09/photo_5429360015795414678_w-1024x576.jpg",""],["eaaa177f1bb11304","2024/09/photo_5429360015795414672_w-1024x576.jpg",""],["4e71ae071fccb217","2024/09/photo_5429360015795414679_w-1024x576.jpg",""],["e7848bec67b2c59d","2024/09/photo_5429360015795414676_w-1024x576.jpg",""],["fe4ce7e9989dd0a2","2024/09/photo_5429360015795414675_w-1024x576.jpg",""],["4b1cb43d3edaeb12","2024/09/photo_5429360015795414673_w-1024x576.jpg",""],["e73a54b3c3bb4811","2024/09/photo_5429360015795414674_w-1024x576.jpg",""],["4734ae2325adc23e","2024/09/photo_5429360015795414671_w-1024x576.jpg",""],["a7efce2d3219764b","2024/09/photo_5429360015795414669_w-1024x576.jpg",""],["16e55dfb02041902","2024/09/photo_5429360015795414670_w-1024x576.jpg",""],["64353ee49df0e99c","2024/09/photo_5429360015795414668_w-1024x576.jpg",""],["4b733cfee82d0b39","2024/09/dizajn-prekt-bolshaya-akademicheskaya-dom-25a-kv.7_pages-to-jpg-0037keramogranit-v-koridore-ot-sobchek-1024x565.png",""],["c33cbf6027e49dcf","2024/09/dizajn-prekt-bolshaya-akademicheskaya-dom-25a-kv.7_pages-to-jpg-0042sanuzel-3-1024x578.png",""],["7cd2e2746f13a66f","2024/09/dizajn-prekt-bolshaya-akademicheskaya-dom-25a-kv.7_pages-to-jpg-0041sanuzeldlya-lyudej-2-1024x605.png",""],["f9a6c90a6b6885cc","2024/09/dizajn-prekt-bolshaya-akademicheskaya-dom-25a-kv.7_pages-to-jpg-0040snuzel-osnovnoj-1024x584.png",""],["df42e9135d5014b4","2024/09/prihozhaya-2-1024x544.png",""],["107facc20667e63e","2024/09/prihozhaya-1-1024x543.png",""],["76a138409d927c31","2024/09/spalnya-6-1024x545.png",""],["5961184ec664b45f","2024/09/spalnya-5-1024x547.png",""],["3e53bf00b9113ccd","2024/09/spalnya-4-1024x544.png",""],["0953ed9d1df22320","2024/09/spalnya-3-1024x544.png",""],["6d22f8be5c008ce0","2024/09/spalnya-2-1024x546.png",""],["43d7b541ef61a290","2024/09/photo_5429360015795414684_w-1024x576.jpg",""],["a1ed660878bd5579","2024/09/spalnya-1-1024x546.png",""],["863298f77da8b360","2024/09/kuhnya-6-1024x547.png",""],["6bc2a43b7b41b483","2024/09/kuhnya-5-1024x545.png",""],["5a91e0321674d532","2024/09/kuhnya-4-1024x545.png",""],["40ef9c93c8659f59","2024/09/kuhnya-3-1024x545.png",""],["9f9e19bd8f788ec2","2024/09/kuhnya-2-1024x547.png",""],["4dbdfaffffb66c36","2024/09/kuhnya-1-1-1024x541.png",""]]},{"id":"fresh-real-42","title":"Северное Бутово, ул. Грина","rooms":3,"area":100,"days":55,"price":null,"sections":["all","secondary","capital","three-room"],"video":"https://storage.yandexcloud.net/videos-site/ls/obzor_remonta_ogromnoy_kvartiry_vtorichki_v_severnom_butovo_100_m_larsson.mp4","photos":[["fresh-real-42-1-907ac4142b61","2026/06/smmplanner-canvas-2026-06-02t125747.847-1024x768.png","Кухня · Северное Бутово, ул. Грина"],["fresh-real-42-2-bfa852f3a4cb","2026/06/smmplanner-canvas-2026-06-02t125242.608-1024x768.png","Гостиная · Северное Бутово, ул. Грина"],["fresh-real-42-3-ac11d0a40c10","2026/06/smmplanner-canvas-2026-06-02t125826.263-1024x768.png","Рабочая зона · Северное Бутово, ул. Грина"],["fresh-real-42-4-b06bcc739594","2026/06/smmplanner-canvas-2026-06-02t125515.581-1024x768.png","Ванная комната · Северное Бутово, ул. Грина"],["09914a11d0cdf09b","2026/06/smmplanner-canvas-2026-06-02t125659.088-1024x768.png",""],["b48400d5de17eeeb","2026/06/smmplanner-canvas-2026-06-02t125024.749-1024x768.png",""],["8e533632d2f8d739","2026/06/smmplanner-canvas-2026-06-02t125209.704-1024x768.png",""],["5c9a32dc1b126267","2026/06/smmplanner-canvas-2026-06-02t125357.639-1024x768.png",""],["9341219e58fd6bfe","2026/06/smmplanner-canvas-2026-06-02t130548.583-1024x768.png",""],["f998c880d4be8281","2026/06/smmplanner-canvas-2026-06-02t124840.448-1024x768.png",""],["69dfbd670b161708","2026/06/smmplanner-canvas-2026-06-02t125053.344-1024x768.png",""],["8c954113a29150a1","2026/06/smmplanner-canvas-2026-06-02t125322.466-1024x768.png",""],["766b13ef77b453d2","2026/06/smmplanner-canvas-2026-06-02t125142.122-1024x768.png",""],["ed4a4a3be97f41ce","2026/06/smmplanner-canvas-2026-06-02t125429.690-1024x768.png",""],["c04122c403dc9d9f","2026/06/smmplanner-canvas-2026-06-02t125619.158-1024x768.png",""],["a5435cd76e4c09b5","2026/06/smmplanner-canvas-2026-06-02t125547.323-1024x768.png",""]]}].map(hydrate);
const DESIGN_URL=new URL('./interiors.c489edfca98f.json',import.meta.url), DESIGN_COUNT=80;
;(() => {
  'use strict';
  const section = document.getElementById('portfolio');
  const grid = section?.querySelector('.portfolio-container');
  const more = section?.querySelector('.js-portfolio-btn');
  const heading = section?.querySelector('#heading-portfolio');
  if (!grid?.firstElementChild || !more || !heading || !WORKS.length) return;

  const tabs = Array.from(section.querySelectorAll('[data-portfolio-service]'));
  const home = !!tabs.length;
  const order = {
    all: [2,0,3,29,4,8], capital: [34,30,26,15,28,5],
    design: [3,40,1,33,20,22], materials: [21,2,25,36,3,26],
    'new-building': [39,27,19,1,31,29], secondary: [10,25,23,32,42,41],
    'one-room': [7,18,6,14,24,41], 'two-room': [9,5,28,12,11,13],
    'three-room': [40,34,16,37,35,17]
  };
  const id = n => 'fresh-real-' + String(n).padStart(2, '0');
  // The six server-rendered cards identify the service even on URL aliases.
  const original = Array.from(grid.querySelectorAll('[data-swiper]'), el => el.dataset.swiper);
  let service = home ? 'all' : Object.keys(order).find(key => order[key].every(n => original.includes(id(n))));
  if (!service) return;
  const groups = {};
  for (const [key, ids] of Object.entries(order)) {
    const featured = ids.map(id);
    const first = featured.map(s => WORKS.find(w => w.id === s)).filter(Boolean);
    groups[key] = first.concat(WORKS.filter(w => !featured.includes(w.id) && (key === 'all' || w.sections.includes(key))));
  }

  const create = (tag, cls, label) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (label != null) el.textContent = label;
    return el;
  };
  const playIcon = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2.8c0-.9.85-1.4 1.65-.95l8.4 5.2c.75.46.75 1.44 0 1.9l-8.4 5.2c-.8.45-1.65-.05-1.65-.95z"/></svg>';
  function showMovie(work) {
    if (!window.HTMLDialogElement?.prototype.showModal) {
      window.open(work.video, '_blank', 'noopener');
      return;
    }
    const modal = create('dialog', 'lp-movie');
    modal.setAttribute('aria-labelledby', 'lp-movie-title');
    const bar = create('div', 'lp-movie-bar');
    const title = create('span', '', work.title);
    title.id = 'lp-movie-title';
    const close = create('button', '', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Закрыть видео');
    close.addEventListener('click', () => modal.close());
    bar.append(title, close);
    const video = create('video');
    video.controls = video.playsInline = true;
    video.setAttribute('aria-label', work.title);
    if (work.poster) video.poster = work.poster;
    const failure = create('p', 'lp-movie-error', 'Не удалось воспроизвести видео. ');
    const source = create('a', '', 'Открыть в новой вкладке');
    source.href = work.video;
    source.target = '_blank';
    source.rel = 'noopener';
    failure.append(source);
    failure.hidden = true;
    const onError = () => { failure.hidden = false; video.hidden = true; };
    video.addEventListener('error', onError);
    modal.append(bar, video, failure);
    modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
    modal.addEventListener('close', () => {
      video.removeEventListener('error', onError);
      video.pause();
      video.removeAttribute('src');
      video.load();
      document.documentElement.classList.remove('lp-playing');
      modal.remove();
    }, {once: true});
    document.body.append(modal);
    modal.showModal();
    document.documentElement.classList.add('lp-playing');
    video.src = work.video;
    video.play()?.catch(() => { if (video.error) onError(); });
  }

  // Reuse the service's own CTA and gallery markup, with no stale image sources.
  const tpl = document.createElement('template');
  tpl.innerHTML = grid.firstElementChild.outerHTML;
  const base = tpl.content.firstElementChild;
  base.querySelector('.ae-gallery-frames')?.remove();
  for (const img of base.querySelectorAll('img')) {
    for (const attr of ['srcset', 'sizes', 'src']) img.removeAttribute(attr);
  }
  const numbers = new Intl.NumberFormat('ru-RU');
  const plurals = new Intl.PluralRules('ru-RU');
  const dayWord = {one: 'день', few: 'дня', many: 'дней'};
  let storyLoad;
  function details(work, trigger, estimate) {
    const modal = create('dialog', 'lr-story');
    const body = create('div', 'lr-story-inner');
    const close = create('button', 'lr-story-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label','Закрыть описание');
    const heading = create('h2','lr-story-title',(work.isDesign?'Дизайн-проект · ':'')+work.title);
    heading.id = 'lr-story-title';
    modal.setAttribute('aria-labelledby',heading.id);
    const gallery = create('div','lr-story-gallery');
    const photo = create('img');
    const count = create('span','lr-story-count');
    count.setAttribute('aria-live','polite');
    gallery.append(photo,count);
    const frames = work.photos.map(f=>({...f,caption:(f.caption||'').replace(/ · \d+$/,'')}));
    // Use the kitchen as the opening shot for Столичные Поляны, without changing the card.
    const cover = frames.findIndex(f=>f.full?.endsWith('/719d83eac43fb0c9.webp'));
    if(cover>0){
      frames.unshift(...frames.splice(cover,1));
      frames[0].caption='Кухня · '+work.title;
    }
    const strip=create('div','lr-story-strip');
    strip.setAttribute('role','group');
    strip.setAttribute('aria-label','Фотографии проекта');
    const thumbButtons=[];
    let index=0, player=null, play=null;
    function button(container,cls,label,run) {
      const btn=create('button',cls);
      btn.type='button';btn.setAttribute('aria-label',label);
      btn.addEventListener('click',run);container.append(btn);return btn;
    }
    function imageSource(img,frame,src) {
      img.onerror=()=>{img.onerror=null;if(frame.backup) img.src=frame.backup;};
      img.src=src;
    }
    const stopMovie=()=>{
      if(!player)return;
      player.onerror=null;player.pause();player.removeAttribute('src');player.load();player.remove();player=null;
      gallery.querySelector('.lr-story-movie-error')?.remove();
      gallery.classList.remove('is-playing');
    };
    if(work.video){
      play=button(gallery,'lr-story-play','Смотреть видео о проекте '+work.title,()=>{
        if(player)return;
        const v=player=create('video');
        v.controls=v.playsInline=true;
        v.setAttribute('aria-label','Видео · '+work.title);
        v.poster=photo.src;
        const fail=()=>{
          if(player!==v||gallery.querySelector('.lr-story-movie-error'))return;
          const box=create('div','lr-story-movie-error','Не удалось воспроизвести видео. ');
          const link=create('a','','Открыть в новой вкладке');
          link.href=work.video;link.target='_blank';link.rel='noopener';box.append(link);gallery.append(box);
        };
        v.onerror=fail;
        gallery.classList.add('is-playing');gallery.append(v);v.src=work.video;
        v.focus({preventScroll:true});v.play()?.catch(()=>{if(v.error)fail()});
      });
      play.innerHTML=playIcon;
      button(gallery,'lr-story-return','Вернуться к фотографиям',()=>{stopMovie();play.focus({preventScroll:true})}).textContent='‹ К фото';
    }
    function showFrame(i){
      stopMovie();
      index=(frames.length+i)%frames.length;
      const frame=frames[index];
      photo.alt=frame.caption||work.title+' · фото '+(index+1);
      photo.onload=()=>photo.classList.toggle('is-tall',photo.naturalHeight>photo.naturalWidth);
      imageSource(photo,frame,frame.full||frame.source);
      count.textContent=(index+1)+' / '+frames.length;
      if(play)play.hidden=index!==0;
      thumbButtons.forEach((b,j)=>{
        b.setAttribute('aria-pressed',String(j===index));b.tabIndex=j===index?0:-1;
      });
      const active=thumbButtons[index];
      if(active && strip.isConnected){
        const x=active.offsetLeft, width=active.offsetWidth;
        if(x<strip.scrollLeft||x+width>strip.scrollLeft+strip.clientWidth)strip.scrollLeft=x-(strip.clientWidth-width)/2;
      }
    }
    if(frames.length>1){
      for(const [dir,label,cls] of [[-1,'Предыдущее фото','lr-story-prev'],[1,'Следующее фото','lr-story-next']]){
        const arrow=button(gallery,cls,label,()=>showFrame(index+dir));
        arrow.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
      }
      frames.forEach((f,i)=>{
        const btn=button(strip,'lr-story-mini','Фото '+(i+1)+' из '+frames.length+(f.caption?' · '+f.caption:''),()=>showFrame(i));
        const image=create('img');image.alt='';image.loading=i<7?'eager':'lazy';image.decoding='async';
        imageSource(image,f,f.thumb||(f.source||f.full).replace('/hq-preview-','/hq-thumb-'));
        btn.append(image);if(i===0&&play){const mark=create('span');mark.innerHTML=playIcon;btn.append(mark)}
        thumbButtons.push(btn);
      });
      modal.addEventListener('keydown',e=>{
        if(e.target===player||e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key))return;
        e.preventDefault();showFrame(index+(e.key==='ArrowRight'?1:-1));
        if(strip.contains(e.target)||e.target===play)thumbButtons[index].focus({preventScroll:true});
      });
      let touch;
      gallery.addEventListener('touchstart',e=>{touch=!player&&e.touches.length===1 ? e.touches[0] : null},{passive:true});
      gallery.addEventListener('touchend',e=>{
        if (!touch||player) return;
        const dx=e.changedTouches[0].clientX-touch.clientX, dy=e.changedTouches[0].clientY-touch.clientY;
        if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) showFrame(index+(dx<0?1:-1));
        touch=null;
      },{passive:true});
    }
    showFrame(0);
    const copy = create('div','lr-story-copy');
    const stats = create('div','lr-story-stats');
    const icons={"plan":"M3 3h18v18H3z M9 3v6m0 4v2h5m4 0h3M3 9h6","area":"M3 3h18v6H9v12H3z M6 13h3M6 17h3M13 6v3m4-3v3","time":"M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Zm2-3v5m10-5v5M3 10h18m-14 4h.3m4.5 0h.3m4.5 0h.3m-10 3.5h.3m4.5 0h.3","cost":"M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Zm2 7h.4m11.2 0h.4m-3 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"};
    function metric(icon,value){
      if(!value)return;
      const spec=create('span','lr-story-'+icon);
      spec.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true"><path d="'+icons[icon]+'"/></svg>';
      spec.append(value);stats.append(spec);
    }
    const n=Number(work.rooms);
    metric('plan',n&&n+' '+({one:'комната',few:'комнаты',many:'комнат'}[plurals.select(n)]||'комнат'));
    metric('area',work.area&&String(work.area).replace(/\s*м[²2]$/i,'')+' м²');
    metric('time',work.isDesign?(work.year&&String(work.year).replace(/\s*год$/, '')+' г.'):(work.days&&work.days+' '+dayWord[plurals.select(work.days)]));
    metric('cost',work.price&&numbers.format(work.price)+' ₽');
    const labels=create('div','lr-story-labels');
    if(work.isDesign){
      labels.append(create('span','','Дизайн-проект'));
      if(work.style)labels.append(create('span','',work.style));
    }
    const services=create('div','lr-story-services');
    services.append(create('h3','','Оказанные услуги'),labels);
    const description=create('div','lr-story-text');
    description.setAttribute('aria-live','polite');
    const title=create('h3','','Описание проекта');
    copy.append(stats,heading,services,title,description);
    function load() {
      description.textContent='Загружаем описание…';
      storyLoad ||= import('./projects.c9546a8057d8.js');
      storyLoad.then(({default:stories})=>{
        if(!modal.open)return;
        const story = stories[work.id];
        if (!story?.text) throw Error('project');
        for (const tag of story.tags||[]) labels.append(create('span','',tag));
        description.replaceChildren(...story.text.split('\n').map(line=>create('p','',line)));
      }).catch(()=>{
        storyLoad=null;
        const retry=create('button','lr-story-retry','Загрузить описание ещё раз');
        retry.type='button';retry.addEventListener('click',load);description.replaceChildren(retry);
      });
    }
    if (estimate) {
      const action = create('button','lr-story-cta','Рассчитать такой же ремонт');
      action.type='button';action.setAttribute('aria-haspopup','dialog');
      action.addEventListener('click',()=>{modal.close();estimate.click()});
      copy.append(action);
    }
    const dismiss=()=>modal.close();
    close.addEventListener('click',dismiss);
    modal.addEventListener('click',e=>{if(e.target===modal)dismiss()});
    modal.addEventListener('close',()=>{
      stopMovie();
      document.documentElement.classList.remove('lr-story-open');
      modal.remove();
      if (document.activeElement===document.body && trigger.isConnected) trigger.focus({preventScroll:true});
    },{once:true});
    body.append(gallery,strip,copy);
    const wrap=create('div','lr-story-scroll');wrap.append(body);
    modal.append(close,wrap);
    document.body.append(modal);
    modal.showModal();document.documentElement.classList.add('lr-story-open');
    load();
  }
  function project(work, visual) {
    const box = base.cloneNode(true);
    const card = box.querySelector('.portfolio-item');
    box.removeAttribute('hidden');
    box.removeAttribute('style');
    if (work.rooms) box.dataset.room = work.rooms;
    else delete box.dataset.room;
    card.className = 'portfolio__item portfolio-item portfolio-item-' + work.id;
    card.dataset.swiper = work.id;
    card.larssonPhotos = work.photos;
    const main = card.querySelector('.ae-photo-main');
    const opener = main.querySelector('.ae-photo-open');
    const lead = work.photos[0];
    opener.href = lead.full || lead.source;
    opener.setAttribute('aria-label', 'Увеличить фото. ' + lead.caption);
    opener.querySelector('img').alt = lead.caption;
    main.querySelector('.ae-photo-count').textContent = '1 / ' + work.photos.length;
    for (const button of main.querySelectorAll('.ae-photo-next,.ae-photo-prev')) button.hidden = work.photos.length < 2;
    card.querySelectorAll('.ae-photo-thumb').forEach((thumb, n) => {
      const photo = work.photos[n];
      thumb.hidden = !photo;
      if (photo) thumb.setAttribute('aria-label', photo.caption);
    });
    if (work.photos.length === 1) card.querySelector('.ae-photo-thumbs').hidden = true;
    if (work.video) {
      const play = create('button', 'lp-play');
      play.type = 'button';
      play.innerHTML = playIcon + 'Видео';
      play.setAttribute('aria-label', 'Смотреть видео. ' + work.title);
      play.setAttribute('aria-haspopup', 'dialog');
      play.addEventListener('click', () => showMovie(work));
      main.append(play);
    }
    const specs = card.querySelector('.portfolio-specification');
    specs.replaceChildren();
    function spec(icon, text) {
      const li = create('li');
      if (icon) li.append(create('span','icon-pf icon-pf' + icon));
      li.append(text);
      specs.append(li);
    }
    if (work.rooms) spec(1, work.rooms + '-ком.');
    if (work.area) spec(2, String(work.area).replace(/\s*м[²2]$/i, '') + '\u00a0м²');
    const badge = card.querySelector('.ae-visual-price');
    const desc = card.querySelector('p');
    badge.removeAttribute('aria-label');
    if (visual) {
      badge.textContent = work.year ? String(work.year).replace(/\s*год$/, '') : '';
      desc.textContent = ['Дизайн-проект', work.title, work.style].filter(Boolean).join(' · ');
    } else {
      const duration = work.days ? work.days + '\u00a0' + dayWord[plurals.select(work.days)] : '';
      specs.parentElement.classList.add('lp-meta');
      if (duration) spec(3, duration);
      badge.textContent = work.price ? numbers.format(work.price) + '\u00a0₽' : '';
      desc.textContent = work.title;
    }
    if (!badge.textContent) badge.remove();
    const row=create('div','lr-story-row');
    desc.before(row);
    const moreInfo=create('button','lr-story-link','Подробнее');
    moreInfo.type='button';
    moreInfo.setAttribute('aria-haspopup','dialog');
    moreInfo.setAttribute('aria-label','Подробнее о проекте '+work.title);
    moreInfo.addEventListener('click',()=>details(work,moreInfo,card.querySelector('.ae-visual-actions .portfolio-btn')));
    row.append(desc,moreInfo);
    return box;
  }

  if (home) heading.textContent = 'Портфолио';
  let designs, loading, batch, shown, revision = 0;
  const status = section.querySelector('.artson-portfolio-status') || create('p', 'artson-portfolio-status');
  status.setAttribute('role', 'status');
  if (!status.isConnected) grid.before(status);
  function includeDesigns() {
    return home && (service === 'all' || service === 'design');
  }
  function projects() {
    const works = groups[service];
    if (!includeDesigns() || !designs) return works;
    const result = works.slice(0,4);
    for (let i=4,j=0; i<works.length || j<designs.length; i+=2,j+=4) {
      result.push(...works.slice(i,i+2), ...designs.slice(j,j+4));
    }
    return result;
  }
  function addBatch() {
    const chunk = batch.slice(shown, shown + (shown ? 6 : 4));
    const cards = chunk.map(work => project(work, work.isDesign));
    grid.append(...cards);
    shown += cards.length;
    const total = batch.length + (includeDesigns() && !designs ? DESIGN_COUNT : 0);
    more.hidden = shown >= total;
    more.style.display = more.hidden ? 'none' : 'block';
    more.setAttribute('aria-expanded', String(more.hidden));
    more.textContent = 'Показать ещё · ' + shown + ' из ' + total;
    return cards;
  }
  more.addEventListener('click', async event => {
    const ticket = revision;
    if (more.disabled) return;
    if (includeDesigns() && !designs) {
      more.disabled = true;
      grid.setAttribute('aria-busy','true');
      try {
        loading ||= fetch(DESIGN_URL).then(res => {
          if (!res.ok) throw Error('designs');
          return res.json();
        }).then(items => {
          if (!items.length) throw Error('empty');
          return items.map(item => hydrate({...item, isDesign:true}));
        });
        const items = await loading;
        if (ticket !== revision) return;
        designs = items;
        batch = projects();
      } catch {
        loading = null;
        if (ticket !== revision) return;
        status.classList.add('is-error');
        status.textContent = 'Не удалось загрузить дизайн-проекты. Показываем выполненные ремонты.';
        designs = [];
      } finally {
        if (ticket === revision) {
          more.disabled = false;
          grid.setAttribute('aria-busy','false');
        }
      }
    }
    const cards = addBatch();
    if (event.detail === 0) cards[0]?.querySelector('.ae-photo-open')?.focus();
  });
  function render() {
    revision++;
    if (designs && !designs.length) designs = null;
    status.textContent = '';
    status.classList.remove('is-error');
    more.disabled = false;
    if (home) grid.setAttribute('aria-labelledby', 'project-tab-' + service);
    batch = projects();
    shown = 0;
    grid.replaceChildren();
    addBatch();
    grid.setAttribute('aria-busy','false');
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      service = tab.dataset.portfolioService;
      for (const item of tabs) {
        item.classList.toggle('active', item === tab);
        item.tabIndex = item === tab ? 0 : -1;
        item.setAttribute('aria-selected', String(item === tab));
      }
      render();
    });
    tab.addEventListener('keydown', event => {
      const j = {ArrowLeft:i-1, ArrowRight:i+1, Home:0, End:tabs.length-1}[event.key];
      if (j == null) return;
      event.preventDefault();
      const next = tabs[(j + tabs.length) % tabs.length];
      next.focus();
      next.click();
    });
  });
  render();
})();

(function(){
  'use strict';
  var section=document.querySelector('#portfolio');
  if(!section||section.dataset.aePhotoBound)return;
  section.dataset.aePhotoBound='true';
  var qualityCache=new Map(), states=new WeakMap(), initializedCards=new WeakSet(), dialog, image, counter, caption, status, close, previous, next;
  var frames=[], selected=0, restoreFocus=null, request=0, gesture=null;
  // The card and full-screen view only use assets from the current collection.
  function fallbackMedia(item){return item.source?Promise.resolve(item.backup||item.source):Promise.reject(Error('Missing image'))}
  function qualityUrl(item){
    if(item.thumb)return item.full;
    const path=item.full||'';
    return /^\/larsson-remont\/(?:hq-|portfolio-full\/)[a-z0-9-]+\.webp$/.test(path)?path:'';
  }
  // Keep the 960px card previews at every DPR. Only the lightbox requests full resolution.
  function previewUrl(item,small){
    if(item.thumb)return small?item.thumb:item.source;
    const full=qualityUrl(item);
    if(!full)return '';
    if(!full.includes('/hq-'))return item.source || full;
    return full.replace('/hq-',small?'/hq-thumb-':'/hq-preview-');
  }
  function assignPhoto(img,src,onError){
    img.onerror=null;
    img.hidden=!src;
    if(!src){img.removeAttribute('srcset');img.removeAttribute('sizes');img.removeAttribute('src');return;}
    if(img.getAttribute('src')!==src){
      const variant=/^\/larsson-remont\/hq-(thumb|preview)-(fresh-real-[\w-]+\.webp)$/.exec(src);
      if(variant){
        const thumb=variant[1]==='thumb',width=thumb?168:640;
        img.sizes=thumb?'auto, (max-width:767px) 22vw, 144px':'auto, (max-width:767px) 94vw, (max-width:1450px) 44vw, 648px';
        img.srcset='/larsson-remont/'+width+'-'+variant[2]+' '+width+'w, '+src+' '+(thumb?360:960)+'w';
      }else{img.removeAttribute('srcset');img.removeAttribute('sizes')}
    }
    img.loading='lazy';img.decoding='async';
    if(onError)img.onerror=function(){
      // Ignore late events once this slot has been navigated elsewhere.
      if(img.getAttribute('src')!==src)return;
      img.onerror=null;onError();
    };
    if(img.getAttribute('src')!==src)img.src=src;
  }
  function qualityMedia(item, priority){
    var src=qualityUrl(item);
    if(!src)return Promise.reject(Error('HQ photo unavailable'));
    if(qualityCache.has(src)){
      var saved=qualityCache.get(src);qualityCache.delete(src);qualityCache.set(src,saved);return saved;
    }
    var promise=new Promise(function(resolve,reject){
      var preview=new Image();
      preview.decoding='async';preview.fetchPriority=priority||'high';
      preview.onload=function(){resolve(src)};
      preview.onerror=function(){reject(Error('HQ photo failed'))};
      preview.src=src;
    }).catch(function(err){if(qualityCache.get(src)===promise)qualityCache.delete(src);throw err});
    qualityCache.set(src,promise);
    if(qualityCache.size>24)qualityCache.delete(qualityCache.keys().next().value);
    return promise;
  }
  function media(item){
    return qualityUrl(item)?qualityMedia(item).catch(function(){return fallbackMedia(item)}):fallbackMedia(item);
  }
  function links(card){if(card.larssonPhotos)return card.larssonPhotos;return Array.from(card.querySelectorAll('.ae-gallery-frames a[data-visual-frame]')).map(function(a){return {detail:Number(a.dataset.detailWidth)||0,full:a.getAttribute('href'),key:a.getAttribute('data-ae-key'),source:a.getAttribute('data-ae-fallback')||'',caption:a.getAttribute('data-caption')||''}})}
  function state(card){
    if(!states.has(card))states.set(card,{items:links(card),index:0,start:0,revision:0,swipe:null,suppressUntil:0});
    return states.get(card);
  }
  function showThumbs(card,s){
    var carousel=card.querySelector('.ae-photo-carousel');
    var slots=carousel.querySelectorAll('.ae-photo-thumb');
    slots.forEach(function(button,n){
      var index=s.start+n,item=s.items[index],thumb=button.querySelector('img');
      button.hidden=!item;
      if(!item)return;
      button.dataset.aeIndex=String(index);button.setAttribute('aria-label',item.caption);button.setAttribute('aria-current',String(index===s.index));
      
      var preview=previewUrl(item,true);
      assignPhoto(thumb,preview,()=>assignPhoto(thumb,item.backup||item.source));
    });
  }
  function selectCard(card,index){
    var s=state(card); if(!s.items.length)return;
    s.index=(index+s.items.length)%s.items.length;
    if(s.index<s.start||s.index>=s.start+4)s.start=Math.min(Math.floor(s.index/4)*4,Math.max(0,s.items.length-4));
    var revision=++s.revision, item=s.items[s.index], carousel=card.querySelector('.ae-photo-carousel'), opener=carousel.querySelector('.ae-photo-open'), photo=opener.querySelector('img'), small=opener.querySelector('.ae-photo-status');
    opener.dataset.aeIndex=String(s.index);opener.setAttribute('aria-label','Увеличить: '+item.caption);opener.href=qualityUrl(item)||item.source;
    photo.alt=item.caption;
    small.hidden=!!item.source;small.textContent='Загрузка изображения…';
    carousel.querySelector('.ae-photo-count').textContent=(s.index+1)+' / '+s.items.length;
    showThumbs(card,s);
    var preview=previewUrl(item,false);
    assignPhoto(photo,preview,()=>{
      if(!card.isConnected||s.revision!==revision)return;
      assignPhoto(photo,item.backup||previewUrl(item,true));
    });
  }
  // Offscreen cards keep native lazy loading.
  function initializeCard(card){
    if(initializedCards.has(card)||!card.querySelector('.ae-photo-carousel'))return;
    initializedCards.add(card);
    var s=state(card),item=s.items[0];
    if(!item)return;
    var carousel=card.querySelector('.ae-photo-carousel'),opener=carousel.querySelector('.ae-photo-open'),
      photo=opener.querySelector('img'),preview=previewUrl(item,false);
    if(preview){
      opener.href=qualityUrl(item);
      assignPhoto(photo,preview,function(){if(!s.index)assignPhoto(photo,item.backup||previewUrl(item,true));});
    }
    if(s.items.slice(0,4).some(function(frame){return !!previewUrl(frame,true)}))showThumbs(card,s);
  }
  function initializeCards(){
    section.querySelectorAll('.portfolio-item').forEach(initializeCard);
  }
  initializeCards();
  // The home service tabs replace all project card nodes; delegated events
  // continue to work and these new preview nodes are initialized once each.
  if(typeof MutationObserver==='function'){
    new MutationObserver(function(records){
      if(records.some(function(record){return Array.from(record.addedNodes).some(function(node){return node.nodeType===1&&(node.matches('.portfolio-item')||node.querySelector('.portfolio-item'))})}))initializeCards();
    }).observe(section,{childList:true,subtree:true});
  }
  function galleryClose(){if(dialog&&dialog.open)dialog.close()}
  // Match the opening size to real detail, without modifying the original WebP.
  let expanded=false,playing=false,cycleTimer,zoomCtl,playCtl,thumbCtl,rail,panX=0,panY=0,dragging=null,blockClick=false,scale=1;
  const glyphs={zoom:'<circle cx="10" cy="10" r="6.75"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',out:'<circle cx="10" cy="10" r="6.75"/><path d="m15 15 6 6M7 10h6"/>',play:'<path fill="currentColor" stroke="none" d="M6 3.2v17.6L21 12z"/>',pause:'<path stroke-width="4.6" d="M7 4v16M17 4v16"/>',tiles:'<path stroke-width="5" stroke-linecap="butt" d="M3 5h5m2 0h5m2 0h5M3 12h5m2 0h5m2 0h5M3 19h5m2 0h5m2 0h5"/>',exit:'<path d="M4 4l16 16M20 4 4 20"/>'};
  function toolIcon(el,name,title,active){
    if(el.dataset.icon!==name){el.dataset.icon=name;el.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3" fill="none" stroke-linecap="round">'+glyphs[name]+'</svg>'}
    el.title=title;el.setAttribute('aria-label',title);
    if(active!==undefined)el.setAttribute('aria-pressed',String(active));
  }
  function scheduleSlide(){
    clearTimeout(cycleTimer);
    if(playing&&dialog.open&&!document.hidden&&!image.hidden&&image.complete&&image.naturalWidth)cycleTimer=setTimeout(()=>{if(playing&&dialog.open)show(selected+1,true)},4000);
  }
  function autoPlay(on){
    playing=!!on;if(playing&&expanded)zoomPhoto(false);
    toolIcon(playCtl,playing?'pause':'play',playing?'Приостановить слайд-шоу':'Запустить слайд-шоу',playing);
    counter.setAttribute('aria-live',playing?'off':'polite');scheduleSlide();
  }
  function movePhoto(){
    const stage=image.parentElement,x=Math.max(0,(image.offsetWidth*scale-stage.clientWidth)/2),y=Math.max(0,(image.offsetHeight*scale-stage.clientHeight)/2);
    panX=Math.max(-x,Math.min(x,panX));panY=Math.max(-y,Math.min(y,panY));
    image.style.transform=expanded?'translate3d('+panX+'px,'+panY+'px,0) scale('+scale+')':'';
  }
  function zoomPhoto(on){
    if(on&&(image.hidden||!image.naturalWidth))return;
    if(on)autoPlay(false);
    expanded=!!on;panX=panY=0;dragging=null;gesture=null;
    toolIcon(zoomCtl,on?'out':'zoom',on?'Уменьшить фото':'Увеличить фото',!!on);
    image.setAttribute('aria-pressed',String(!!on));image.title=zoomCtl.title;image.setAttribute('aria-label',image.title+' — '+image.alt);
    dialog.classList.toggle('is-zoomed',expanded);fitPhoto();movePhoto();
  }
  function fitPhoto(){
    if(!dialog.open||image.hidden||!image.naturalWidth||!frames[selected])return;
    const stage=image.parentElement,style=getComputedStyle(stage),ratio=image.naturalWidth/image.naturalHeight;
    const available=stage.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight);
    const width=Math.floor(Math.min(available,stage.clientHeight*ratio,image.naturalWidth,frames[selected].detail||Infinity));
    if(width<1)return;
    image.style.width=width+'px';image.style.height=Math.round(width/ratio)+'px';
    image.classList.toggle('ae-edge-detail',!!frames[selected].detail && width>720 && !expanded);
    scale=expanded?Math.max(1.5,Math.min(3,image.naturalWidth/width)):1;
    zoomCtl.disabled=false;movePhoto();
    // The image is centred. Panning is clamped on each axis to keep the stage covered.
  }
  function highlightSlide(){
    if(rail.hidden)return;
    for(const child of rail.children)child.removeAttribute('aria-current');
    const chosen=rail.children[selected];
    if(chosen){chosen.setAttribute('aria-current','true');chosen.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})}
  }
  function thumbs(on){
    rail.hidden=!on;dialog.classList.toggle('with-tiles',on);
    thumbCtl.setAttribute('aria-expanded',String(on));
    toolIcon(thumbCtl,'tiles',on?'Скрыть миниатюры':'Показать миниатюры',on);
    if(on&&!rail.childElementCount)frames.forEach((item,i)=>{
      const button=document.createElement('button'),pic=document.createElement('img');
      button.type='button';button.title=(i+1)+' / '+frames.length+' · '+item.caption;
      button.setAttribute('aria-label','Фото '+(i+1)+'. '+item.caption);
      pic.alt='';pic.decoding='async';pic.loading='lazy';pic.fetchPriority='low';
      const url=previewUrl(item,true)||item.source||qualityUrl(item);
      pic.onerror=()=>{pic.onerror=null;if(item.source)pic.src=item.backup||item.source};
      pic.src=url;button.append(pic);rail.append(button);button.addEventListener('click',()=>show(i));
    });
    requestAnimationFrame(()=>{if(dialog.open){fitPhoto();highlightSlide()}});
  }
  function setupPhoto(){
    const tools=document.createElement('div');tools.className='ae-tools';tools.setAttribute('role','group');tools.setAttribute('aria-label','Управление просмотром');
    close.before(tools);
    function makeTool(name,fn){const b=document.createElement('button');b.type='button';b.className='ae-tool-'+name;b.addEventListener('click',fn);tools.append(b);return b}
    zoomCtl=makeTool('zoom',()=>zoomPhoto(!expanded));playCtl=makeTool('play',()=>autoPlay(!playing));thumbCtl=makeTool('thumbs',()=>thumbs(rail.hidden));
    tools.append(close);toolIcon(close,'exit','Закрыть галерею');
    rail=document.createElement('div');rail.id='ae-thumbs';rail.setAttribute('role','group');rail.setAttribute('aria-label','Все фотографии проекта');thumbCtl.setAttribute('aria-controls',rail.id);dialog.append(rail);
    thumbs(false);autoPlay(false);zoomPhoto(false);
    image.tabIndex=0;image.draggable=false;image.setAttribute('role','button');
    image.addEventListener('error',()=>{if(dialog.open&&image.hasAttribute('src')){autoPlay(false);image.hidden=true;status.textContent='Не удалось загрузить фото. Перейдите к следующему кадру.';status.hidden=false}});
    image.addEventListener('load',()=>{fitPhoto();scheduleSlide()});
    image.addEventListener('pointerdown',e=>{
      blockClick=false;
      if(!expanded||!e.isPrimary||e.button!==0)return;
      dragging={id:e.pointerId,x:e.clientX,y:e.clientY,a:panX,b:panY};image.setPointerCapture(e.pointerId);
    });
    image.addEventListener('pointermove',e=>{
      if(!dragging||e.pointerId!==dragging.id)return;
      let x=e.clientX-dragging.x,y=e.clientY-dragging.y;
      if(!blockClick && Math.hypot(x,y)<5)return;
      blockClick=true;panX=dragging.a+x;panY=dragging.b+y;movePhoto();
    });
    image.addEventListener('lostpointercapture',()=>{dragging=null});
    image.addEventListener('click',()=>{if(!blockClick)zoomPhoto(!expanded);blockClick=false});
    image.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoomPhoto(!expanded)}});
    document.addEventListener('visibilitychange',scheduleSlide);
    dialog.addEventListener('close',()=>{autoPlay(false);thumbs(false);rail.replaceChildren();zoomPhoto(false);blockClick=false});
    if(typeof ResizeObserver==='function')new ResizeObserver(fitPhoto).observe(image.parentElement);
    else window.addEventListener('resize',fitPhoto);
  }
  function createGallery(){
    if(dialog)return true;
    if(typeof HTMLDialogElement==='undefined'||typeof HTMLDialogElement.prototype.showModal!=='function')return false;
    dialog=document.createElement('dialog');dialog.id='ae-gallery';dialog.setAttribute('aria-label','Просмотр фотографий проекта');
    dialog.innerHTML='<div class="ae-gallery-top"><span class="ae-gallery-count" aria-live="polite"></span><button type="button" class="ae-gallery-close" aria-label="Закрыть галерею">×</button></div><div class="ae-gallery-stage"><img class="ae-gallery-image" alt=""/><p class="ae-gallery-error" role="status" aria-live="polite" hidden>Загрузка изображения…</p><button type="button" class="ae-gallery-prev" aria-label="Предыдущее фото">‹</button><button type="button" class="ae-gallery-next" aria-label="Следующее фото">›</button></div><p class="ae-gallery-caption"></p>';
    dialog.insertAdjacentHTML('beforeend','<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" style="position:absolute;pointer-events:none"><defs><filter id="ae-detail-filter" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="1.15" edgeMode="duplicate" result="low"/><feComposite in="SourceGraphic" in2="low" operator="arithmetic" k2="1.52" k3="-0.52"/></filter></defs></svg>');
    document.body.appendChild(dialog);image=dialog.querySelector('.ae-gallery-image');counter=dialog.querySelector('.ae-gallery-count');caption=dialog.querySelector('.ae-gallery-caption');status=dialog.querySelector('.ae-gallery-error');close=dialog.querySelector('.ae-gallery-close');previous=dialog.querySelector('.ae-gallery-prev');next=dialog.querySelector('.ae-gallery-next');
    setupPhoto();
    previous.addEventListener('click',function(){show(selected-1)});next.addEventListener('click',function(){show(selected+1)});close.addEventListener('click',galleryClose);
    dialog.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'){e.preventDefault();show(selected-1)}else if(e.key==='ArrowRight'){e.preventDefault();show(selected+1)}else if(e.key==='Escape'){e.preventDefault();galleryClose()}});
    dialog.addEventListener('close',function(){request++;frames=[];gesture=null;image.removeAttribute('src');document.documentElement.classList.remove('ae-gallery-open');document.body.classList.remove('ae-gallery-open');if(restoreFocus&&restoreFocus.isConnected)restoreFocus.focus({preventScroll:true});restoreFocus=null});
    var target=dialog.querySelector('.ae-gallery-stage');
    target.addEventListener('pointerdown',function(e){if(!expanded&&e.pointerType==='touch'&&!e.target.closest('button'))gesture={x:e.clientX,y:e.clientY}});
    target.addEventListener('pointerup',function(e){if(gesture){var dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;gesture=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)show(selected+(dx<0?1:-1))}});
    target.addEventListener('pointercancel',function(){gesture=null});
    return true;
  }
  function show(index,automatic){
    clearTimeout(cycleTimer);if(!automatic)autoPlay(false);
    if(!frames.length)return;selected=(index+frames.length)%frames.length;
    var item=frames[selected],serial=++request;
    image.alt=item.caption;caption.textContent=image.alt;counter.textContent=(selected+1)+' / '+frames.length;previous.hidden=next.hidden=frames.length<2;
    image.hidden=true;zoomPhoto(false);zoomCtl.disabled=true;highlightSlide();
    image.removeAttribute('src');
    image.classList.remove('ae-edge-detail');
    status.textContent='Загрузка изображения…';status.hidden=false;
    media(item).then(function(src){
      if(serial!==request||frames[selected]!==item)return;
      image.src=src;
      image.hidden=false;status.hidden=true;
      if(image.complete){fitPhoto();scheduleSlide()}
    }).catch(function(){
      if(serial!==request||frames[selected]!==item)return;
      autoPlay(false);image.hidden=true;status.textContent='Не удалось загрузить фото. Перейдите к следующему кадру и вернитесь.';status.hidden=false;
    });
  }
  const openGallery=function(el){
    var card=el.closest('.portfolio-item');if(!card||!card.querySelector('.ae-photo-carousel'))return true;
    var s=state(card),index=Number(el.dataset.aeIndex);if(!Number.isInteger(index)||index<0||index>=s.items.length)index=s.index;
    if(!createGallery())return true;
    if(dialog.open)return false;
    restoreFocus=el;frames=s.items;show(index,false);dialog.showModal();document.documentElement.classList.add('ae-gallery-open');document.body.classList.add('ae-gallery-open');close.focus({preventScroll:true});return false;
  };
  section.addEventListener('click',function(e){
    var card=e.target.closest('.portfolio-item');if(!card||!card.querySelector('.ae-photo-carousel'))return;
    var s=state(card), control=e.target.closest('[data-ae-action]');
    if(control){e.preventDefault();var action=control.dataset.aeAction;
      if(action==='prev'||action==='next')selectCard(card,s.index+(action==='next'?1:-1));
      else if(action==='thumb')selectCard(card,Number(control.dataset.aeIndex));

      else if(action==='open'){if(Date.now()<s.suppressUntil)return;if(openGallery(control)===true&&control.href)location.href=control.href}
    }
  });
  section.addEventListener('keydown',function(e){
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;var target=e.target.closest('.ae-photo-carousel');if(!target)return;
    var card=target.closest('.portfolio-item'),s=state(card);e.preventDefault();selectCard(card,s.index+(e.key==='ArrowRight'?1:-1));
  });
  section.addEventListener('pointerdown',function(e){var target=e.target.closest('.ae-photo-open');if(!target||e.pointerType!=='touch')return;var card=target.closest('.portfolio-item');state(card).swipe={x:e.clientX,y:e.clientY}});
  section.addEventListener('pointerup',function(e){var card=e.target.closest('.portfolio-item');if(!card||!card.querySelector('.ae-photo-carousel'))return;var s=state(card);if(!s.swipe)return;var dx=e.clientX-s.swipe.x,dy=e.clientY-s.swipe.y;s.swipe=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4){s.suppressUntil=Date.now()+500;selectCard(card,s.index+(dx<0?1:-1))}});
  section.addEventListener('pointercancel',function(e){var card=e.target.closest('.portfolio-item');if(card&&card.querySelector('.ae-photo-carousel'))state(card).swipe=null});
})();

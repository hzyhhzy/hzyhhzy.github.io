(function(){
"use strict";
const chunks=[[0,4490629,146953,"a429330484fb3759fb54","opening"],[-1,0,62557,"737afc3fd3be221d34e6","little"],[-1,0,8820,"1f62e81f444259f1efc3","first-25-29-58"],[-1,0,8969,"e0130d75b7808cd3c556","first-27-27-58"],[-1,0,1191,"9d6142c21eae60ff1ccc","first-23-29-59"],[-1,0,1252,"31a462fe02446dc139aa","first-23-31-59"],[-1,0,27115,"e9da39955a33332bdde9","first-24-30-59"],[-1,0,1220,"65b688e47103146ccb4e","first-25-27-59"],[-1,0,1278,"7bd919cd79ce29aa4e32","first-25-29-59"],[-1,0,17638,"97b6cca6e5b2896443e0","first-25-30-59"],[-1,0,3097,"cb053ffd9d74cea60f40","first-26-26-59"],[-1,0,833,"ddc0b355cacb3309c0b2","first-26-27-59"],[-1,0,26979,"6f97e408a732db8b19bf","first-26-28-59"],[-1,0,19332,"229d4c94dad9416f371b","first-26-29-59"],[-1,0,17476,"b728bc6c120beae4188c","first-27-28-59"],[-1,0,901,"26c3535e167a2f60ee52","first-23-32-60"],[-1,0,1004,"d2d11b1cf5a448a88dd7","first-24-31-60"],[-1,0,1292,"d3a96ee54ba8d4b63966","first-23-33-61"],[-1,0,2497,"7174b85a1d7db95c5d24","deal-11-15-28"],[-1,0,1932,"43dfe02d0dc104f1bae0","pin-11-15-28"],[-1,0,313,"18cbb6b0c91cf3ab1707","mid-11-15-29"],[-1,0,11343,"aa87880aeebadcb09b55","relay-11-15"],[-1,0,1719,"5bff2824ae77851d81ec","start-11-15"],[-1,0,6706,"8dbba898ef4b6906a6dd","deal-11-16-29"],[-1,0,4574,"c78312b4c0701462ef80","pin-11-16-29"],[-1,0,444,"6f7557b209d967e9578d","mid-11-16-30"],[-1,0,5851,"89c4708fbee9d0b24a3d","relay-11-16"],[-1,0,831,"155fe90669521b316954","start-11-16"],[-1,0,34187,"720819195352f91fabca","deal-12-14-28"],[-1,0,9479,"42790d51bbcfa7d1bc31","pin-12-14-28"],[-1,0,4868,"66a74a15db1ec0749f57","mid-12-14-29"],[-1,0,30305,"46aeabf83a898feccfd4","relay-12-14"],[-1,0,4356,"75df09e7d0296032da32","start-12-14"],[-1,0,10762,"2af0bbcdbea87db69d34","deal-12-15-29"],[-1,0,6012,"5cde52afb241863454ae","mid-12-15-30"],[-1,0,24921,"485b3d749802348e8d3a","relay-12-15"],[-1,0,2859,"12359bc1e992cdf9c04e","start-12-15"],[-1,0,34011,"bfc551d0c75d17068ad7","deal-13-13-28"],[-1,0,17499,"6cc468ee61dfd8b5efe2","pin-13-13-28"],[-1,0,8724,"28b24dd0507e9b1e26ce","mid-13-13-29"],[-1,0,19345,"1d8a58a54d103baff3b9","relay-13-13"],[-1,0,3228,"094270570e866e0f42c9","start-13-13"],[-1,0,38375,"237b739a3ed95d108d85","deal-13-14-29"],[-1,0,11738,"5d8948e67112b809e0f9","pin-13-14-29"],[-1,0,10581,"68ed97d1034ca95397e5","mid-13-14-30"],[-1,0,27344,"5410b16da71cf59ad286","relay-13-14"],[-1,0,3583,"b07c409476312d84512b","start-13-14"]],brief={"claim":174,"leaves":492619,"open":{"root":0,"P":[[-16,12,1,2,3,4,5,6,7,8],[15,-11,9,10,11,12,13,14,15,16],[15,-11,10,17,12,18,19,13,20,21],[15,12,22,23,24,25,26,27,28,29],[13,12,30,31,32,33,34,35,36,37],[13,12,38,39,35,34,31,30,40,41],[15,13,42,43,44,45,46,47,48,49],[13,12,50,37,51,36,40,52,32,30],[15,-11,16,21,15,20,53,54,12,10],[15,16],[-16,15],[15,12],[15,11],[13,-12],[15,14],[15,12],[15,15],[-16,15],[-16,-13],[-16,14],[-16,-11],[-16,15],[15,-13],[-16,-11],[15,-15],[15,-15],[-13,12],[15,-15],[-12,-16],[15,13],[14,-11],[-16,-12],[13,-16],[-16,-16],[-16,-14],[13,-14],[13,-16],[-16,-11],[13,-11],[-16,-11],[13,-14],[13,-11],[15,-12],[15,-10],[15,-14],[15,-14],[15,11],[15,-14],[15,-14],[17,13],[16,12],[13,-17],[15,11],[-16,-10],[15,14]]}},examples={"best":{"path":[8383,8255,8256,8385,8257,8386,8514,8515,8642,8515,8642,8769,8770,8643,8642,8769,8770,8898,8897,9026,9153,9024,9151,9024,8896,8897,9026,9027,9155,9027,9154,9282,9153,9026,8898,9026,8897,8768,8895,9024,9025,8898,8771,8642,8769,8770,8897,9025,9153,9281,9408,9407,9535,9663,9662,9534,9662,9791,9919,9790,9919,9792,9920,9793,9665,9793,9921,9794,9921,9922,9793,9666,9537,9408,9537,9665,9664,9663,9662,9535,9408,9536,9665,9537,9666,9793,9666,9537,9666,9539,9666,9793,9792,9793,9921,9792,9665,9536,9535,9662,9789,9790,9789,9661,9790,9661,9533,9405,9533,9406,9279,9278,9151,9279,9280,9408,9536,9537,9665,9664,9793,9794,9921,9792,9920,9793,9921,9793,9664,9663,9790,9662,9790,9663,9662,9791,9663,9791,9663,9791,9790,9662,9790,9663,9534,9407,9278,9279,9278,9407,9280,9408,9536,9535,9536,9664,9663,9792,9664,9535,9662,9534,9533,9406,9535,9406,9534,9535,9534,9406,9534,9535,9536],"start":0,"turns":174,"choice":4,"bounds":[-13,-14,28,29],"outline":[6578,6706,6834,6863,6962,6991,7090,7119,7218,7247,7346,7375,7474,7503,7602,7631,7730,7759,7858,7887,7986,8015,8114,8143,8242,8271,8370,8399,8498,8527,8626,8655,8754,8783,8882,8911,9010,9039,9138,9167,9266,9295,9394,9423,9522,9551,9650,9679,9778,9807,9906,9935,10034,10162,6579,10163,6580,10164,6581,10165,6582,10166,6583,10167,6584,10168,6585,10169,6586,10170,6587,10171,6588,10172,6589,10173,6590,10174,6591,10175,6592,10176,6593,10177,6594,10178,6595,10179,6596,10180,6597,10181,6598,10182,6599,10183,6600,10184,6601,10185,6602,10186,6603,10187,6604,10188,6605,10189,6606,10190,6734,6862,10062,9934],"log":[[6220,0,0,0],[10188,0,0,0],[6604,0,0,0],[6578,0,0,0],[6581,1,0,0],[6580,1,0,0],[10166,1,0,0],[10164,1,0,0],[10163,1,0,0],[6605,1,0,0],[7119,1,0,0],[10189,1,0,0],[9679,1,0,0],[6706,2,1,0],[6834,2,1,0],[6863,2,1,0],[6962,2,1,0],[6991,2,1,0],[7090,2,1,0],[7218,2,1,0],[7247,2,1,0],[7346,2,1,0],[7375,2,1,0],[7474,2,1,0],[7503,2,1,0],[7602,2,1,0],[7631,2,1,0],[7730,2,1,0],[7759,2,1,0],[7858,2,1,0],[7887,2,1,0],[7986,2,1,0],[8015,2,1,0],[8114,2,1,0],[8143,2,1,0],[8242,2,1,0],[8271,2,1,0],[8370,2,1,0],[8399,2,1,0],[8498,2,1,0],[8527,2,1,0],[8626,2,1,0],[8655,2,1,0],[8754,2,1,0],[8783,2,1,0],[8882,2,1,0],[8911,2,1,0],[9010,2,1,0],[9039,2,1,0],[9138,2,1,0],[9167,2,1,0],[9266,2,1,0],[9295,2,1,0],[10175,2,0,0],[10174,2,0,0],[9394,2,1,0],[9423,2,1,0],[9522,2,1,0],[10176,2,0,0],[9551,2,1,0],[10173,2,0,0],[9650,2,1,0],[10177,2,0,0],[9778,2,1,0],[10178,2,0,0],[9807,2,1,0],[9906,2,1,0],[9935,2,1,0],[10179,2,0,0],[10034,2,1,0],[10162,2,1,0],[6579,2,1,0],[10165,2,1,0],[6582,2,1,0],[6583,2,1,0],[10167,2,1,0],[6584,2,1,0],[10168,2,1,0],[6585,2,1,0],[10169,2,1,0],[6586,2,1,0],[10170,2,1,0],[6587,2,1,0],[10171,2,1,0],[6588,2,1,0],[10172,2,1,0],[6589,2,1,0],[6590,2,1,0],[6591,2,1,0],[6592,2,1,0],[6593,2,1,0],[6594,2,1,0],[6595,2,1,0],[6596,2,1,0],[10180,2,1,0],[6597,2,1,0],[10181,2,1,0],[6598,2,1,0],[10182,2,1,0],[6599,2,1,0],[10183,2,1,0],[6600,2,1,0],[10184,2,1,0],[6601,2,1,0],[10185,2,1,0],[6602,2,1,0],[10186,2,1,0],[6603,2,1,0],[10187,2,1,0],[6606,2,1,0],[10190,2,0,0],[6734,2,0,0],[6862,2,0,0],[8387,3,0,2],[8386,3,0,2],[8385,3,0,2],[8641,3,0,2],[8389,3,0,2],[8513,3,0,2],[8769,3,0,2],[8897,3,0,2],[9025,3,0,2],[8257,3,0,2],[9153,3,0,2],[8383,3,0,2],[8384,3,0,2],[9281,3,0,2],[9537,3,0,2],[9409,3,0,2],[9921,3,0,2],[8382,3,0,2],[9793,3,0,2],[10049,3,0,2],[9665,3,0,2],[8381,3,0,2],[8380,4,0,9],[8379,4,0,8],[8378,4,0,7],[8377,4,0,6],[8376,4,0,5],[8375,4,0,4],[8374,5,0,3],[8373,5,0,2],[8372,5,0,1],[8371,5,0,0],[9274,5,0,0],[9276,5,0,0],[9277,5,0,0],[9275,5,0,0],[9018,5,0,0],[8762,5,0,0],[8890,5,0,0],[9402,5,0,0],[9530,5,0,0],[9278,5,0,0],[9279,6,0,0],[9658,6,0,0],[9786,6,0,0],[9914,6,0,0],[10042,6,0,0],[9280,6,0,0],[9660,7,0,0],[9661,7,0,0],[9917,7,0,0],[9662,7,0,0],[9663,7,0,0],[9405,7,0,0],[9659,7,0,0],[9664,7,0,0],[9533,7,0,0],[9407,7,0,0],[9406,7,0,0],[9408,7,0,0],[9535,7,0,0]],"events":[[0,null,0,0],[4,[27,28],0,0],[135,[13,14],0,0],[155,[6,6],0,0]]},"rush":{"path":[8257,8258,8259,8260,8261,8262,8263,8264,8265,8266,8267,8268,8269,8270,8271,8272,8273,8274,8402,8530,8658,8786,8914,9042,9170,9298,9426,9554,9682,9810,9938,10066,10065,10064,10063,10062,10061,10060,10059,10058,10057,10056,10055,10054,10053,10052,10051,10050,10049,10048,10047,10046,10045,10044,10043,10042,9914,9786,9658,9530,9402,9274,9146,9018,8890,8762,8634,8506,8378,8250,8122,7994,7866,7738,7610,7482,7354,7226,7098,6970,6842,6714,6586,6458,6330,6331,6332,6333,6334,6335,6336,6337,6338,6339,6340,6341,6342,6343,6344,6345,6346,6347,6348,6349,6350,6351,6352,6353,6354,6482,6610,6738,6866,6994,7122,7250,7378,7506,7634,7762,7890,8018,8146,8274,8402,8530,8658,8786,8914,9042,9170,9298,9426,9554,9682,9810,9938,10066,10065,10064,10063,10062,10061,10060,10059,10058,10057,10056,10055,9927,9799,9671,9543,9415,9416,9417,9418,9419,9420,9421,9549,9677,9805,9933,10061,10060,10059,10058,10057,10056,10055,10056,10057],"start":0,"turns":174,"choice":6,"bounds":[-16,-7,31,26],"outline":[6201,6227,6329,6355,6457,6483,6585,6611,6713,6739,6841,6867,6969,6995,7097,7123,7225,7251,7353,7379,7481,7507,7609,7635,7737,7763,7865,7891,7993,8019,8121,8147,8249,8275,8377,8403,8505,8531,8633,8659,8761,8787,8889,8915,9017,9043,9145,9171,9273,9299,9401,9427,9529,9555,9657,9683,9785,9811,9913,9939,10041,10067,10169,10195,6202,10170,6203,10171,6204,10172,6205,10173,6206,10174,6207,10175,6208,10176,6209,10177,6210,10178,6211,10179,6212,10180,6213,10181,6214,10182,6215,10183,6216,10184,6217,10185,6218,10186,6219,10187,6220,10188,6221,10189,6222,10190,6223,10191,6224,10192,6225,10193,6226,10194],"log":[[6220,0,0,0],[10165,0,0,0],[6223,0,0,0],[6201,0,0,0],[10191,0,0,0],[6203,0,0,0],[6204,1,0,0],[10173,1,0,0],[10171,1,0,0],[10170,1,0,0],[6225,1,0,0],[6226,1,0,0],[10193,1,0,0],[10194,1,0,0],[8275,2,0,0],[8147,2,0,0],[8403,2,0,0],[6227,2,1,0],[6329,2,1,0],[8531,2,0,0],[8659,2,0,0],[8787,2,0,0],[8915,2,0,0],[9043,2,0,0],[9171,2,0,0],[9299,2,0,0],[9427,2,0,0],[9555,2,0,0],[9683,2,0,0],[9811,2,0,0],[9939,2,0,0],[10067,2,0,0],[10195,2,0,0],[10192,2,0,0],[6355,2,1,0],[10190,2,0,0],[10189,2,0,0],[10188,2,0,0],[10187,2,0,0],[10186,2,0,0],[10185,2,0,0],[10184,2,0,0],[10183,2,0,0],[10182,2,0,0],[10181,2,0,0],[10180,2,0,0],[10179,2,0,0],[10178,2,0,0],[10177,2,0,0],[10176,2,0,0],[10175,2,0,0],[10174,2,0,0],[10172,2,0,0],[10041,2,0,0],[9913,2,0,0],[6457,2,1,0],[10169,2,0,0],[9785,2,0,0],[9657,2,0,0],[9529,2,0,0],[9401,2,0,0],[9273,2,0,0],[9145,2,0,0],[9017,2,0,0],[8889,2,0,0],[8761,2,0,0],[8633,2,0,0],[8505,2,0,0],[8377,2,0,0],[8249,2,0,0],[8121,2,0,0],[7993,2,0,0],[7865,2,0,0],[7737,2,0,0],[7609,2,0,0],[7481,2,0,0],[7353,2,0,0],[7225,2,0,0],[7097,2,0,0],[6969,2,0,0],[6841,2,0,0],[6713,2,0,0],[6585,2,0,0],[6483,2,1,0],[6611,2,1,0],[6202,2,0,0],[6739,2,1,0],[6205,2,0,0],[6206,2,0,0],[6207,2,0,0],[6208,2,0,0],[6209,2,0,0],[6210,2,0,0],[6211,2,0,0],[6212,2,0,0],[6213,2,0,0],[6214,2,0,0],[6215,2,0,0],[6216,2,0,0],[6217,2,0,0],[6218,2,0,0],[6219,2,0,0],[6867,2,1,0],[6221,2,0,0],[6222,2,0,0],[6995,2,1,0],[6224,2,0,0],[7123,2,1,0],[7251,2,1,0],[7379,2,1,0],[7507,2,0,0],[7635,2,0,0],[7763,2,0,0],[7891,2,0,0],[8019,2,0,0],[8134,3,0,0],[7878,3,0,0],[8006,3,0,0],[8262,3,0,0],[7750,3,0,0],[8264,3,0,0],[8266,3,0,0],[8263,3,0,0],[8265,3,0,0],[8518,3,0,0],[8267,3,0,0],[8268,3,0,0],[8269,3,0,0],[8270,3,0,0],[8272,3,0,0],[8273,3,0,0],[8390,3,0,0],[8271,3,0,0],[8274,3,0,0],[8774,3,0,0],[8646,4,0,10],[8902,4,0,9],[9030,4,0,8],[9158,4,0,7],[9414,4,0,6],[9542,4,0,5],[9670,4,0,4],[9286,5,0,3],[9798,5,0,2],[9289,5,0,2],[9290,5,0,2],[9926,5,0,1],[10054,5,0,0],[9422,6,0,0],[9294,6,0,0],[9550,6,0,0],[9678,6,0,0],[9806,6,0,0],[9288,6,0,0],[9287,6,0,0],[9934,6,0,0],[10062,6,0,0],[9291,6,0,0],[9292,6,0,0],[9293,6,0,0],[9804,7,0,0],[9802,7,0,0],[9546,7,0,0],[9674,7,0,0],[9805,7,0,0],[9676,7,0,0],[9930,7,0,0],[9932,7,0,0],[9929,7,0,0],[9928,7,0,0],[9927,7,0,0],[10058,7,0,0],[9931,7,0,0],[10056,7,0,0]],"events":[[0,null,0,0],[6,[30,25],0,0],[115,[25,30],115,0],[135,[12,14],115,0],[148,[6,7],115,0]]},"early":{"path":[8257,8385,8386,8258,8259,8260,8131,8002,8131,8002,8129,8256,8255,8128,8000,8127,8256,8127,8000,7999,8128,7999,8000,7872,7871,7870,7999,8000,8127,8254,8253,8381,8254,8381,8382,8254,8253,8126,8254,8127,8126,7997,7870,7741,7614,7741,7868,7741,7612,7483,7484,7356,7228,7357,7485,7486,7358,7485,7358,7485,7486,7613,7612,7483,7484,7612,7741,7740,7741,7613,7742,7613,7484,7356,7484,7357,7358,7487,7360,7489,7361,7362,7363,7491,7619,7490,7361,7490,7619,7490,7489,7490,7363,7236,7107,6979,7108,7109,7236,7237,7108,6981,7109,6982,6983,6856,6984,6983,7112,7113,6985,6857,6856,6985,6984,7112,7239,7240,7368,7495,7494,7367,7240,7241,7240,7241,7240,7111,6982,7109,7238,7111,7110,6981,6980,6981,6853,6982,7111,7112,7240,7111,7238,7365,7494,7365,7493,7621,7493,7622,7493,7492,7620,7749,7622,7621,7748,7876,7877,8004,7876,8004,7876,8004,8005,7876,8005],"start":111,"turns":168,"choice":4,"bounds":[-16,-11,31,26],"outline":[6197,6325,6453,6479,6581,6607,6709,6735,6837,6863,6965,6991,7093,7119,7221,7247,7349,7375,7477,7503,7605,7631,7733,7759,7861,7887,7989,8015,8117,8143,8245,8271,8373,8399,8501,8527,8629,8655,8757,8783,8885,8911,9013,9039,9141,9167,9269,9295,9397,9423,9525,9551,9653,9679,9781,9807,9909,9935,10037,10063,10165,10191,6198,10166,6199,10167,6200,10168,6201,10169,6202,10170,6203,10171,6204,10172,6205,10173,6206,10174,6207,10175,6208,10176,6209,10177,6210,10178,6211,10179,6212,10180,6213,10181,6214,10182,6215,10183,6216,10184,6217,10185,6218,10186,6219,10187,6220,10188,6221,10189,6222,10190,6350,6478],"log":[[6220,0,0,0],[10165,0,0,0],[10190,0,0,0],[10188,0,0,0],[6201,1,0,0],[6199,1,0,0],[6198,1,0,0],[10168,1,0,0],[10167,1,0,0],[6221,1,0,0],[6735,1,0,0],[10189,1,0,0],[6197,2,1,0],[6325,2,1,0],[6453,2,1,0],[6479,2,1,0],[6581,2,1,0],[6607,2,1,0],[6709,2,1,0],[6837,2,1,0],[6863,2,1,0],[6965,2,1,0],[6991,2,1,0],[7093,2,1,0],[7119,2,1,0],[7221,2,1,0],[7247,2,1,0],[7349,2,1,0],[7375,2,1,0],[7477,2,1,0],[7503,2,1,0],[7605,2,1,0],[7631,2,1,0],[7733,2,1,0],[7759,2,1,0],[7861,2,1,0],[7887,2,1,0],[7989,2,1,0],[8015,2,1,0],[8117,2,1,0],[8143,2,1,0],[8245,2,1,0],[8271,2,1,0],[8373,2,1,0],[8399,2,1,0],[8501,2,1,0],[8527,2,1,0],[8629,2,1,0],[8655,2,1,0],[8757,2,1,0],[8783,2,1,0],[8885,2,1,0],[8911,2,1,0],[9013,2,1,0],[9039,2,1,0],[9141,2,1,0],[9167,2,1,0],[9269,2,1,0],[9295,2,1,0],[9397,2,1,0],[9423,2,1,0],[9525,2,1,0],[9551,2,1,0],[9653,2,1,0],[9679,2,1,0],[9781,2,1,0],[9807,2,1,0],[9909,2,1,0],[9935,2,1,0],[10037,2,1,0],[10063,2,1,0],[10191,2,1,0],[10166,2,1,0],[6200,2,1,0],[10169,2,1,0],[6202,2,1,0],[10170,2,1,0],[6203,2,1,0],[10171,2,1,0],[6204,2,1,0],[10172,2,1,0],[6205,2,1,0],[10173,2,1,0],[6206,2,1,0],[10174,2,1,0],[6207,2,1,0],[10175,2,1,0],[6208,2,1,0],[10176,2,1,0],[6209,2,1,0],[10177,2,1,0],[6210,2,1,0],[10178,2,1,0],[6211,2,1,0],[10179,2,1,0],[6212,2,1,0],[10180,2,1,0],[6213,2,1,0],[10181,2,1,0],[6214,2,1,0],[10182,2,1,0],[6215,2,1,0],[10183,2,1,0],[6216,2,1,0],[10184,2,1,0],[6217,2,1,0],[10185,2,1,0],[6218,2,1,0],[10186,2,1,0],[6219,2,0,0],[10187,2,0,0],[8131,3,0,3],[8130,3,0,3],[8132,3,0,3],[8129,3,0,3],[7874,3,0,3],[7618,3,0,3],[8133,3,0,3],[6222,3,0,2],[8134,3,0,2],[6350,3,0,1],[6978,4,0,20],[8135,4,0,19],[8136,4,0,18],[8137,4,0,17],[8138,4,0,16],[8139,4,0,15],[8140,4,0,14],[8141,4,0,13],[7234,4,0,12],[8142,4,0,11],[8002,4,0,10],[7746,4,0,9],[6722,4,0,8],[7106,4,0,7],[6850,4,0,6],[6594,4,0,5],[6466,4,0,4],[6478,4,0,3],[7490,5,0,2],[7237,5,0,2],[7239,5,0,2],[7240,5,0,2],[7241,5,0,2],[7236,5,0,2],[7238,5,0,2],[7362,5,0,1],[7242,6,0,1],[7370,6,0,1],[7498,6,0,1],[7626,6,0,1],[7754,6,0,1],[7882,6,0,1],[8010,6,0,1],[7235,6,0,1],[7495,7,0,1],[7494,7,0,1],[7622,7,0,1],[7750,7,0,1],[7878,7,0,1],[7877,7,0,1],[7620,7,0,1],[8006,7,0,1],[7748,7,0,1],[7621,7,0,1],[7747,7,0,1],[8004,7,0,1],[7876,7,0,1]],"events":[[0,null,0,0],[4,[30,25],0,0],[111,[25,30],0,0],[121,[12,14],0,1],[138,[12,14],139,1],[147,[6,7],139,1]]}};
// Adaptive binary coding of a breadth-first tree, conditioned on parent,
// sibling and layer. Work per stage stays proportional to the candidate list.
function treeBytes(data,N,encoder=null) {
const src=encoder?Uint8Array.from(data):new Uint8Array(3*N-1);
const counts=src.subarray(0,N),edges=src.subarray(N,2*N-1),levels=src.subarray(2*N-1);
const depth=new Uint8Array(N);
const hist=new Uint32Array(1<<19);
let code=0,span=0xffffffff,k=0;
if(!encoder)for(let i=0;i<5;i++)code=((code<<8)|data[k++])>>>0;
function symbol(group,x,y,z,value){
const a=group<<8,b=1024+((group*256+x)<<8);
const c=0x30400+((Math.imul(y+group*0x10000,2654435761)>>>15)&131071);
const d=0x50400+((Math.imul(z+group*0x10000,3624371917)>>>15)&131071);
let prefix=1;
for(let j=7;j>=0;j--){
const i=a+prefix,m=b+prefix,r=c+prefix,s=d+prefix;
const A=hist[i],B=hist[m],C=hist[r],D=hist[s];
const ca=(A>>>16)+(A&65535),cb=(B>>>16)+(B&65535),cc=(C>>>16)+(C&65535),cd=(D>>>16)+(D&65535);
let p=((A&65535)+0.5)/(ca+1);
p=((B&65535)+p*4)/(cb+4);
p=((C&65535)+p*5)/(cc+5);
p=((D&65535)+p*6)/(cd+6);
const prob=1+((p*4094)|0);
let bit;
if(encoder)bit=encoder.bit(prob,(value>>>j)&1,group);
else{
const cut=(span>>>12)*prob;
bit=+(code>=cut);
if(bit){span-=cut;code-=cut}else span=cut;
while(span<0x1000000){span=(span<<8)>>>0;code=((code<<8)|data[k++])>>>0}
}
const inc=bit?65536:1;
hist[i]=(ca>512?(A>>>1)&0x7fff7fff:A)+inc;
hist[m]=(cb>128?(B>>>1)&0x7fff7fff:B)+inc;
hist[r]=(cc>64?(C>>>1)&0x7fff7fff:C)+inc;
hist[s]=(cd>32?(D>>>1)&0x7fff7fff:D)+inc;
prefix=(prefix<<1)+bit;
}
return prefix-256;
}
if(encoder)levels.fill(0);
let next=1;
for(let i=0;i<N;i++){
const prev=i?edges[i-1]:255;
const l=levels[i]=symbol(0,levels[i],256*levels[i]+prev,levels[i]*256+(levels[i-1]||0),encoder?data[2*N-1+i]:0);
const n=counts[i]=symbol(1,prev,prev*64+depth[i],prev*256+l,counts[i]);
let last=255;
for(let j=0;j<n;j++,next++){
last=edges[next-1]=symbol(2,last===255?prev:last,prev*256+last,(depth[i]<<10)+n*16+j,edges[next-1]);
levels[next]=l;
depth[next]=depth[i]+1;
}
}
if(next!==N)throw Error('Bad tree encoding');
return src;
}
if(typeof module!=='undefined')module.exports={treeBytes};
'use strict';
// The extra column of zero bits keeps horizontal shifts from wrapping at an edge.
function field(w,h) {
const stride=BigInt(w+1),size=w*h;
const bit=Array.from({length:size},(_,i)=>1n<<BigInt(i+Math.floor(i/w)));
const at=(x,y)=>x>=0&&y>=0&&x<w&&y<h?bit[x+y*w]:0n;
const full=bit.reduce((a,b)=>a|b,0n);
function around(x,y,touch=false){
let m=touch?at(x,y):0n;
for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++)if(i||k)m|=at(x+i,y+k);
return m;
}
function neighbors(v){
const band=(v<<1n)|(v>>1n),row=v|band;
return (band|(row<<stride)|(row>>stride))&full;
}
function strip(i,n) {
const q=(n-1)>>1;
return i<q?0:i>n-1-q?3:1+i-q;
}
const gate=i=>i>0?around(i-1,-1):around(-1,-i-1);
const kind=i=>i>0?strip(i-1,w):4+strip(-i-1,h);
const exact=i=>i>0?i-1:w-i-1;
const danger=Array(16).fill(0n),pin=[];
for(let i=0;i<w;i++){
danger[strip(i,w)]|=around(i,-1);danger[8+strip(i,w)]|=around(i,h);
pin.push(around(i,-1));
}
for(let j=0;j<h;j++){
danger[4+strip(j,h)]|=around(-1,j);danger[12+strip(j,h)]|=around(w,j);
pin.push(around(-1,j));
}
const far=[0n,0n];
for(let i=0;i<w;i++)for(let j=0;j<h;j++){
const notch=i>=w-3&&j>=h-3;
if(j===h-1||notch)far[0]|=at(i,j);
if(i===w-1||notch)far[1]|=at(i,j);
}
const rim=danger.slice();
for(const dx of [0,1])for(const dy of [0,1])for(const [i,j] of [[0,0],[0,1],[1,0]]){
rim[3*dx+8*dy]|=around(dx?w-1-i:i,dy?h-1-j:j,true);
}
return {w,h,stride,bit,full,at,neighbors,around,gate,kind,exact,danger,pin,rim,far};
}
function isect(a,b){return (a&b)!==0n}
function countBits(n){let result=0;for(;n!==0;n&=n-1)result++;return result}
function oldKey(ids){return ids.slice().sort((a,b)=>a-b).join(',')}
function readEntries(source) {
const m={};
for(const [k,v] of Object.entries(source))m[k]=BigInt('0x'+v);
return m;
}
function decodeGeometry(data){
const len=new DataView(data.buffer,data.byteOffset).getUint32(0,true);
const meta=JSON.parse(new TextDecoder().decode(data.subarray(4,len+4)));
let p=4+len;
const N=meta.len;
if(data[p]===255){data=treeBytes(data.subarray(p+1),N);p=0}
return {...meta,accept:readEntries(meta.roots),counts:data.subarray(p,p+N),
added:data.subarray(p+N,p+2*N-1),levels:data.subarray(p+2*N-1)};
}
// Decode one spanning tree of the candidate walls, then restore every edge
// that adds exactly one virtual post. The hash only selects a bucket.
// Each match is checked against the full bit set of occupied squares.
function wallGraph(geo,F){
const {len:N,counts,order,added}=geo;
const mask=new Array(N);
const depth=new Uint8Array(N),parent=new Uint32Array(N),last=new Uint16Array(N);
const hash=new Uint32Array(N),salt=new Uint32Array(F.w*F.h);
let seed=35925547;
for(let i=0;i<salt.length;i++) {
seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;salt[i]=seed;
}
const cap=1<<Math.ceil(Math.log2(N*3)),buckets=new Uint32Array(cap);
const children=new Array(N);
let next=1;
mask[0]=0n;
for(let i=0;i<N;i++){
let p=hash[i]&(cap-1);
while(buckets[p])p=(p+1)&(cap-1);
buckets[p]=i+1;
children[i]=[];
for(let j=counts[i];j>0;j--,next++){
const u=order[added[next-1]];
parent[next]=i;last[next]=u;
mask[next]=mask[i]|F.bit[u];hash[next]=hash[i]^salt[u];depth[next]=depth[i]+1;
}
for(let j=i;j!==0;j=parent[j]){
const u=last[j];
let k=(hash[i]^salt[u])&(cap-1);
if(!buckets[k])continue;
const old=mask[i]^F.bit[u];
while(buckets[k]){
const a=buckets[k]-1;
if(mask[a]===old){children[a].push((i<<10)|u);break}
k=(k+1)&(cap-1);
}
}
}
if(next!==N)throw Error('Bad wall geometry');
return {N,mask,depth,children,last,parent};
}
function entryKeys(text) {return text?text.split(',').map(Number):[]}
if(typeof module!=='undefined')module.exports={field,isect,countBits,oldKey,readEntries,decodeGeometry,wallGraph,entryKeys};
// Complete an opening when the prefix DAG reaches a leaf. The checker of the
// original strategy only needs the following conditions: enough matching corner
// posts, sufficient distance, strong tight corners and spare turns for off-wall blocks.
function makeFramePicker(M){
const O=M.open;
const triples=O.edge.map(([shape,posts],id)=>{
const coord=k=>O.indents[shape][k]||[Math.max(0,k),Math.max(0,-k)];
const code=k=>{
const [a,b]=coord(k);
return a&&b?8+a+2*(b-1):a-b+4;
};
const mask=posts.reduce((m,k)=>m|(1<<code(k)),0);
let wall=0;
for(let k=-4;k<=4;k++)wall|=1<<code(k);
return {weak:O.weak[id],mask,wall,id};
});
const choices=[];
function compare(m){
if(choices[m])return choices[m];
const best=[];
for(const {weak,mask,wall,id} of triples){
const hit=countBits(m&mask),lost=countBits(m&~wall);
if(best.some(r=>r.hit>=hit&&r.lost<=lost&&r.weak<=weak))continue;
best.push({id,hit,lost,weak});
}
best.sort((a,b)=>b.hit-a.hit||a.lost-b.lost||a.weak-b.weak);
return choices[m]=best;
}
function test(placed,ax,ay) {
const n=placed.length,d0=17-n;
const X=new Int16Array(n),Y=new Int16Array(n);
for(let i=0;i<n;i++){X[i]=placed[i][0]-ax;Y[i]=placed[i][1]-ay}
const masks=[0,0,0,0];
for(const [w,h,cap] of O.spans) {
if(w<2*d0||h<2*d0)continue;
for(let x=d0-w;x<=-d0;x++)for(let y=d0-h;y<=-d0;y++){
const d=Math.min(-x,-y,x+w,y+h),need=17-d;
let lost=0,hit=0;
masks[0]=masks[1]=masks[2]=masks[3]=0;
for(let j=0;j<n;j++){
let i=X[j]-x,k=Y[j]-y;
if(i<0||k<0||i>w||k>h){if(++lost>cap)break;continue}
const fx=i*2>w,fy=k*2>h;
if(fx)i=w-i;
if(fy)k=h-k;
if(i>4||k>4){if(i&&k&&++lost>cap)break;continue}
if(i&&k&&i+k>3){if(++lost>cap)break;continue}
const code=i&&k?8+i+2*(k-1):i-k+4;
masks[+fx+2*fy]|=1<<code;
hit++;
}
if(lost>cap||hit<need)continue;
const tight=+(-x===d&&-y===d)+2*(w+x===d&&-y===d)+4*(-x===d&&h+y===d)+8*(w+x===d&&h+y===d);
for(const a of compare(masks[0]))for(const b of compare(masks[1]))
for(const c of compare(masks[2]))for(const e of compare(masks[3])){
if(lost+a.lost+b.lost+c.lost+e.lost>cap)continue;
const count=a.hit+b.hit+c.hit+e.hit;
if(count<need)continue;
if(count===need&&(tight&(a.weak+2*b.weak+4*c.weak+8*e.weak)))continue;
return [x+ax,y+ay,w,h,a.id,b.id,c.id,e.id];
}
}
}
throw Error('Uncovered opening');
}
let last='',answer;
function pick(g,xy){
const key=[...g.blocked,g.p].join(',');
if(last===key)return answer;
answer=test([...g.blocked].map(xy),...xy(g.p));last=key;
return answer;
}
return {pick,test};
}
// Short walls are only 11 to 16 cells long. Rebuild the needed mask entries
// from the boundary and the list of safe starts of one-turn-discount tactics.
function shortWalls(meta) {
const seen={};
function make(key,short){
const [a,b]=key.split(',').map(Number),size=a*b;
const all=(1n<<BigInt(size))-1n,unit=BigInt(b);
const seeds=short?meta.lastcut[key].ready:{};
const risk=new Array(1+a+b).fill(0n);
const entry=new Array(2+a+b).fill(0n);
const leftEdge=all/((1n<<unit)-1n),rightEdge=leftEdge<<(unit-1n);
for(let i=0;i<a;i++)for(let j=0;j<b;j++){
const bit=1n<<BigInt(i*b+j);
if(!j)for(let k=i;k<=Math.min(a,i+2);k++)risk[k]|=bit;
if(!i)for(let k=j;k<=Math.min(b,j+2);k++)risk[k===0?0:a+k]|=bit;
for(const ticket of Object.keys(seeds))if(seeds[ticket][i+j*a]>=0)entry[+ticket]|=bit;
}
function attack(bad){
const band=((bad&~rightEdge)<<1n)|((bad&~leftEdge)>>1n);
return band|((band|bad)<<unit)|((band|bad)>>unit);
}
const table=new Array(1<<risk.length);
function post(m){
const hit=table[m];
if(hit!==undefined)return hit;
let ok=short?0n:(!m?all:0n),unsafe=0n;
if(short&&!(m&(m-1)))ok=entry[m?32-Math.clz32(m):0];
for(let k=m;k;k&=k-1){
const low=k&-k;
unsafe|=risk[31-Math.clz32(low)];
if(ok!==all)ok|=post(m^low);
}
return table[m]=all&~(unsafe|attack(all^ok));
}
return post;
}
return function after(key,short,mask){
const name=key+(short?'+':'');
if(!seen[name])seen[name]=make(key,short);
return seen[name](mask);
};
}
if(typeof module!=='undefined')module.exports={shortWalls};
// The last few moves use the same predecessor rule. A candidate with
// no available replies is a win even if it has no successor policy.
function decodeLittle(data){
const len=new DataView(data.buffer,data.byteOffset).getUint32(0,true);
const {meta,special}=JSON.parse(new TextDecoder().decode(data.subarray(4,4+len)));
let p=4+len;
const sizes={};
for(const [key,N] of Object.entries(meta)) {
const [w,h]=key.split(',').map(Number);
sizes[key]={w,h,n:'tiny',counts:data.subarray(p,p+N),added:data.subarray(p+N,p+2*N-1),
order:Array.from({length:w*h},(_,i)=>i),len:N};
p+=2*N-1;
}
if(p!==data.length)throw Error('Invalid endgame shapes');
return {sizes,special};
}
function tinyTask(data,sec,number){
const {w,h,fee}=sec;
const sheet=data.sizes[w+','+h];
const [r,p]=number<0?['0',field(w,h).full.toString(16)]:data.special[number];
const risk=BigInt('0x'+r),begin=BigInt('0x'+p);
const z=risk?[0]:[];
const geometry={...sheet,fee,risk,levels:new Uint8Array(sheet.len).fill(risk?3:1),accept:{[z.join(',')]:begin}};
return {type:'tiny',geometry,sec,z,meta:{}};
}
function tinyExits(G,F,geo) {
const out=[];
if(geo.w===5&&geo.h===7&&geo.fee===12){
let low=0n,center=0n,high=0n;
for(let v=0;v<F.h;v++)for(let u=0;u<F.w;u++){
if(v<3)low|=F.at(u,v);
else if(v===3)center|=F.at(u,v);
else high|=F.at(u,v);
}
const idx=G.mask.indexOf(center);
if(idx<0)throw Error('Missing final divider');
out[idx]=[[-5,low],[-6,high]].map(([tag,normal])=>({
plan:{first:false,touched:[],tag},hit:{normal,early:0n},threshold:0
}));
}
return out;
}
// Construct a terminal test for a direction. A descriptor stores a rectangle,
// its old walls, and how to map a legal start back into the larger rectangle.
function exitsFor(geo,F,sec,M,requests,after) {
const {w,h,n,fee}=geo;
const first=n==='first',hazard=first?F.rim:n==='pin'?F.pin:F.danger;
const grouped=new Map();
function make(tag) {
let adj=tag;
if(first&&tag<=-2001)adj+=2000;
else if(first&&tag<=-1001)adj+=1000;
const raw=-1-adj;
let flip=raw>>2,q=raw&3,x,y;
if(!first&&tag<=-101){
const center=(-101-tag)>>2;
x=center%w;y=Math.floor(center/w);q=(-101-tag)&3;
flip=0;
}else{
const c=first?sec.center:[(w-1)>>1,(h-1)>>1];
x=flip&2?w-1-c[0]:c[0];y=flip&1?h-1-c[1]:c[1];
}
const sx=(q^flip)&2?1:-1,sy=(q^flip)&1?1:-1;
const X=sx===1?w-x-1:x,Y=sy===1?h-y-1:y;
const [cost,k,u,v]=first?sec.terms[q]:[0,0,X,Y];
const swap=u>v,a=Math.min(u,v),b=Math.max(u,v);
const A=swap?Y:X,D=swap?X:Y;
const key=a+','+b;
const child=first?M.middle[key]:M.small[key];
if(!child||X>u||Y>v)throw Error('Invalid split '+[n,w,h,x,y,X,Y,u,v]);
const site=(i,j)=>F.at(x+sx*(swap?j:i),y+sy*(swap?i:j));
const address=(i,j)=>x+sx*(swap?j:i)+w*(y+sy*(swap?i:j));
const center=x+y*w;
if(!grouped.has(center)){
let cross=0n;
for(let i=0;i<w;i++)cross|=F.at(i,y);
for(let i=0;i<h;i++)cross|=F.at(x,i);
grouped.set(center,{outside:F.full^cross,stops:[]});
}
let region=0n;
const lift=[],points=[];
for(let i=1;i<=A;i++)for(let j=1;j<=D;j++){
const here=site(i,j);
const idx=(i-1)+(j-1)*a;
region|=here;lift.push(here);
points.push({here,idx,small:1n<<BigInt(idx+j-1)});
}
const touched=hazard.map(h=>isect(region,h));
const side=hazard.map((_,i)=>((i>>2)&1)^Number(swap));
const flags=hazard.map((d,i)=>{
if(!first||X!==u||Y!==v||sec.reserve<2)return false;
const left=region&d;
for(let r=1;r<=A;r++)for(let s=1;s<=D;s++){
if(isect(left,site(r,s))&&!(side[i]?r===a:s===b)&&!(r>a-3&&s>b-3))return false;
}
return true;
});
const tags=first?M.reduced[key].relay.gates:null;
const protectedCells=first?[site(0,0),site(2,0),site(4,0),site(0,2),site(0,4)].reduce((a,b)=>a|b,0n):0n;
const axis=new Uint32Array(w*h);
let initial=0;
function gap(i,j,ind){
if(ind<0)return;
const z=1<<ind;
initial|=z;axis[address(i,j)]=z;
}
if(!first)gap(0,0,0);
for(let i=1;i<=A;i++)gap(i,0,first?tags.indexOf(i):i);
for(let j=1;j<=D;j++)gap(0,j,first?tags.indexOf(-j):a+j);
// Ordinary transfer uses the certified local wall guard. Missing virtual
// cells beyond the physical axes are already counted as filled.
if(first)for(const p of points){
const [view,hex]=child.views[p.idx];
p.view=view.map(t=>tags.indexOf(t)).map(r=>r<0?0:1<<r);
p.good=new Uint8Array(hex.length>>1);
for(let i=0;i<p.good.length;i++)p.good[i]=+(hex[2*i]!=='f');
}
const buckets=new Map();
const jump=first?requests[key]:null;
function fromDelta(value){
if(!value)return 0n;
let ok=0n;
for(const p of points)if(isect(p.small,value))ok|=p.here;
return ok;
}
function evaluate(m) {
let hit=buckets.get(m);
if(hit)return hit;
let normal=0n,early=0n,delay0=0n,delay1=0n;
if(first){
if(countBits(m)>=child.k) {
for(const p of points){
let code=0,flag=1;
for(const cell of p.view){
if(!(m&cell))code|=flag;
flag<<=1;
}
if(p.good[code])normal|=p.here;
}
}
early=fromDelta(jump[m]);
if(sec.reserve>1){
delay0=fromDelta(jump[m|(1<<tags.length)]);
delay1=fromDelta(jump[m|(2<<tags.length)]);
}
} else {
function good(short) {
let ok=!short&&!m?(1n<<BigInt(a*b))-1n:0n;
for(let bits=m;bits;bits&=bits-1)ok|=after(key,short,m^(bits&-bits));
let ret=0n;
const ready=short&&!(m&(m-1))?M.lastcut[key].ready[m?32-Math.clz32(m):0]:undefined;
for(let i=0;i<lift.length;i++){
if((ok&1n)||(ready&&ready[points[i].idx]>=0))ret|=lift[i];
ok>>=1n;
}
return ret;
}
normal=good(false);
if(n!=='mid')early=good(true);
}
hit={normal,early,delay0,delay1,price:child.fee+countBits(m)-fee};
buckets.set(m,hit);
return hit;
}
grouped.get(center).stops.push({first,tag:adj,touched,flags,side,protectedCells,initial,axis,evaluate});
}
if(first){
for(let tag=-1;tag>=-16;tag--)make(tag);
}else{
for(const tag of geo.terminal)make(tag);
}
return Array.from(grouped.values());
}
function finishList(G,geo,groups) {
const out=new Array(G.N);
const cap=Math.max(...Object.keys(geo.accept).map(z=>entryKeys(z).length));
for(let i=0;i<G.N;i++) {
const marks=G.mask[i];
for(const group of groups){
if(isect(marks,group.outside))continue;
for(const plan of group.stops) {
if((marks&plan.protectedCells)!==plan.protectedCells)continue;
let m=plan.initial;
for(let j=i;j!==0;j=G.parent[j])m&=~plan.axis[G.last[j]];
const hit=plan.evaluate(m),threshold=hit.price+G.depth[i];
if(threshold-1>cap)continue;
if(!(hit.normal||hit.early||hit.delay0||hit.delay1))continue;
const record={plan,hit,threshold};
if(!out[i])out[i]=[record];
else out[i].push(record);
}
}
}
return out;
}
function terminal(stops,z,select=0n,offer=null) {
if(!stops)return 0n;
let win=0n;
for(const {plan,hit,threshold} of stops){
if(z.length<threshold-1)continue;
let active=-1;
for(const c of z){
if(!plan.touched[c])continue;
if(active!==-1){active=-2;break}
active=c;
}
if(active===-2)continue;
let tag=plan.tag,good=0n;
if(active!==-1){
if(z.length<threshold||!plan.flags[active])continue;
good=plan.side[active]?hit.delay1:hit.delay0;
tag-=2000+16*active;
} else if(plan.first) {
if(z.length>=threshold){
if(select&&isect(select,hit.normal))return tag;
if(offer&&hit.normal)offer(tag,hit.normal);
win|=hit.normal;
}
good|=hit.early;
tag-=1000;
} else good=z.length>=threshold?hit.normal:hit.early;
if(select&&isect(select,good))return tag;
if(offer&&good)offer(tag,good);
win|=good;
}
return select?0:win;
}
function solveStage(geo,sec,M,requests,after) {
const {w,h,n,levels,fee}=geo;
const F=field(w,h),G=wallGraph(geo,F);
const choices=n==='tiny'?tinyExits(G,F,geo):finishList(G,geo,exitsFor(geo,F,sec,M,requests,after));
const hazard=n==='tiny'?[geo.risk]:n==='first'?F.rim:n==='pin'?F.pin:F.danger;
const byLevel=[];
for(let i=G.N-1;i>=0;i--){
let m=levels[i];
while(m){
const v=m&-m,k=31-Math.clz32(v);
if(!byLevel[k])byLevel[k]=[];
byLevel[k].push(i);
m^=v;
}
}
const solved=new Map();
// Win is the set before the block. Post contains exactly the safe positions
// before an Angel step with every reply leading to a winning position.
function solve(z){
const key=z.join(',');
let row=solved.get(key);
if(row)return row;
const children=[];
let bad=0n;
for(let j=0;j<z.length;j++){
const code=z[j];
if(j&&code===z[j-1])continue;
bad|=hazard[code];
children.push({code,sub:solve(z.slice(0,j).concat(z.slice(j+1)))});
}
const post=new Array(G.N);
const usable=F.full^bad;
let won=0n;
const rows=byLevel[z.length]||[];
for(let j=0;j<rows.length;j++){
const i=rows[j];
if(G.depth[i]>fee+z.length)continue;
const occupied=G.mask[i];
let v=terminal(choices[i],z);
const dst=G.children[i];
for(let j=0;j<dst.length;j++)v|=post[dst[j]>>>10]||0n;
for(let j=0;j<children.length;j++)v|=children[j].sub.post[i]||0n;
if(i===0)won=v;
const danger=F.neighbors(F.full^(v|occupied));
post[i]=usable&~(occupied|danger);
}
row={key,z,post,children,won};
solved.set(key,row);
return row;
}
function choose(row,i,position) {
const bit=F.bit[position];
const exit=terminal(choices[i],row.z,bit);
if(exit)return {tag:exit};
for(const {code,sub}of row.children){
if(isect(sub.post[i]||0n,bit))return {tag:code+1,row:sub,next:i};
}
for(const v of G.children[i]){
if(isect(row.post[v>>>10]||0n,bit))return {tag:100+(v&1023),row,next:v>>>10};
}
throw Error('No safe split for '+[w,h,n,i,position,row.key]);
}
return {F,G,solved,solve,choose,byLevel,choices,n};
}
function repay(w,h,gateIds,eligible,rough,exact,entry=-1){
const F=field(w,h);
const alarm=gateIds.map(F.gate).concat(F.far);
const kinds=gateIds.map(F.kind),indices=gateIds.map(F.exact),n=gateIds.length;
const low=n>>1,mask=(1<<low)-1;
function halves(list) {
const tbl=new Array(1<<list.length);tbl[0]=0n;
for(let i=1;i<tbl.length;i++)tbl[i]=tbl[i&(i-1)]|list[31-Math.clz32(i&-i)];
return tbl;
}
const lower=halves(alarm.slice(0,low)),upper=halves(alarm.slice(low));
const lookup=(m,v)=>{
let out=[];
for(let rest=m;rest;rest&=rest-1)out.push(v[31-Math.clz32(rest&-rest)]);
return oldKey(out);
};
const max=Math.max(...Object.keys(rough).concat(Object.keys(exact)).map(k=>entryKeys(k).length));
const post=new Map(),wins=new Map();
let prev=0,shift=0,delta=0;
for(const value of eligible){
delta|=(value&127)<<shift;
if(value&128){shift+=7;continue}
const m=prev+delta;
prev=m;delta=0;shift=0;
if(m&~entry)continue;
let ok=0n;
if(!(m>>>n)&&countBits(m)<=max)ok=(rough[lookup(m,kinds)]||0n)|(exact[lookup(m,indices)]||0n);
for(let left=m;left&&ok!==F.full;left&=left-1)ok|=post.get(m^(left&-left))||0n;
const danger=F.neighbors(F.full^ok)|lower[m&mask]|upper[m>>>low];
post.set(m,F.full^danger);
wins.set(m,ok);
}
function choose(m,index){
const p=F.bit[index];
if(!(m>>>n)&&countBits(m)<=max){
if(isect(p,rough[lookup(m,kinds)]||0n))return -1;
if(isect(p,exact[lookup(m,indices)]||0n))return -2;
}
for(let r=m;r;r&=r-1){
const v=r&-r;
if(isect(p,post.get(m^v)||0n))return 32-Math.clz32(v);
}
throw Error('No safe gate payment at '+[w,h,m,index]);
}
return {F,wins,post,choose,kinds,indices,lookup};
}
// Produce only the moves reachable from one type of handoff. The transient
// dynamic-programming arrays can then be released before the next stage.
function stagePolicy(s,z,accept,used=null) {
const {F,G,choices}=s;
const entry=s.solve(z);
if(!accept||(accept&~entry.won)!==0n)throw Error('Unsafe entry '+z);
const queue=[],table=[];
const ids=new Map();
function visit(row,index,need) {
if(used)used[index]|=1<<row.z.length;
if(!need)return -1;
let bucket=ids.get(row);
if(!bucket){bucket=new Map();ids.set(row,bucket)}
const item=bucket.get(index);
if(item){
item.need|=need;
return item.id;
}
const id=queue.length;
const fresh={id,row,index,need};
queue.push(fresh);bucket.set(index,fresh);
return id;
}
visit(entry,0,accept);
for(let cur=0;cur<queue.length;cur++){
const item=queue[cur],{row,index}=item;
let left=item.need;
const out=[];
table.push(out);
function offer(tag,legal,child,dest){
if(!left||!legal)return;
const take=left&legal;
if(!take)return;
left^=take;
const next=tag<0?-1:visit(child,dest,F.neighbors(take)&~G.mask[dest]);
out.push(take,tag,next);
}
terminal(choices[index],row.z,0n,offer);
function closeOld(){
for(const {code,sub} of row.children){
if(!left)break;
offer(code+1,sub.post[index],sub,index);
}
}
if(s.n!=='first')closeOld();
if(left)for(const edge of G.children[index]){
const dest=edge>>>10;
offer(100+(edge&1023),row.post[dest],row,dest);
if(!left)break;
}
if(left&&s.n==='first')closeOld();
if(left)throw Error('Incomplete split policy at '+[index,row.key]);
}
return table;
}
function paymentPolicy(s,m,accepted,rough,precise){
const {F,post,wins,kinds,indices,lookup}=s;
if(!accepted||(accepted&~wins.get(m))!==0n)throw Error('Unsafe gate set '+m);
const pending=new Map([[m,accepted]]),table=[],ids=new Map([[m,0]]);
for(const [current,need] of pending){
let left=need;
const out=[];
table.push(out);
function offer(tag,allowed,child){
if(!left||!allowed)return;
const take=left&allowed;
if(!take)return;
left^=take;
if(tag>0){
if(!pending.has(child))ids.set(child,ids.size);
pending.set(child,(pending.get(child)||0n)|F.neighbors(take));
}
out.push(take,tag,tag<0?-1:ids.get(child));
}
if(!(current>>>kinds.length)){
offer(-1,rough[lookup(current,kinds)]);
offer(-2,precise[lookup(current,indices)]);
}
for(let r=current;r&&left;r&=r-1) {
const unit=r&-r,child=current^unit;
offer(32-Math.clz32(unit),post.get(child),child);
}
if(left)throw Error('Incomplete relay policy at '+current);
}
return table;
}
function lookupStep(table,id,i,w) {
const point=1n<<BigInt(i+Math.floor(i/w)),actions=table[id];
if(actions)for(let k=0;k<actions.length;k+=3)if(actions[k]&point)return {tag:actions[k+1],next:actions[k+2]};
throw Error('No computed move for '+[id,i,w]);
}
function stageResult(task) {
if(task.type==='relay'){
const {w,h,gates,mask,entries,shape,rough,fine}=task;
const s=repay(w,h,gates,shape,rough,fine,mask);
return paymentPolicy(s,mask,entries,rough,fine);
}
const {geometry,meta,sec,z,requests}=task;
const s=solveStage(geometry,sec,meta,requests,shortWalls(meta));
return stagePolicy(s,z,geometry.accept[z.join(',')]);
}
// Tie an entry in the outer-wall certificate to the on-demand policy.
function makePilot(M,book){
const types=new Map(),graphs=new Map(),entrances={};
let tiny;
for(const t of M.first)types.set(t,'first');
for(const [key,s]of Object.entries(M.reduced)){
types.set(s.deal,'deal');types.set(s.pin,'pin');types.set(M.middle[key],'mid');
}
const keyOf=t=>[types.get(t),t.w,t.h,t.fee].join('-');
function shape(t){
if(!graphs.has(t))graphs.set(t,decodeGeometry(book.part(keyOf(t))));
return graphs.get(t);
}
function incoming(key){
if(!entrances[key]){
const data=book.part('start-'+key.replace(',','-'));
entrances[key]=readEntries(JSON.parse(new TextDecoder().decode(data)));
}
return entrances[key];
}
function permits(t,key,p){
const points=shape(t).accept[key];
return Boolean(points&&(points&(1n<<BigInt(p+Math.floor(p/t.w)))));
}
function stage(t,open){
if(!types.has(t)){
const j=M.tactics.indexOf(t);
return book.plan('tiny-'+[t.w,t.h,j].join('-'),()=>{
if(!tiny)tiny=decodeLittle(book.part('little'));
return tinyTask(tiny,t,j);
});
}
const name=keyOf(t);
const z=open.map(item=>item.category).sort((a,b)=>a-b);
return book.plan(name+'@'+z.join(','),()=>{
const geometry=shape(t);
const requests={};
const meta={middle:{},reduced:{}};
let ending;
if(types.get(t)==='first'){
for(const [,,w,h]of t.terms){
const key=Math.min(w,h)+','+Math.max(w,h);
meta.middle[key]=M.middle[key];
meta.reduced[key]={relay:M.reduced[key].relay};
requests[key]=incoming(key);
}
}else{
meta.small=M.small;meta.lastcut=M.lastcut;
meta.walls=M.walls;
}
return {type:'split',geometry,sec:t,meta,requests,z,ending};
});
}
function payments(parts,mask){
const {w,h,gates}=parts.relay;
const key='relay-'+w+'-'+h;
return book.plan(key+'@'+mask,()=>{
const shapeData=book.part(key);
const entries=incoming(w+','+h)[mask];
const rough=shape(parts.deal).accept;
const fine=Object.keys(parts.pin.roots).length?shape(parts.pin).accept:{};
return {type:'relay',w,h,gates,mask,entries,shape:shapeData,rough,fine};
});
}
return {stage,payments,permits};
}
/* Executable strategy. Coordinates are never clipped at the displayed edge.
The virtual position used by the proof may have fewer blocked squares.
The live position always tests the eight actual neighbors. */
function makeAngel(raw,brief) {
'use strict';
const view=raw.view || new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
const u32=k=>view.getUint32(k,true),u16=k=>view.getUint16(k,true),i16=k=>view.getInt16(k,true);
const start=brief?0:4+u32(0),M=brief||JSON.parse(new TextDecoder().decode(raw.subarray(4,start))),O=M.open;
const pilot=brief?null:makePilot(M,raw),frames=brief?null:makeFramePicker(M),wallAfter=shortWalls(M);
const pack=(x,y)=>(x+64)*128+y+64,xx=k=>(k>>7)-64,yy=k=>(k&127)-64;
const xy=k=>[xx(k),yy(k)],add=(k,x,y)=>k+128*x+y;
const dirs=[[1,1],[-1,1],[1,-1],[-1,-1],[-1,0],[1,0],[0,-1],[0,1]];
const steps=dirs.map(([x,y])=>128*x+y);
function check(test,message){if(!test)throw new Error(message)}
function box(w,h,o,dx=128,dy=1) {
const site=(x,y)=>o+x*dx+y*dy;
const where=p=>{
const i=xx(p)-xx(o),j=yy(p)-yy(o);
const x=Math.abs(dx)===128?i*Math.sign(dx):j*Math.sign(dx);
const y=Math.abs(dy)===128?i*Math.sign(dy):j*Math.sign(dy);
return [x,y];
};
function index(p){
const [x,y]=where(p);
check(x>=0&&y>=0&&x<w&&y<h,'天使越过分割线');
return x+y*w;
}
return {w,h,o,dx,dy,site,where,index,at:i=>site(i%w,Math.floor(i/w))};
}
const swap=b=>box(b.h,b.w,b.o,b.dy,b.dx);
const read=(row,marked)=>{
check(row,'没有对应的局部视图');
const [v,codes]=row;
let m=0;
for(let j=0;j<v.length;j++)if(marked(v[j]))m+=1<<j;
const n=parseInt(codes.slice(2*m,2*m+2),16);
check(n>=0&&n<=v.length,'未能维持墙的防守条件');
return n===0?null:v[n-1];
};
function onLine(d,has) {
if(d>=6)return null;
if(d===5)return has(0)?null:0;
if(d===4)return !has(0)?0:has(-1)||has(1)?null:-1;
if(d===3&&(has(-1)||has(1)))return !has(-1)?-1:!has(1)?1:null;
const holes=[-1,0,1].filter(i=>!has(i));
if(holes.length<=1)return holes.length===0?null:holes[0];
return has(2)?-1:1;
}
function reflectBoard(b,f){
return !f?b:box(b.w,b.h,b.site(f&2?b.w-1:0,f&1?b.h-1:0),
f&2?-b.dx:b.dx,f&1?-b.dy:b.dy);
}
function wallEntry(b,place) {
const [x,y]=b.where(place);
let category;
if(y===-1||y===b.h)category=(y<0?0:8)+strip(x,b.w);
else if(x===-1||x===b.w)category=(x<0?4:12)+strip(y,b.h);
else category=(2*y<b.h?0:8)+(2*x<b.w?0:3);
return {x,y,category,place};
}
// Find an unconditional exit from the current perimeter. Otherwise
// continue the ordinary wall guard and try again on the following turn.
function handOff(b,sec,todo,p) {
const cells=[...todo],n=cells.length,full=(1<<n)-1;
const frames=Array.from({length:sec.reserve===1?1:4},(_,f)=>reflectBoard(b,f));
const gaps=frames.map(t=>cells.map(place=>wallEntry(t,place)));
const memo=new Map(),lookup=[];
function plan(m,pos){
const id=pos*1024+m;
if(memo.has(id))return memo.get(id);
const x=pos%b.w,y=Math.floor(pos/b.w);
let opts=lookup[m];
if(!opts){
opts=lookup[m]=[];
for(let f=0;f<frames.length;f++){
const old=gaps[f].filter((_,i)=>m&(1<<i));
const key=old.map(a=>a.category).sort((a,b)=>a-b).join(',');
const root=sec.roots[key];
if(root!==undefined)opts.push({b:frames[f],root,old,key});
}
}
for(const entry of opts){
if(pilot.permits(sec,entry.key,entry.b.index(b.at(pos)))){
memo.set(id,entry);return entry;
}
}
let threat=0;
for(let i=0;i<n;i++)if(m&(1<<i)){
const g=gaps[0][i];
if(Math.abs(g.x-x)<=1&&Math.abs(g.y-y)<=1)threat|=1<<i;
}
pay:for(let k=m;k;k&=k-1){
const unit=k&-k,rest=m^unit;
if(threat&rest)continue;
for(const [dx,dy]of dirs){
const u=x+dx,v=y+dy;
if(u>=0&&v>=0&&u<b.w&&v<b.h&&!plan(rest,u+b.w*v))continue pay;
}
const entry={place:cells[31-Math.clz32(unit)]};
memo.set(id,entry);return entry;
}
memo.set(id,null);return null;
}
check(n<=9,'外墙缺口计数异常');
return plan(full,b.index(p));
}
function* outer(g,record){
const [x,y,w,h,...ids]=record;
const base=pack(x,y);
const rim=new Set(),anchors=[];
const simple=(c,u,v)=>add(base,c&1?w-u:u,c&2?h-v:v);
const wall=(c,k)=>{
const r=O.indents[O.edge[ids[c]][0]][k];
return r?simple(c,...r):simple(c,Math.max(k,0),Math.max(-k,0));
};
for(let i=0;i<=w;i++){rim.add(add(base,i,0));rim.add(add(base,i,h))}
for(let j=1;j<h;j++){rim.add(add(base,0,j));rim.add(add(base,w,j))}
for(let c=0;c<4;c++){
const [shape,A]=O.edge[ids[c]];
for(const key of Object.keys(O.indents[shape])){
const i=Number(key);
rim.delete(simple(c,Math.max(i,0),Math.max(-i,0)));
rim.add(wall(c,i));
}
anchors.push(...A.map(k=>wall(c,k)));
}
check(rim.size===2*(w+h)&&new Set(anchors).size===12,'外框数据不完整');
g.outline=Array.from(rim);g.rim=rim;
g.anchors=anchors;
g.choice=g.moves;
g.bounds=[x,y,w,h];
g.frame=[w-1,h-1];
const spare=[...g.blocked].filter(k=>!rim.has(k)).length;
g.extra=spare;
g.phase=1;
for(const k of anchors){
check(rim.has(k),'支点不在外墙上');
if(!g.blocked.has(k))yield k;
}
g.phase=2;
const todo=new Set([...rim].filter(k=>!g.blocked.has(k)));
let inside=box(w-1,h-1,add(base,1,1));
if(inside.w>inside.h)inside=swap(inside);
const target=M.first.find(z=>z.reserve?z.w===inside.w&&z.h===inside.h:z.w>=inside.w&&z.h>=inside.h);
const amount=2*(w+h)+spare;
check(target&&amount+target.fee<=M.claim,'外框与内部步数不符');
g.planned=amount+target.fee;g.top=[target.w,target.h];
g.reserve=target.reserve||0;
const ordinary=place=>[0,3].includes(wallEntry(inside,place).category%4);
const has=k=>g.blocked.has(k);
let committed=false;
while(todo.size) {
const u=xx(g.p)-x,v=yy(g.p)-y;
check(0<u&&u<w&&0<v&&v<h&&!rim.has(g.p),'天使越过外框');
if(g.reserve&&(g.reserve===1?
(todo.size<=9&&[...todo].filter(ordinary).length<=1):todo.size<=g.reserve)){
const next=handOff(inside,target,todo,g.p);
if(next){
committed=true;
if(next.root!==undefined){
g.gaps=todo.size;g.outerStart=g.turn;g.residue=todo.size;
check(g.turn+todo.size===amount,'缺口预算异常');
yield* playTable(g,target,next.b,3,next.root,next.old);
return;
}
check(todo.delete(next.place),'外墙收尾重复');
g.remaining=todo.size;
yield next.place;
continue;
}
check(!committed&&g.reserve!==1,'没有可行的缺口交接');
}
const a=Math.min(u,w-u),b=Math.min(v,h-v);
const c=(u*2>w?1:0)+(v*2>h?2:0);
let k=null;
if(Math.max(a,b)<=8){
const [s,,out]=O.edge[ids[c]];
const row=Math.max(a,b)===8?out[9*a+b]:O.inside[s][8*a+b];
const i=read(row,j=>has(wall(c,j)));
if(i!==null)k=wall(c,i);
}else if(Math.min(a,b)<=5) {
const on=i=>a>b?add(base,u+i,c&2?h:0):add(base,c&1?w:0,v+i);
const i=onLine(Math.min(a,b),j=>has(on(j)));
if(i!==null)k=on(i);
}
g.free=k===null||has(k);
if(g.free)k=todo.values().next().value;
check(todo.delete(k),'外墙补位失败');
g.remaining=todo.size;
yield k;
}
check(g.turn===2*(w+h)+spare,'外墙计数不符');
g.sealed=g.turn;
g.outerStart=g.turn;g.residue=0;
yield* playTable(g,target,box(target.w,target.h,inside.o,inside.dx,inside.dy),3);
}
function* playTable(g,sec,b,phase,offset=sec.roots[''],open=[]) {
check(sec.w===b.w&&sec.h===b.h,'表格尺寸不符');
const marked=new Set();
const table=pilot.stage(sec,open);
offset=0;
g.phase=phase;g.frame=[b.w,b.h];
for(;;) {
const act=lookupStep(table,offset,b.index(g.p),b.w);
check(act,'没有匹配的局面 '+[b.w,b.h,phase,offset,b.index(g.p)]);
const {tag,next,v}=act;
if(tag<0){
if(phase===3)yield* firstExit(g,sec,b,marked,tag,open);
else if(phase===5)yield* secondExit(g,b,marked,tag,sec,open.length);
else{
check(tag===-5||tag===-6,'末局分割编号异常');
const h=sec.center[1],upper=tag===-6;
const part=box(b.w,upper?b.h-h-1:h,b.site(0,upper?h+1:0),b.dx,b.dy);
yield* finish(g,part);
}
return;
}
if(tag>=100){
const seq=tag>=2000?[tag-2000,v]:[tag-100];
for(const a of seq){
check(!marked.has(a)&&a<b.w*b.h,'重复的虚拟封格');
marked.add(a);yield b.at(a);
}
}else{
const i=open.findIndex(x=>x.category===tag-1);
check(i>=0,'没有匹配的墙上缺口');
g.gaps=open.length-1;
yield open.splice(i,1)[0].place;
}
offset=next;
}
}
function strip(i,n) {
const q=(n-1)>>1;
return i<q?0:i>n-1-q?3:1+i-q;
}
// Find a safe continuation from the actual outstanding wall cells. At
// most three old holes remain. The test includes every king response.
function* passGaps(g,b,sec,holes) {
function plan(z,i) {
const key=z.map(a=>a.category).sort((x,y)=>x-y).join(',');
const root=sec.roots[key];
if(root!==undefined&&pilot.permits(sec,key,i))return {root};
const x=i%b.w,y=Math.floor(i/b.w);
outer:for(let j=0;j<z.length;j++){
const rem=z.filter((_,k)=>k!==j);
if(rem.some(c=>Math.abs(c.x-x)<=1&&Math.abs(c.y-y)<=1))continue;
for(const [dx,dy]of dirs){
const u=x+dx,v=y+dy;
if(u>=0&&v>=0&&u<b.w&&v<b.h&&!plan(rem,u+b.w*v))continue outer;
}
return {j};
}
return null;
}
g.phase=5;g.frame=[b.w,b.h];g.gaps=holes.length;g.switched=g.turn;
for(;;){
const entry=plan(holes,b.index(g.p));
check(entry,'旧墙衔接失败');
if(entry.root!==undefined){
yield* playTable(g,sec,b,5,entry.root,holes);return;
}
g.gaps=holes.length-1;
yield holes.splice(entry.j,1)[0].place;
}
}
function* payments(g,b,parts,holes,place,prior=null){
const {relay}=parts;
const open=Array.from(holes,i=>({
id:relay.gates.indexOf(i), place:place(i), x:i>0?i-1:-1,y:i<0?-i-1:-1,
category:i>0?strip(i-1,b.w):4+strip(-i-1,b.h),precise:i>0?i-1:b.w-i-1
}));
if(prior){
open.push(prior);
g.deferred=true;
}
const key=field=>open.map(a=>a[field]).sort((i,j)=>i-j).join(',');
check(open.every(a=>a.id>=0),'缺口坐标不完整');
const mask=open.reduce((m,item)=>m|(1<<item.id),0);
const table=pilot.payments(parts,mask);
let ptr=0;
g.gaps=open.length;
for(;;){
const act=lookupStep(table,ptr,b.index(g.p),b.w);
check(act,'缺口行动表中没有这个位置');
if(act.tag<0){
const fine=act.tag===-2;
if(fine)for(const item of open)item.category=item.precise;
const sec=fine?parts.pin:parts.deal;
g.switched=g.turn;g.exactGap=fine;
yield* playTable(g,sec,b,5,sec.roots[key('category')],open);
return;
}
const i=open.findIndex(a=>a.id===act.tag-1);
check(i>=0,'指定的外侧缺口已经封闭');
ptr=act.next;g.gaps=open.length-1;
yield open.splice(i,1)[0].place;
}
}
function* firstExit(g,sec,b,B,tag,old){
let group=-1;
if(tag<=-2001){
group=(-2001-tag)>>4;
tag+=1000+16*group;
}
const discounted=tag<=-1001;
if(discounted)tag+=1000;
const f=(-1-tag)>>2,q=(-1-tag)&3;
const x=f&2?b.w-1-sec.center[0]:sec.center[0];
const y=f&1?b.h-1-sec.center[1]:sec.center[1];
const sx=(q^f)&2?1:-1,sy=(q^f)&1?1:-1;
const [cost,maxG,u,v]=sec.terms[q];
const X=sx===1?b.w-1-x:x,Y=sy===1?b.h-1-y:y;
const mid=M.middle[Math.min(u,v)+','+Math.max(u,v)];
check(mid&&mid.fee===cost&&mid.k<=maxG,'衔接表不匹配');
const w=mid.w,h=mid.h;
const dx=b.dx*sx,dy=b.dy*sy;
let part=box(u,v,b.site(x,y)+dx+dy,dx,dy);
if(u>v)part=swap(part);
const cell=i=>i>0?part.site(i-1,-1):part.site(-1,-1-i);
const holes=new Set();
for(let i=1;i<=X;i++)if(!B.has(x+sx*i+y*b.w))holes.add(u>v?-i:i);
for(let i=1;i<=Y;i++)if(!B.has(x+(y+sy*i)*b.w))holes.add(u>v?i:-i);
g.phase=4;g.frame=[w,h];g.mid=[w,h];
g.discounted=discounted;
if(discounted){
let prior=null;
if(group>=0){
const pending=old.filter(a=>a.category===group);
check(pending.length===1,'旧缺口编号异常');
prior={place:pending[0].place,id:w+h-4+(((group>>2)&1)^Number(u>v))};
}
check(B.size+holes.size+cost-1+Number(group>=0)<=sec.fee+old.length,'第一道切分预算不足');
yield* payments(g,part,M.reduced[w+','+h],holes,cell,prior);
return;
}
check(holes.size>=mid.k&&B.size+holes.size+cost<=sec.fee+old.length,'内部用时异常');
while(holes.size>mid.k){
const index=part.index(g.p),row=mid.views[index];
let i=read(row,j=>!holes.has(j));
if(i===null||!holes.has(i))i=holes.values().next().value;
holes.delete(i);g.gaps=holes.size;yield cell(i);
}
const open=[...holes].map(i=>({
place:cell(i),x:i>0?i-1:-1,y:i<0?-i-1:-1,
category:i>0?strip(i-1,w):4+strip(-i-1,h)
}));
yield* passGaps(g,part,mid,open);
}
function* secondExit(g,b,B,tag,sec,remaining) {
let x,y,q;
if(tag<=-101){
const id=(-101-tag)>>2;
x=id%b.w;y=Math.floor(id/b.w);q=(-101-tag)&3;
}else{
const f=(-1-tag)>>2;
x=f&2?b.w-1-((b.w-1)>>1):(b.w-1)>>1;
y=f&1?b.h-1-((b.h-1)>>1):(b.h-1)>>1;
q=((-1-tag)&3)^f;
}
const sx=q&2?1:-1,sy=q&1?1:-1;
const dx=sx*b.dx,dy=sy*b.dy;
const w=sx>0?b.w-1-x:x,h=sy>0?b.h-1-y:y;
let part=box(w,h,b.site(x,y)+dx+dy,dx,dy);
if(w>h)part=swap(part);
const a=part.w,d=part.h,wall=[];
for(let i=0;i<=a;i++)wall.push(part.site(i-1,-1));
for(let j=1;j<=d;j++)wall.push(part.site(-1,j-1));
const prior=new Set([...B].map(k=>b.at(k)));
let m=0;
for(let i=0;i<wall.length;i++)if(!prior.has(wall[i]))m|=1<<i;
const label=a+','+d;
const needed=B.size+wall.filter((_,i)=>m&(1<<i)).length+M.small[label].fee-sec.fee-remaining;
const short=needed===1;
check(needed<=1&&(!short||sec.discount),'第二道切分预算不足');
g.short=short;
const addr=short?M.lastcut[label].base:M.walls[label];
check(addr!==undefined,'短墙尺寸异常');
g.frame=[a,d];g.phase=6;
for(;;) {
const [i,j]=part.where(g.p),index=i*d+j;
if(short&&(m&(m-1))===0){
const ticket=m?32-Math.clz32(m):0;
const rule=M.lastcut[label].ready[ticket];
const code=rule&&rule[i+a*j];
if(code!==undefined&&code>=0){
const tactic=M.tactics[code>>3],f=code&7;
const sx=f&1?-1:1,sy=f&2?-1:1;
const local=f&4?swap(part):part;
const sub=box(a,d,local.site(sx<0?a-1:0,sy<0?d-1:0),sx*local.dx,sy*local.dy);
const live=m?[{category:0,place:wall[ticket-1]}]:[];
g.shortGap=Boolean(m);
yield* playTable(g,tactic,sub,7,tactic.roots[m?'0':''],live);
return;
}
}
if(!m)break;
check(0<=i&&i<a&&0<=j&&j<d,'天使越过短墙');
const k=wall.findIndex((_,t)=>(m&(1<<t))&&(Number((wallAfter(label,short,m^(1<<t))>>BigInt(index&~7))&255n)&(1<<(index&7))));
check(k>=0,'未能补齐短墙');
m^=1<<k;yield wall[k];
}
check(!short,'短墙末局没有对应的走法');
yield* finish(g,part);
}
function* finish(g,b) {
if(b.w>b.h)b=swap(b);
const sec=M.small[b.w+','+b.h];
check(sec,'没有匹配的小残局');
yield* playTable(g,sec,b,7);
}
function* strategy(g){
let n=O.root;
while(n>=0) {
const row=O.P[n];
yield pack(row[0],row[1]);
const d=steps.indexOf(g.p-g.path[g.path.length-2]);
check(d>=0,'走法编码有误');
n=row[d+2];
}
yield* outer(g,frames.pick(g,xy));
throw new Error('策略表已经结束，仍有可走格');
}
class Game {
constructor(path=[]) {
this.p=pack(0,0);this.path=[this.p];this.history=[];
this.blocked=new Set();this.bot=strategy(this);
this.phase=0;this.frame=null;this.bounds=null;this.finished=false;
this.replaced=0;this.advance();
for(const k of path)this.move(k);
}
get turn(){return this.blocked.size}
get moves(){return this.path.length-1}
advance(){
this.free=false;
const {value:asked,done}=this.bot.next();
check(!done&&Number.isInteger(asked)&&asked!==this.p,'策略给出了非法封格');
let k=asked;
if(this.phase>=3){
const [x,y,w,h]=this.bounds;
if(this.blocked.has(k)||(!this.rim.has(k)&&(xx(k)<=x||xx(k)>=x+w||yy(k)<=y||yy(k)>=y+h))){
k=steps.map(v=>this.p+v).find(z=>!this.blocked.has(z));
this.replaced++;
}
}
check(k!==undefined&&k!==this.p&&!this.blocked.has(k),'重复封格或封在天使所在位置');
check(this.turn<M.claim,'已超过证明上界');
this.blocked.add(k);
if(this.phase>=3&&this.rim.has(k)){
this.remaining=Math.max(0,this.remaining-1);
if(!this.remaining)this.sealed=this.turn;
}
this.last=k;this.history.push([this.p,k,this.phase,asked]);
this.legal=steps.map(d=>this.p+d).filter(q=>!this.blocked.has(q));
this.finished=this.legal.length===0;
}
move(k){
check(!this.finished&&this.legal.includes(k),'请走到尚未封闭的八邻格');
this.p=k;this.path.push(k);this.advance();return this;
}
}
return {Game,pack,xx,yy,xy,add,dirs,steps,claim:M.claim,leaves:M.leaves,tables:M};
}
if(typeof module!=='undefined')module.exports=makeAngel;
/* Lossless unpacker. All offsets refer to the original, uncompressed strategy.
The same implementation is used by the browser and the byte comparison test. */
function unpack(bytes, length) {
const raw = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
let cursor = 1, at = 0;
const output = new Uint8Array(length);
const out = new DataView(output.buffer);
function assert(ok) { if (!ok) throw new Error('Invalid strategy data'); }
function read32() { const n = raw.getUint32(cursor, true); cursor += 4; return n; }
function write16(n) { out.setUint16(at, n, true); at += 2; }
function write32(n) { out.setUint32(at, n, true); at += 4; }
function streams(count) {
const lengths = Array.from({length:count}, read32);
return lengths.map(n => {
const start = cursor;
cursor += n;
assert(cursor <= bytes.length);
return bytes.subarray(start, cursor);
});
}
const signed = x => (x << 24) >> 24;
const unzig = x => (x >>> 1) ^ -(x & 1);
const groups = bytes[0];
if (!groups) {
assert(bytes.length === length + 1);
return bytes.subarray(1);
}
if (groups === 255) {
const [prefix,suffix,xy,frames,marks,lo,mid,hi] = streams(8);
const count = xy.length / 2, size = frames.length / 8;
const order = [5,8,4,6,7,2,9,3];
let k = 0, extended = 0, lowest = 0;
const P = Array.from({length:count}, (_,i) => {
const row = [signed(xy[i]),signed(xy[i+count])];
for (const j of order) {
let n = marks[k++];
if (n === 255) {
n = lo[extended] | (mid[extended]<<8) | (hi[extended]<<16);
extended++;
}
const d = unzig(n);
row[j] = (d>>1) + ((d&1) ? i : lowest);
if (row[j] < lowest) lowest = row[j];
}
return row;
});
const F = Array.from({length:size}, (_,i) => {
const row = [];
for (let j=0; j<8; j++) row.push(signed(frames[i+j*size]));
return row;
});
const json = new TextEncoder().encode(JSON.stringify(P)+',"F":'+JSON.stringify(F));
assert(prefix.length + json.length + suffix.length === length && extended === lo.length);
output.set(prefix);
output.set(json,prefix.length);
output.set(suffix,prefix.length+json.length);
return output;
}
throw new Error('Unknown opening data');
}
// A sparse, read-only view of the checked strategy. A miss suspends the
// attempted move. The UI commits a position only after the engine succeeds.
class Missing extends Error {
constructor(index) {super('Unloaded block '+index);this.index=index;}
}
function from64(text) {
if (Uint8Array.fromBase64) return Uint8Array.fromBase64(text);
const s=atob(text);
const result=new Uint8Array(s.length);
for (let i=0; i<s.length; i++) result[i]=s.charCodeAt(i);
return result;
}
// Decode off the main thread, including in the standalone file. Only local
// functions are used for the worker source. No file content is evaluated.
async function restore(bytes,size) {
if(bytes[0]===0||typeof Worker==='undefined')return unpack(bytes,size);
let worker,url;
try {
const source=[unpack].map(f=>f.toString()).join('\n')+
'\nonmessage=({data})=>{const out=unpack(data.bytes,data.size);postMessage(out,[out.buffer])}';
url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
worker=new Worker(url);
return await new Promise((resolve,reject)=>{
worker.onmessage=e=>resolve(e.data);
worker.onmessageerror=reject;
worker.onerror=e=>{e.preventDefault();reject(new Error(e.message))};
worker.postMessage({bytes,size});
});
} catch {
// Embedded viewers can disable blob workers.
return unpack(bytes,size);
} finally {
worker?.terminate();
if(url)URL.revokeObjectURL(url);
}
}
class StrategyBook {
constructor(chunks) {
this.blocks=chunks.map(([base,size,len,id],index)=>({base,size,end:base+size,len,id,index}));
this.view=this;
this.recent=this.blocks[0];
this.files=new Map();
}
find(offset) {
const r=this.recent;
if(offset>=r.base&&offset<r.end)return r;
const part=this.blocks.find(p=>offset>=p.base&&offset<p.end);
if(!part)throw new Error('Bad table offset');
return this.recent=part;
}
read(i) {
const p=this.find(i);
if(!p.data)throw new Missing(p.index);
return p;
}
getUint32(i){const p=this.read(i);return p.view.getUint32(i-p.base,true)}
getUint16(i){const p=this.read(i);return p.view.getUint16(i-p.base,true)}
getInt16(i){const p=this.read(i);return p.view.getInt16(i-p.base,true)}
getUint8(i){const p=this.read(i);return p.data[i-p.base]}
subarray(i,end) {
const p=this.read(i);
if(end>p.end)throw new Error('Read across strategy tables');
return p.data.subarray(i-p.base,end-p.base);
}
async source(p) {
const inline=document.getElementById('bin-'+p.index);
if(inline)return from64(inline.textContent.trim());
const name=p.id+'.bin';
if(location.protocol==='file:') {
const file=this.files.get(name);
if(!file)throw new Error('Choose the data folder');
return new Uint8Array(await file.arrayBuffer());
}
const controller=new AbortController();
const timeout=setTimeout(()=>controller.abort(),25000);
try {
const response=await fetch('./data/'+name,{signal:controller.signal});
if(!response.ok)throw new Error('Strategy HTTP '+response.status);
return new Uint8Array(await response.arrayBuffer());
} finally { clearTimeout(timeout); }
}
async fill(p) {
const src=await this.source(p);
if(src.length!==p.len)throw new Error('Incomplete strategy table');
if(globalThis.crypto?.subtle) {
const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',src));
const id=Array.from(hash.slice(0,10),v=>v.toString(16).padStart(2,'0')).join('');
if(id!==p.id)throw new Error('Unexpected strategy table');
}
const stream=new Blob([src]).stream().pipeThrough(new DecompressionStream('gzip'));
const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
const raw=p.size?await restore(bytes,p.size):bytes;
p.view=new DataView(raw.buffer,raw.byteOffset,raw.byteLength);
p.data=raw;
document.getElementById('bin-'+p.index)?.remove();
}
ensure(i) {
const p=this.blocks[i];
if(p.data)return Promise.resolve();
if(!p.pending)p.pending=this.fill(p).finally(()=>{p.pending=null});
return p.pending;
}
warm(i) {
if(!this.blocks[i].data)this.ensure(i).catch(()=>{});
}
}
if(typeof module!=='undefined')module.exports={StrategyBook,Missing};
// Compute one entry at a time. Worker state lives only as long as this stage.
// Cached results contain just the replies reachable from the selected entry.
async function inBackground(task) {
if(typeof Worker==='undefined')return stageResult(task);
let worker,url;
try {
const text=[field,isect,countBits,oldKey,readEntries,entryKeys,wallGraph,shortWalls,tinyExits,exitsFor,finishList,terminal,
solveStage,repay,stagePolicy,paymentPolicy,stageResult].map(f=>f.toString()).join('\n')+
'\nonmessage=({data})=>postMessage(stageResult(data))';
url=URL.createObjectURL(new Blob([text],{type:'text/javascript'}));
worker=new Worker(url);
return await new Promise((resolve,reject)=>{
worker.onmessage=e=>resolve(e.data);
worker.onerror=e=>{e.preventDefault();reject(new Error(e.message))};
worker.onmessageerror=reject;
worker.postMessage(task);
});
} catch {
// Some sandboxed viewers only allow on-page scripts.
return stageResult(task);
} finally {
worker?.terminate();
if(url)URL.revokeObjectURL(url);
}
}
class LiveBook extends StrategyBook {
constructor(chunks){
super(chunks);
this.names=new Map(chunks.map((v,i)=>[v[4],i]));
this.actions=new Map();
this.running=new Map();
}
get(name){
const i=this.names.get(name);
if(i==null)throw Error('Unknown strategy section '+name);
return i;
}
part(name){
const i=this.get(name),data=this.blocks[i].data;
if(!data)throw new Missing(i);
return data;
}
plan(name,make){
const old=this.actions.get(name);
if(old){
this.actions.delete(name);this.actions.set(name,old);
return old;
}
if(!this.running.has(name)){
const task=make();
this.running.set(name,()=>inBackground(task).then(actions=>{
this.actions.set(name,actions);
while(this.actions.size>7)this.actions.delete(this.actions.keys().next().value);
}).finally(()=>this.running.delete(name)));
}
throw new Missing(name);
}
ensure(i){
if(typeof i==='number')return super.ensure(i);
if(this.actions.has(i))return Promise.resolve();
const task=this.running.get(i);
if(typeof task==='function'){
const done=task();this.running.set(i,done);
return done;
}
return task;
}
}
// Demonstrations come from complete games recorded with the very same engine.
// We do not need a full decision tree to step through an already known path.
function review(A,d,index) {
const path=[A.pack(0,0),...d.path.slice(0,index)];
const history=d.log.slice(0,index+1).map(([k,phase],i)=>[path[i],k,phase]);
const blocked=new Set(history.map(row=>row[1]));
const p=path[index], legal=A.steps.map(v=>v+p).filter(k=>!blocked.has(k));
const [last,phase,free,gaps]=d.log[index];
let event=d.events[0];
for(const row of d.events)if(row[0]<=index)event=row;
const [,frame,sealed,deferred]=event;
const bounds=phase?d.bounds:null, outline=phase?d.outline:null, rim=new Set(outline);
const remaining=outline?outline.filter(k=>!blocked.has(k)).length:0;
return {last,phase,free,gaps,frame,sealed,deferred,bounds,outline,rim,remaining,
path,history,blocked,p,legal,finished:!legal.length,choice:d.choice,
turn:index+1,moves:index};
}
function gameModel(book,brief,examples) {
const small=makeAngel(book,brief);
let full;
function engine(n) {
if(n<=2)return small;
if(!full)full=makeAngel(book);
return full;
}
function get(path,n,id) {
return id?review(small,examples[id],n):new (engine(n).Game)(path.slice(0,n));
}
function warm(g) {
if(!g.moves)return;
if(!book.blocks[0].data){book.warm(0);return;}
if(g.bounds&&g.phase===2&&g.turn>=82) {
const [w,h]=g.bounds.slice(2).map(n=>n-1).sort((a,b)=>a-b);
const first=engine(3).tables.first.find(t=>t.reserve?t.w===w&&t.h===h:t.w>=w&&t.h>=h);
if(first) {
book.warm(book.get(['first',first.w,first.h,first.fee].join('-')));
for(const [,,a,b]of first.terms)book.warm(book.get('start-'+Math.min(a,b)+'-'+Math.max(a,b)));
}
}
if(g.phase>=3&&g.phase<=5){
const addr=Object.values(engine(3).tables.walls)[0];
book.warm(book.get('little'));
}
}
return {A:small,get,warm};
}
if(typeof module!=='undefined')module.exports=gameModel;
const $=id=>document.getElementById(id);
const c=$('grid'),ctx=c.getContext('2d');
const book=new LiveBook(chunks),model=gameModel(book,brief,examples),A=model.A;
let g=model.get([],0,''),tape=[],at=0,playing=false,timer,title='',hover=null,layout,toastTimer;
let language='en',waiting=null,failure='',notice=null;
const opt={track:true,outline:false,numbers:false,zoom:false};
const buttons=new Map(),keys={};
const fmt=k=>'('+A.xy(k).join(', ')+')';
const pair=a=>a.join(' × ');
const tr=(en,zh)=>language==='zh'?zh:en;
const phases=[
['Opening','观察开局'],['Corner posts','布置支点'],['Outer wall','封闭外墙'],
['First split','第一次分割'],['Side walls','拦住两侧'],['Second split','第二次分割'],
['Short walls','补齐短墙'],['Endgame','小局收尾']
];
const directions=[
['Up left','左上'],['Up','上'],['Up right','右上'],['Left','左'],null,
['Right','右'],['Down left','左下'],['Down','下'],['Down right','右下']
];
const shortcuts=['q','w','e','a','','d','z','x','c'];
const local=location.protocol==='file:'&&!document.getElementById('bin-0');
const staticText=Array.from(document.querySelectorAll('[data-zh],[data-za],[data-zt]'),
node=>[node,node.textContent,node.getAttribute('aria-label'),node.title]);
function translate(lang,link=false) {
language=lang==='zh'?'zh':'en';
document.documentElement.lang=tr('en','zh-CN');
for(const [el,en,aria,tooltip] of staticText) {
if(el.dataset.zh)el.textContent=tr(en,el.dataset.zh);
if(el.dataset.za)el.setAttribute('aria-label',tr(aria,el.dataset.za));
if(el.dataset.zt)el.title=tr(tooltip,el.dataset.zt);
}
document.title=document.querySelector('h1').textContent;
for(const id of ['en','zh'])$(id).setAttribute('aria-pressed',language===id);
for(const [delta,el]of buttons) {
const i=Number(el.dataset.direction),text=tr(...directions[i]);
el.title=text+' · '+shortcuts[i].toUpperCase();
el.setAttribute('aria-label',text);
}
if(link) {
const url=new URL(location.href);
if(language==='zh')url.searchParams.set('lang','zh');
else url.searchParams.delete('lang');
try{history.replaceState(null,'',url.href)}catch{/* Some file viewers block URL updates. */}
}
if(notice)$('notice').textContent=tr(...notice);
labels();info();if(waiting)loading();
}
function labels(){
for(const [key,value]of Object.entries(opt)){
$(key).classList.toggle('active',value);$(key).setAttribute('aria-pressed',value);
}
$('zoom').textContent=opt.zoom?tr('Full','全盘'):tr('Zoom','放大');
}
function dismiss(){
clearTimeout(toastTimer);notice=null;$('notice').hidden=true;
}
function toast(en,zh) {
dismiss();notice=[en,zh];$('notice').textContent=tr(en,zh);$('notice').hidden=false;
toastTimer=setTimeout(dismiss,2600);
}
function message() {
if(g.finished)return tr('All eight neighbors are blocked. The Angel made '+g.moves+' moves. Undo or replay to try again.',
'八邻格已全部封死。天使走完 '+g.moves+' 步，魔鬼共封 '+g.turn+' 格。可以悔棋或回放。');
const area=g.frame?pair(g.frame):'';
if(g.phase===0)return tr('You play the Angel. Move to a green dot. The Devil picks the outer wall by your ninth move.',
'点绿色小圆点走一步。魔鬼正在观察你的方向，最晚在你走完第 9 步后定框。');
if(g.phase===1) {
const span=pair(g.bounds.slice(2));
return tr('After '+g.choice+' moves, the Devil chose a '+span+' frame. Each corner needs three posts.',
'根据前 '+g.choice+' 步，魔鬼选定跨度为 '+span+' 的外框。四个角各需三个支点。');
}
if(g.phase===2)return tr((g.free?'No gap nearby needs attention, so the Devil builds elsewhere. ':'The Devil guards a nearby stretch of wall. ')+
(g.remaining===1?'One gap remains.':g.remaining+' gaps remain.'),
(g.free?'附近没有急需堵的缺口，魔鬼补在别处。':'魔鬼正在应对靠近墙的走法。')+'外墙还差 '+g.remaining+' 格。');
if(g.phase===3){
if(g.remaining)return tr('The Devil is building inside. '+(g.remaining===1?'One gap remains. Try the orange ring.':g.remaining+' gaps remain. Try the orange rings.'),
'外墙还有 '+g.remaining+' 个缺口，已用橙色圆环标出。魔鬼开始在内部落子。你可以试着冲向缺口。');
return tr('The wall closed on turn '+g.sealed+'. You can still move inside as the Devil starts the first split.',
'第 '+g.sealed+' 手外墙闭合。天使还能在墙内移动，魔鬼在布置第一组分割线。');
}
if(g.phase===4){
if(g.deferred&&g.remaining)return tr('The Devil can still fill an outer gap or keep building inside, depending on your move.',
'魔鬼把外墙缺口留到这一步，根据你的位置选择补外墙还是接着封内墙。');
return tr('Two intersecting walls are closing around a '+area+' area.',
'魔鬼沿两条相交的线封格，为 '+area+' 范围内的残局做准备。');
}
if(g.phase===5)return g.gaps?tr('The Devil starts a new split with '+(g.gaps===1?'one gap':g.gaps+' gaps')+' still open in the previous wall.',
'上一道墙还有 '+g.gaps+' 个缺口。魔鬼可以一边防守，一边开始下一次分割。'):
tr('The playable area is shrinking. You can retrace your steps through any open square.',
'魔鬼在缩小活动范围。已经封过的格子仍然有效，天使可以回头。');
if(g.phase===6)return tr('Two short walls are closing. The next stage uses a '+area+' endgame table.',
'两条短墙正在合拢，接下来用 '+area+' 小棋盘的逐步策略收尾。');
return tr('In this '+area+' endgame, the Devil chooses a block based on where you stand.',
'进入 '+area+' 的残局表。魔鬼根据你所在的格子选择下一手。');
}
function pointer() {
const seq=hover===null?-1:g.history.findIndex(row=>row[1]===hover);
$('pointer').textContent=hover===null?tr('Angel ','天使 ')+fmt(g.p):fmt(hover)+(seq<0?'':tr(' · Turn '+(seq+1),' · 第 '+(seq+1)+' 手'));
}
function info() {
$('turn').textContent=g.finished?tr('No moves left','无路可走'):playing?tr('Replaying','正在回放'):
at<tape.length?tr('Paused','回放暂停'):tr('Your move','轮到天使');
$('status').classList.toggle('done',g.finished);
$('phase').textContent=g.finished?tr('Game over','对局结束'):tr(...phases[g.phase]);
$('count').textContent=g.turn;$('progress').style.width=(100*g.turn/A.claim)+'%';
$('steps').textContent=tr('Angel · '+g.moves+(g.moves===1?' move':' moves'),'天使走了 '+g.moves+' 步');
$('where').textContent=fmt(g.p);$('stone').textContent=fmt(g.last);pointer();
$('details').textContent=message();
$('legal').textContent=tr(g.legal.length+(g.legal.length===1?' move':' moves'),g.legal.length+' 个落点');
$('undo').disabled=$('back').disabled=at===0;
$('forward').disabled=$('jump').disabled=at===tape.length;
$('timeline').max=tape.length;$('timeline').value=at;$('timeline').disabled=!tape.length;
$('timeline').setAttribute('aria-valuetext',tr('Turn '+(at+1)+' of '+(tape.length+1),'第 '+(at+1)+' 手，共 '+(tape.length+1)+' 手'));
$('time').textContent=(at+1)+' / '+(tape.length+1);
$('run').disabled=!tape.length;
$('run').textContent=playing?tr('Pause','暂停'):at===tape.length&&at?tr('Replay','重播'):tr('Play','播放');
$('replayName').textContent=title?$(title).textContent+tr(' · Move to take over.',' · 走一步即可接手。'):
tr('Make a move at any point to take over.','回放时随时走一步，即可从当前局面接手。');
for(const id of Object.keys(examples))$(id).classList.toggle('active',id===title);
for(const [k,button]of buttons)button.disabled=!!waiting||!g.legal.includes(g.p+k);
if($('history').open)updateMoves();
}
function loading() {
$('loading').hidden=!waiting;
if(!waiting)return;
const dir=local&&failure==='file';
$('retry').hidden=!failure||dir||failure==='browser';
$('folder').hidden=!dir;
$('loadText').textContent=dir?tr('For local play, select the data folder beside index.html. Files stay on this device.',
'本地预览请选择与 index.html 同级的 data 文件夹。文件只在本机读取。'):failure==='browser'?
tr('This browser cannot unpack the strategy. Please use a recent browser.','此浏览器无法解压策略，请用新版浏览器打开。'):
failure?tr('Couldn’t load the next move. Your position is safe.','下一手加载失败，棋局已保留。'):
waiting.planning?tr('Computing safe moves…','正在计算安全走法…'):tr('Loading the next move…','正在加载下一手…');
}
function draw() {
if(!A||!g)return;
const dim=c.clientWidth;
if(dim<50)return;
const dpi=Math.max(1,window.devicePixelRatio||1);
const size=Math.round(dim*dpi);
if(c.width!==size||c.height!==size){c.width=size;c.height=size}
const t=ctx;
t.setTransform(size/dim,0,0,size/dim,0,0);t.clearRect(0,0,dim,dim);
let cx=0,cy=0,R=18;
if(opt.zoom){R=dim<450?6:8;[cx,cy]=A.xy(g.p)}
else{
for(const k of g.blocked)R=Math.max(R,1+Math.abs(A.xx(k)),1+Math.abs(A.yy(k)));
for(const k of g.legal)R=Math.max(R,Math.abs(A.xx(k)),Math.abs(A.yy(k)));
if(g.bounds){
const [x,y,w,h]=g.bounds;
R=Math.max(R,1+Math.max(-x,-y,x+w,y+h));
}
}
const margin=dim<460?17:23,n=2*R+1,unit=(dim-2*margin)/n;
const X=x=>dim/2+(x-cx)*unit,Y=y=>dim/2-(y-cy)*unit;
const pos=k=>[X(A.xx(k)),Y(A.yy(k))];
layout={dim,unit,cx,cy,R};
t.fillStyle='#fafbf4';t.fillRect(margin,margin,unit*n,unit*n);
t.lineWidth=1;t.textAlign='center';t.textBaseline='middle';
t.font=(dim<460?'10':'11')+'px ui-monospace,Consolas,monospace';
const labelStep=unit>=31?2:5;
for(let axis=0;axis<2;axis++){
for(let j=-R;j<=R+1;j++){
const val=(axis?cy:cx)+j,z=axis?Y(val)+unit/2:X(val)-unit/2;
const p=(Math.round(z*dpi)+.5)/dpi;
t.strokeStyle=j===-R||j===R+1?'#b8c8b9':val%5===0?'#ccd8ca':'#e2e8df';
t.lineWidth=j===-R||j===R+1?1:.8;
t.beginPath();t.moveTo(axis?margin:p,axis?p:margin);t.lineTo(axis?dim-margin:p,axis?p:dim-margin);t.stroke();
if(val%labelStep===0&&j<=R){
t.fillStyle=val===0?'#156653':'#74877b';
if(axis){t.fillText(val,margin*.45,Y(val));t.fillText(val,dim-margin*.45,Y(val))}
else {t.fillText(val,X(val),margin*.45);t.fillText(val,X(val),dim-margin*.45)}
}
}
}
t.save();t.beginPath();t.rect(margin,margin,unit*n,unit*n);t.clip();
const circle=(x,y,r,color)=>{t.beginPath();t.arc(x,y,r,0,Math.PI*2);t.fillStyle=color;t.fill()};
const square=(x,y,d,color)=>{
t.fillStyle=color;t.beginPath();
if(t.roundRect)t.roundRect(x-d/2,y-d/2,d,d,Math.max(1,d*.18));
else t.rect(x-d/2,y-d/2,d,d);
t.fill();
};
if(opt.outline&&g.outline){
for(const k of g.outline){
const [x,y]=pos(k);
if(!g.blocked.has(k))square(x,y,unit*.78,'#f0dfca');
}
t.strokeStyle='#ba845c';t.lineWidth=1;t.setLineDash([3,4]);
const [x,y,w,h]=g.bounds;t.strokeRect(X(x),Y(y+h),unit*w,unit*h);t.setLineDash([]);
}
if(g.remaining&&g.phase>=3&&(g.phase===3||opt.outline)){
t.lineWidth=Math.max(1.4,unit*.1);t.strokeStyle='#c37217';
for(const k of g.rim)if(!g.blocked.has(k)){
t.beginPath();t.arc(...pos(k),unit*.37,0,Math.PI*2);t.stroke();
}
}
t.strokeStyle='#9cbaab';t.lineWidth=1.3;
t.beginPath();t.arc(X(0),Y(0),unit*.27,0,2*Math.PI);t.stroke();
if(opt.track&&g.path.length>1){
t.lineWidth=Math.max(1.8,unit*.12);t.lineJoin='round';t.lineCap='round';
t.strokeStyle='#77b49c';t.beginPath();g.path.forEach((k,i)=>{if(i)t.lineTo(...pos(k));else t.moveTo(...pos(k))});t.stroke();
for(const k of new Set(g.path)){const [x,y]=pos(k);circle(x,y,Math.max(1.75,unit*.13),'#549d86')}
}
const [lx,ly]=pos(g.last);
for(let j=0;j<g.history.length;j++){
const k=g.history[j][1],[x,y]=pos(k),last=k===g.last;
square(x,y,unit*(last?.92:.84),last?'#c75535':'#415b55');
if(opt.numbers&&unit>=12){
t.font='600 '+Math.min(14,unit*(j<9?.58:j<99?.49:.39))+'px ui-monospace,Consolas,monospace';
t.fillStyle='#fffdf4';t.fillText(j+1,x,y+.25);
}
}
t.strokeStyle='#d56a47';t.lineWidth=Math.max(1.1,Math.min(2.2,unit*.08));
t.beginPath();t.arc(lx,ly,unit*.78,0,Math.PI*2);t.stroke();
if(!opt.numbers||unit<12){
t.beginPath();const r=unit*.19;
t.moveTo(lx-r,ly-r);t.lineTo(lx+r,ly+r);t.moveTo(lx+r,ly-r);t.lineTo(lx-r,ly+r);
t.strokeStyle='#fffef6';t.stroke();
}
for(const k of g.legal){
const [x,y]=pos(k),on=hover===k;
square(x,y,unit*.94,on?'#a1d6be':'#e1f1e6da');circle(x,y,Math.max(2.1,unit*(on?.26:.18)),on?'#00634b':'#79bda0');
}
const [px,py]=pos(g.p);
if(!g.finished){circle(px,py,unit*.66,'#fffef7')}
circle(px,py,Math.max(4,unit*.56),'#086a56');
t.strokeStyle='#fffef5';t.lineWidth=Math.max(1,unit*.07);
if(unit>=13){
t.beginPath();t.ellipse(px,py-unit*.24,unit*.17,unit*.065,0,0,2*Math.PI);t.stroke();
circle(px,py-unit*.035,unit*.105,'#fffef5');
t.fillStyle='#fffef5';t.beginPath();t.moveTo(px,py+unit*.04);
t.lineTo(px+unit*.165,py+unit*.305);t.lineTo(px-unit*.165,py+unit*.305);t.fill();
for(const s of [-1,1]){t.beginPath();t.moveTo(px+s*unit*.16,py+unit*.14);t.quadraticCurveTo(px+s*unit*.29,py+unit*.14,px+s*unit*.33,py);t.stroke()}
}else circle(px,py,unit*.19,'white');
t.restore();
if(opt.zoom&&(Math.abs(A.xx(g.last)-cx)>R||Math.abs(A.yy(g.last)-cy)>R)){
const dx=A.xx(g.last)-cx,dy=A.yy(g.last)-cy;
const scale=unit*R/Math.max(Math.abs(dx),Math.abs(dy));
t.save();t.translate(dim/2+dx*scale,dim/2-dy*scale);t.rotate(Math.atan2(-dy,dx));
t.fillStyle='#be5237';t.beginPath();t.moveTo(7,0);t.lineTo(-5,-5);t.lineTo(-5,5);t.fill();t.restore();
}
}
function hit(ev){
if(!layout)return null;
const b=c.getBoundingClientRect(),{unit,cx,cy,R}=layout;
const i=Math.round((ev.clientX-b.left-b.width/2)/unit),j=Math.round((ev.clientY-b.top-b.height/2)/unit);
return Math.max(Math.abs(i),Math.abs(j))<=R?A.pack(cx+i,cy-j):null;
}
function refresh() {
hover=null;
c.style.cursor='default';
if(g.outline&&notice?.[0]===wallHint)dismiss();
info();draw();
}
function stop(){clearTimeout(timer);playing=false}
function cancel() {
waiting=null;failure='';loading();
}
function commit(next,path,index,id) {
cancel();
g=next;tape=path;at=index;title=id;
if(at===tape.length)stop();
refresh();
if(!id&&!g.finished)model.warm(g);
if(playing)schedule();
}
async function request(path,index,id='') {
const job={path,index,id};
cancel();
for(;;) {
let next;
try {
next=model.get(path,index,id);
} catch(err) {
waiting=job;
if(!(err instanceof Missing)){
console.error(err);failure='strategy';stop();loading();info();return;
}
if(typeof DecompressionStream==='undefined'){
failure='browser';stop();loading();info();return;
}
waiting.planning=typeof err.index==='string';
if(local&&!waiting.planning&&!book.files.has(book.blocks[err.index].id+'.bin')) {
failure='file';stop();loading();info();return;
}
info();
const popup=setTimeout(()=>{if(waiting===job)loading()},140);
try {
await book.ensure(err.index);
} catch(e) {
if(waiting===job) {
failure=local?'file':'network';stop();loading();info();
}
return;
} finally { clearTimeout(popup) }
if(waiting!==job)return;
continue;
}
commit(next,path,index,id);
return;
}
}
function show(index,pause=true){
if(pause)stop();
dismiss();
request(tape,Math.max(0,Math.min(index,tape.length)),title);
}
function step(k) {
if(waiting||g.finished)return;
if(!g.legal.includes(k)){toast('Choose an adjacent green dot.','请选择相邻的绿色落点');return}
stop();dismiss();
request([...tape.slice(0,at),k],at+1);
}
function load(id) {
stop();dismiss();
$('history').open=false;
if(!id||id==='early') {opt.zoom=false;labels()}
const d=examples[id];
if(d&&id!=='early')playing=true;
request(d?d.path:[],d?d.start:0,id);
}
function schedule(){
clearTimeout(timer);
timer=setTimeout(()=>show(at+1,false),Number($('speed').value));
}
function toggle() {
if(waiting||!tape.length)return;
if(playing){stop();info();return}
playing=true;
if(at===tape.length)show(0,false);
else {schedule();info()}
}
function skip() {
if(waiting)return;
stop();
let i=at;
while(i<tape.length) {
i++;
const phase=title?examples[title].log[i][1]:model.get(tape,i,'').phase;
if(phase!==g.phase)break;
}
show(i);
}
function updateMoves() {
$('moves').textContent=tr('Turn    Angel       Devil',' 手     天使        魔鬼')+'\n'+
g.history.map(([p,k],i)=>String(i+1).padStart(3)+'  '+fmt(p).padEnd(11)+' '+fmt(k)).join('\n');
$('moves').scrollTop=$('moves').scrollHeight;
}
function save() {
const header=tr('turn,angel_x,angel_y,devil_x,devil_y,phase','手数,天使横坐标,天使纵坐标,魔鬼横坐标,魔鬼纵坐标,阶段');
const csv=[header,...g.history.map(([p,k,r],i)=>[i+1,...A.xy(p),...A.xy(k),tr(...phases[r])].join(','))].join('\r\n');
const url=URL.createObjectURL(new Blob(['\ufeff',csv],{type:'text/csv;charset=utf-8'}));
const anchor=document.createElement('a');
anchor.href=url;anchor.download='angel-'+g.turn+'.csv';anchor.click();
setTimeout(()=>URL.revokeObjectURL(url),5000);
}
const wallHint='The outline will appear once the Devil chooses a wall.';
function setup() {
shortcuts.forEach((ch,i)=>{
if(i===4){$('arrows').insertAdjacentHTML('beforeend','<div id="center" aria-hidden="true"><svg><use href="#angel"/></svg></div>');return}
const dx=i%3-1,dy=1-Math.floor(i/3),delta=128*dx+dy;
keys[ch]=keys[String((dy+1)*3+dx+2)]=delta;
const el=document.createElement('button');
el.dataset.direction=i;
el.innerHTML='<svg aria-hidden="true" style="transform:rotate('+Math.atan2(-dy,dx)+'rad)"><use href="#go"/></svg>';
el.onclick=()=>step(g.p+delta);buttons.set(delta,el);$('arrows').appendChild(el);
});
Object.assign(keys,{arrowleft:-128,arrowright:128,arrowup:1,arrowdown:-1});
for(const id of ['en','zh'])$(id).onclick=()=>translate(id,true);
$('new').onclick=()=>load('');
$('undo').onclick=$('back').onclick=()=>show(at-1);
$('forward').onclick=()=>show(at+1);
$('run').onclick=toggle;
$('speed').onchange=()=>{if(playing)schedule()};
$('timeline').oninput=ev=>show(+ev.target.value);
for(const id of Object.keys(examples))$(id).onclick=()=>load(id);
$('jump').onclick=skip;
$('help').onclick=()=>{stop();info();$('rules').showModal()};
$('close').onclick=()=>$('rules').close();
$('history').ontoggle=()=>{if($('history').open)updateMoves()};
$('save').onclick=save;
$('cancel').onclick=()=>{cancel();stop();refresh()};
$('retry').onclick=()=>{if(waiting)request(waiting.path,waiting.index,waiting.id)};
$('folder').onclick=()=>$('files').click();
$('files').onchange=()=>{
const wanted=new Set(book.blocks.map(p=>p.id+'.bin'));
for(const file of $('files').files)if(wanted.has(file.name))book.files.set(file.name,file);
$('files').value='';
$('retry').onclick();
};
for(const name of Object.keys(opt))$(name).onclick=()=>{
opt[name]=!opt[name];labels();dismiss();
if(name==='outline'&&opt[name]&&!g.outline)toast(wallHint,'外框确定后会显示虚线');
if(name==='numbers'&&opt[name]&&layout?.unit<12)toast('Zoom in to see turn numbers.','放大棋盘可查看手数');
draw();
};
c.addEventListener('click',ev=>{
const z=hit(ev);
if(waiting||z===null)return;
if(g.legal.includes(z))step(z);
else{
const i=g.history.findIndex(x=>x[1]===z);
if(i>=0)toast('Turn '+(i+1)+' · '+fmt(z),'第 '+(i+1)+' 手封在 '+fmt(z));
else if(z===g.p)$('zoom').click();
else if(!g.finished)toast('Choose an adjacent green dot.','请选择天使旁边的绿色圆点');
}
});
c.addEventListener('pointermove',ev=>{
const z=hit(ev);if(hover===z)return;
hover=z;c.style.cursor=g.legal.includes(z)||g.blocked.has(z)||z===g.p?'pointer':'default';
pointer();draw();
});
c.onpointerleave=()=>{hover=null;pointer();draw()};
document.addEventListener('keydown',ev=>{
if(ev.ctrlKey||ev.metaKey||ev.altKey||ev.isComposing||$('rules').open)return;
const k=ev.key.toLowerCase();
if(waiting){if(k==='escape')$('cancel').click();return}
if(k==='u'||k==='backspace'){ev.preventDefault();show(at-1);return}
if(ev.target.tagName==='SELECT')return;
if(k===' '&&!['BUTTON','SUMMARY'].includes(ev.target.tagName)){ev.preventDefault();if(!ev.repeat)toggle();return}
if(ev.target.tagName==='INPUT'&&k.startsWith('arrow'))return;
if(Object.hasOwn(keys,k)){
ev.preventDefault();if(!ev.repeat)step(g.p+keys[k]);
}
});
if(typeof ResizeObserver!=='undefined')new ResizeObserver(draw).observe(c);
window.addEventListener('resize',draw);
translate(new URL(location.href).searchParams.get('lang'));
refresh();
}
setup();
})();

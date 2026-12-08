/* =====================================================================
   БАЗА ТЕЛЕФОНОВ 2018–2026
   Формат: бренд -> [ [название группы, [модели...]], ... ]
   M("Префикс", "модель1, модель2, ...") собирает названия.
   Чтобы добавить модель — допишите её в нужную строку через запятую.
   ===================================================================== */
function M(prefix, str) {
  return str.split(",").map(function (x) {
    return (prefix ? prefix + " " : "") + x.trim();
  });
}

var DB = {

  "Apple": [
    ["2018", M("iPhone", "XR, XS, XS Max")],
    ["2019", M("iPhone", "11, 11 Pro, 11 Pro Max")],
    ["2020", M("iPhone", "SE (2020), 12 mini, 12, 12 Pro, 12 Pro Max")],
    ["2021", M("iPhone", "13 mini, 13, 13 Pro, 13 Pro Max")],
    ["2022", M("iPhone", "SE (2022), 14, 14 Plus, 14 Pro, 14 Pro Max")],
    ["2023", M("iPhone", "15, 15 Plus, 15 Pro, 15 Pro Max")],
    ["2024", M("iPhone", "16, 16 Plus, 16 Pro, 16 Pro Max")],
    ["2025", M("iPhone", "16e, 17, Air, 17 Pro, 17 Pro Max")],
    ["2026", M("iPhone", "17e")]
  ],

  "Samsung": [
    ["Galaxy S", M("Galaxy", "S9, S9+, S10e, S10, S10+, S10 5G, S20, S20+, S20 Ultra, S20 FE, S21, S21+, S21 Ultra, S21 FE, S22, S22+, S22 Ultra, S23, S23+, S23 Ultra, S23 FE, S24, S24+, S24 Ultra, S24 FE, S25, S25+, S25 Ultra, S25 Edge, S25 FE, S26, S26+, S26 Ultra")],
    ["Galaxy Note", M("Galaxy", "Note 9, Note 10, Note 10+, Note 20, Note 20 Ultra")],
    ["Galaxy Z (складные)", M("Galaxy", "Fold, Z Flip, Z Flip 5G, Z Fold2, Z Flip3, Z Fold3, Z Flip4, Z Fold4, Z Flip5, Z Fold5, Z Flip6, Z Fold6, Z Flip7, Z Flip7 FE, Z Fold7, Z TriFold")],
    ["Galaxy A (2018–2020)", M("Galaxy", "A6, A6+, A7 (2018), A8 (2018), A8+ (2018), A9 (2018), A10, A10s, A20, A20e, A20s, A30, A30s, A40, A50, A50s, A60, A70, A70s, A80, A90 5G, A01, A01 Core, A11, A21, A21s, A31, A41, A51, A51 5G, A71, A71 5G")],
    ["Galaxy A (2021–2022)", M("Galaxy", "A02, A02s, A12, A22, A22 5G, A32, A32 5G, A42 5G, A52, A52 5G, A52s, A72, A03, A03 Core, A03s, A13, A13 5G, A23, A33 5G, A53 5G, A73 5G")],
    ["Galaxy A (2023–2024)", M("Galaxy", "A04, A04e, A04s, A14, A14 5G, A24, A34 5G, A54 5G, A05, A05s, A15, A15 5G, A25 5G, A35 5G, A55 5G")],
    ["Galaxy A (2025–2026)", M("Galaxy", "A06, A16, A16 5G, A26 5G, A36 5G, A56 5G, A07, A17, A17 5G, A37 5G, A57 5G")],
    ["Galaxy M", M("Galaxy", "M10, M20, M30, M30s, M31, M31s, M51, M62, M12, M22, M32, M52 5G, M13, M23, M33, M53, M14, M34, M54, M15, M35, M55, M16, M36")],
    ["Galaxy F / J / XCover", M("Galaxy", "F12, F22, F23, F34, F41, F42 5G, F52 5G, F54, F55, F06, F15, F16, F36, J2 Core, J4, J4+, J6, J6+, J8, XCover Pro, XCover 5, XCover 6 Pro, XCover 7")]
  ],

  "Xiaomi": [
    ["Mi (2018–2021)", M("Mi", "8, 8 SE, 8 Lite, 8 Pro, 9, 9 SE, 9T, 9T Pro, 9 Lite, A2, A2 Lite, A3, Max 3, Mix 2S, Mix 3, Mix 3 5G, Mix Alpha, Mix 4, Play, 10, 10 Pro, 10 Lite, 10i, 10T, 10T Pro, 10T Lite, Note 10, Note 10 Lite, 11, 11 Ultra, 11 Lite, 11 Lite 5G NE, 11i, 11T, 11T Pro, Mix Fold")],
    ["Xiaomi 12–17", M("Xiaomi", "12, 12 Pro, 12X, 12 Lite, 12T, 12T Pro, 13, 13 Pro, 13 Lite, 13T, 13T Pro, 14, 14 Ultra, 14T, 14T Pro, 15, 15 Ultra, 15T, 15T Pro, 17, 17 Pro, 17 Pro Max, 17 Ultra, Civi, Civi 2, Civi 3, Civi 4 Pro, Mix Fold 2, Mix Fold 3, Mix Fold 4, Mix Flip, Mix Flip 2")],
    ["Redmi Note", M("Redmi", "Note 5, Note 5 Pro, Note 6 Pro, Note 7, Note 7 Pro, Note 8, Note 8 Pro, Note 8T, Note 9, Note 9 Pro, Note 9S, Note 9T, Note 10, Note 10 Pro, Note 10S, Note 10 5G, Note 10T, Note 11, Note 11 Pro, Note 11 Pro+, Note 11S, Note 11T, Note 12, Note 12 Pro, Note 12 Pro+, Note 12S, Note 12 5G, Note 13, Note 13 Pro, Note 13 Pro+, Note 14, Note 14 Pro, Note 14 Pro+, Note 15, Note 15 Pro, Note 15 Pro+")],
    ["Redmi / Redmi A", M("Redmi", "5, 5 Plus, 6, 6A, 6 Pro, 7, 7A, 8, 8A, 9, 9A, 9C, 9T, 9 Power, 10, 10A, 10C, 10 Prime, 12, 12C, 13, 13C, 14C, 15, 15C, A1, A2, A3, A5, Go")],
    ["Redmi K", M("Redmi", "K20, K20 Pro, K30, K30 Pro, K40, K40 Pro, K50, K50 Pro, K60, K60 Pro, K70, K70 Pro, K80, K80 Pro")],
    ["POCO F / X", M("POCO", "F1, F2 Pro, F3, F3 GT, F4, F4 GT, F5, F5 Pro, F6, F6 Pro, F7, F7 Pro, F7 Ultra, F8, F8 Pro, F8 Ultra, X2, X3, X3 NFC, X3 Pro, X3 GT, X4 Pro, X4 GT, X5, X5 Pro, X6, X6 Pro, X7, X7 Pro, X8 Pro")],
    ["POCO M / C", M("POCO", "M2, M2 Pro, M3, M3 Pro, M4, M4 Pro, M5, M5s, M6, M6 Pro, M7, M7 Pro, M8, C3, C31, C40, C50, C51, C55, C61, C65, C71, C75")],
    ["Black Shark", M("Black Shark", "1, 2, 2 Pro, 3, 3 Pro, 4, 4 Pro, 5, 5 Pro")]
  ],

  "Huawei": [
    ["P серия", M("Huawei", "P20, P20 Pro, P20 Lite, P30, P30 Pro, P30 Lite, P40, P40 Pro, P40 Pro+, P40 Lite, P50, P50 Pro, P50 Pocket, P60, P60 Pro, P60 Art, Pura 70, Pura 70 Pro, Pura 70 Pro+, Pura 70 Ultra, Pura X, Pura 80, Pura 80 Pro, Pura 80 Ultra")],
    ["Mate серия", M("Huawei", "Mate 20, Mate 20 Pro, Mate 20 Lite, Mate 20 X, Mate 30, Mate 30 Pro, Mate 40, Mate 40 Pro, Mate 40 Pro+, Mate 50, Mate 50 Pro, Mate 60, Mate 60 Pro, Mate 60 Pro+, Mate 70, Mate 70 Pro, Mate 70 Pro+, Mate 70 Air, Mate 80, Mate 80 Pro, Mate X, Mate Xs, Mate X2, Mate X3, Mate X5, Mate X6, Mate X7, Mate XT")],
    ["nova", M("Huawei", "nova 3, nova 3i, nova 4, nova 4e, nova 5T, nova 5i, nova 7, nova 7i, nova 8, nova 8i, nova 9, nova 9 SE, nova 10, nova 10 SE, nova 11, nova 11i, nova 12, nova 12i, nova 13, nova 13 Pro, nova 14, nova 14 Pro, nova 15, nova Y60, nova Y61, nova Y70, nova Y71, nova Y72, nova Y90, nova Y91")],
    ["Y / Enjoy", M("Huawei", "Y5 (2018), Y6 (2018), Y6 Prime (2018), Y7 (2019), Y9 (2019), Y6p, Y6s, Y7p, Y8p, Y9a, Y9s, Enjoy 9, Enjoy 10, Enjoy 20, Enjoy 50, Enjoy 60")]
  ],

  "Honor": [
    ["Honor (числовые)", M("Honor", "8X, 8A, 8C, 9, 9X, 9X Pro, 9A, 9C, 9S, 10, 10 Lite, 10i, 20, 20 Pro, 20 Lite, 20i, 30, 30 Pro, 30i, 30S, 50, 50 Lite, 70, 70 Lite, 90, 90 Lite, 200, 200 Lite, 200 Pro, 400, 400 Lite, 400 Pro, 600, 600 Pro")],
    ["Honor X", M("Honor", "X5, X5 Plus, X6, X6a, X6b, X7, X7a, X7b, X7c, X8, X8a, X8b, X8c, X9, X9a, X9b, X9c, X9d")],
    ["Magic / View", M("Honor", "View 10, View 20, Magic 2, Magic 3, Magic 4, Magic 4 Pro, Magic 5, Magic 5 Pro, Magic 5 Lite, Magic 6, Magic 6 Pro, Magic 6 Lite, Magic 7, Magic 7 Pro, Magic 7 Lite, Magic 8, Magic 8 Pro, Magic V, Magic Vs, Magic V2, Magic V3, Magic V5, Magic V6, Magic V Flip, Magic V Flip2")]
  ],

  "Realme": [
    ["Realme (числовые)", M("Realme", "1, 2, 2 Pro, 3, 3 Pro, 3i, 5, 5 Pro, 5i, 6, 6 Pro, 6i, 7, 7 Pro, 7i, 8, 8 Pro, 8i, 8 5G, 9, 9 Pro, 9 Pro+, 9i, 10, 10 Pro, 10 Pro+, 11, 11 Pro, 11 Pro+, 11x, 12, 12 Pro, 12 Pro+, 12x, 13, 13 Pro, 13 Pro+, 14, 14 Pro, 14 Pro+, 14x, 15, 15 Pro, 15T, 16 Pro, 16 Pro+")],
    ["Realme C", M("Realme", "C1, C2, C3, C11, C12, C15, C17, C20, C21, C21Y, C25, C25Y, C30, C31, C33, C35, C51, C53, C55, C61, C63, C65, C67, C71, C75, C85")],
    ["Realme GT / X", M("Realme", "GT, GT Neo, GT Neo 2, GT 2, GT 2 Pro, GT Neo 3, GT 3, GT 5, GT 5 Pro, GT 6, GT 7, GT 7 Pro, GT 8, GT 8 Pro, X, X2, X2 Pro, X3, X3 SuperZoom, X50, X50 Pro, X7, X7 Pro")],
    ["Narzo / P", M("Realme", "Narzo 10, Narzo 20, Narzo 30, Narzo 30A, Narzo 50, Narzo 50i, Narzo 50A, Narzo 60, Narzo 60x, Narzo 70, Narzo 70x, Narzo 70 Pro, Narzo 80 Pro, Narzo 80x, P1, P1 Pro, P2 Pro, P3, P3 Pro, P3 Ultra, P4, P4 Pro")]
  ],

  "OPPO": [
    ["Find", M("OPPO", "Find X, Find X2, Find X2 Pro, Find X2 Lite, Find X3 Pro, Find X3 Lite, Find X5, Find X5 Pro, Find X5 Lite, Find X6, Find X6 Pro, Find X7, Find X7 Ultra, Find X8, Find X8 Pro, Find X8 Ultra, Find X9, Find X9 Pro, Find N, Find N2, Find N2 Flip, Find N3, Find N3 Flip, Find N5")],
    ["Reno", M("OPPO", "Reno, Reno 10x Zoom, Reno 2, Reno 2Z, Reno 3, Reno 3 Pro, Reno 4, Reno 4 Pro, Reno 4 Lite, Reno 5, Reno 5 Pro, Reno 5 Lite, Reno 6, Reno 6 Pro, Reno 7, Reno 7 Pro, Reno 7 Lite, Reno 8, Reno 8 Pro, Reno 8 Lite, Reno 8T, Reno 10, Reno 10 Pro, Reno 10 Pro+, Reno 11, Reno 11 Pro, Reno 11 F, Reno 12, Reno 12 Pro, Reno 12 F, Reno 13, Reno 13 Pro, Reno 13 F, Reno 14, Reno 14 Pro, Reno 14 F, Reno 15, Reno 15 Pro, Reno 15 F")],
    ["A серия", M("OPPO", "A3s, A5, A5s, A7, A9, A5 (2020), A9 (2020), A12, A15, A16, A17, A18, A31, A38, A53, A54, A55, A57, A58, A60, A72, A74, A76, A77, A78, A79, A92, A94, A96, A98, A3, A3 Pro, A5 Pro, A5x, A5i")],
    ["F / R / K", M("OPPO", "F9, F11, F11 Pro, F15, F17, F17 Pro, F19, F19 Pro, F21 Pro, F23, F25 Pro, F27, F27 Pro+, R15, R15 Pro, R17, R17 Pro, K1, K3, K5, K7, K9, K10, K11, K12, K13 Turbo")]
  ],

  "vivo": [
    ["V серия", M("vivo", "V9, V11, V11i, V15, V15 Pro, V17, V17 Pro, V19, V20, V20 SE, V21, V21e, V23, V23e, V25, V25e, V27, V27e, V29, V29e, V30, V30e, V40, V40 Lite, V40e, V50, V50 Lite, V50e, V60, V60e")],
    ["X серия", M("vivo", "X21, X23, X27, X30, X50, X50 Pro, X60, X60 Pro, X70 Pro, X80, X80 Pro, X90, X90 Pro, X100, X100 Pro, X200, X200 Pro, X200 FE, X300, X300 Pro, X Fold, X Fold2, X Fold3, X Fold5, NEX, NEX 3")],
    ["Y серия", M("vivo", "Y11, Y12, Y15, Y17, Y19, Y20, Y21, Y22, Y27, Y28, Y30, Y33s, Y35, Y36, Y51, Y53s, Y55, Y72, Y76, Y91, Y93, Y95, Y100, Y200, Y300")],
    ["S / T / iQOO", M("vivo", "S1, S5, S10, S12, S15, T1, T2, T3").concat(M("iQOO", "3, 7, 9, 11, 12, 13, Neo 6, Neo 7, Neo 9, Neo 10, Z7, Z9"))]
  ],

  "OnePlus": [
    ["Флагманы", M("OnePlus", "6, 6T, 7, 7 Pro, 7T, 7T Pro, 8, 8 Pro, 8T, 9, 9 Pro, 9R, 10 Pro, 10T, 10R, 11, 12, 12R, 13, 13R, 15, 15R, Open")],
    ["Nord", M("OnePlus", "Nord, Nord 2, Nord 2T, Nord 3, Nord 4, Nord 5, Nord CE, Nord CE 2, Nord CE 2 Lite, Nord CE 3, Nord CE 3 Lite, Nord CE 4, Nord CE 4 Lite, Nord CE 5, Nord N10, Nord N20, Nord N30, Nord N100, Nord N200, Nord N300")]
  ],

  "Google Pixel": [
    ["Pixel", M("Google Pixel", "3, 3 XL, 3a, 3a XL, 4, 4 XL, 4a, 4a 5G, 5, 5a, 6, 6 Pro, 6a, 7, 7 Pro, 7a, Fold, 8, 8 Pro, 8a, 9, 9 Pro, 9 Pro XL, 9 Pro Fold, 9a, 10, 10 Pro, 10 Pro XL, 10 Pro Fold, 10a")]
  ],

  "Tecno": [
    ["Spark", M("Tecno", "Spark 3, Spark 4, Spark 5, Spark 6, Spark 7, Spark 8, Spark 9, Spark 10, Spark 10 Pro, Spark 20, Spark 20 Pro, Spark 20 Pro+, Spark 20C, Spark 30, Spark 30C, Spark 30 Pro, Spark 40, Spark 40 Pro, Spark Go 2023, Spark Go 2024, Spark Go 2025")],
    ["Camon", M("Tecno", "Camon 12 Air, Camon 12 Pro, Camon 15, Camon 15 Pro, Camon 16, Camon 16 Pro, Camon 17, Camon 17 Pro, Camon 18, Camon 18 P, Camon 19, Camon 19 Neo, Camon 20, Camon 20 Pro, Camon 20 Premier, Camon 30, Camon 30 Pro, Camon 30 Premier, Camon 40, Camon 40 Pro, Camon 40 Premier")],
    ["Pova / Phantom / Pop", M("Tecno", "Pova, Pova 2, Pova 3, Pova 4, Pova 4 Pro, Pova 5, Pova 5 Pro, Pova 6, Pova 6 Pro, Pova 6 Neo, Pova 7, Pova 7 Pro, Phantom 9, Phantom X, Phantom X2, Phantom X2 Pro, Phantom V Fold, Phantom V Flip, Phantom V Fold2, Phantom V Flip2, Pop 2, Pop 3, Pop 4, Pop 5, Pop 6, Pop 7, Pop 8, Pop 9")]
  ],

  "Infinix": [
    ["Hot / Smart", M("Infinix", "Hot S3, Hot 6, Hot 7, Hot 8, Hot 9, Hot 10, Hot 10 Play, Hot 10S, Hot 11, Hot 11S, Hot 12, Hot 12 Play, Hot 20, Hot 20i, Hot 30, Hot 30i, Hot 40, Hot 40i, Hot 40 Pro, Hot 50, Hot 50i, Hot 50 Pro, Hot 60, Hot 60i, Hot 60 Pro, Smart 3, Smart 4, Smart 5, Smart 6, Smart 7, Smart 8, Smart 9, Smart 10")],
    ["Note / Zero / GT", M("Infinix", "Note 5, Note 6, Note 7, Note 8, Note 10, Note 10 Pro, Note 11, Note 12, Note 12 Pro, Note 30, Note 30 Pro, Note 40, Note 40 Pro, Note 40S, Note 50, Note 50 Pro, Note 50x, Zero 8, Zero X, Zero 20, Zero 30, Zero 40, Zero Ultra, Zero Flip, GT 10 Pro, GT 20 Pro, GT 30, GT 30 Pro")]
  ],

  "Motorola": [
    ["Moto G (2018–2021)", M("Moto", "G6, G6 Plus, G6 Play, G7, G7 Plus, G7 Play, G7 Power, G8, G8 Plus, G8 Play, G8 Power, G9 Play, G9 Plus, G9 Power, G10, G20, G30, G50, G51, G60, G60s, G100, G Power, G Stylus, G Play, G Fast")],
    ["Moto G (2022–2026)", M("Moto", "G31, G32, G41, G42, G52, G53, G54, G55, G56, G62, G71, G72, G73, G82, G84, G85, G200, G05, G06, G15, G24, G34, G35, G45, G75, G86, G96")],
    ["Edge", M("Motorola", "Edge, Edge+, Edge 20, Edge 20 Lite, Edge 20 Pro, Edge 30, Edge 30 Pro, Edge 30 Ultra, Edge 30 Fusion, Edge 30 Neo, Edge 40, Edge 40 Neo, Edge 40 Pro, Edge 50 Fusion, Edge 50 Neo, Edge 50 Pro, Edge 50 Ultra, Edge 60, Edge 60 Fusion, Edge 60 Pro, Edge 60 Stylus, Edge 70")],
    ["Razr", M("Motorola", "Razr 2019, Razr 5G, Razr 2022, Razr 40, Razr 40 Ultra, Razr 50, Razr 50 Ultra, Razr 60, Razr 60 Ultra")],
    ["Moto E / Z / One", M("Moto", "E5, E5 Plus, E5 Play, E6, E6 Plus, E6 Play, E6s, E7, E7 Plus, E7 Power, E13, E14, E20, E22, E32, E40, Z3, Z4").concat(M("Motorola", "One, One Action, One Vision, One Zoom, One Macro, One Fusion+, One Hyper"))]
  ],

  "Nokia / HMD": [
    ["Nokia", M("Nokia", "1, 1 Plus, 2.1, 2.2, 2.3, 2.4, 3.1, 3.1 Plus, 3.2, 3.4, 4.2, 5.1, 5.1 Plus, 5.3, 5.4, 6.1, 6.1 Plus, 6.2, 7 Plus, 7.1, 7.2, 8.1, 8.3 5G, 9 PureView, X10, X20, X30, X100, G10, G11, G20, G21, G22, G42 5G, G50, C01 Plus, C2, C10, C12, C20, C21, C22, C30, C32, 105, 106, 110, 150, 215, 225, 230")],
    ["HMD", M("HMD", "Pulse, Pulse+, Pulse Pro, Fusion, Skyline, Vibe, Crest, Crest Max, Fire")]
  ],

  "Sony": [
    ["Xperia", M("Sony", "Xperia XZ2, Xperia XZ2 Compact, Xperia XZ2 Premium, Xperia XZ3, Xperia XA2, Xperia XA2 Plus, Xperia XA2 Ultra, Xperia L2, Xperia L3, Xperia 1, Xperia 5, Xperia 10, Xperia 10 Plus, Xperia 1 II, Xperia 5 II, Xperia 10 II, Xperia L4, Xperia 1 III, Xperia 5 III, Xperia 10 III, Xperia Pro, Xperia Pro-I, Xperia 1 IV, Xperia 5 IV, Xperia 10 IV, Xperia 1 V, Xperia 5 V, Xperia 10 V, Xperia 1 VI, Xperia 10 VI, Xperia 1 VII, Xperia 10 VII")]
  ],

  "ASUS": [
    ["ROG Phone", M("ASUS", "ROG Phone, ROG Phone II, ROG Phone 3, ROG Phone 5, ROG Phone 5s, ROG Phone 6, ROG Phone 6 Pro, ROG Phone 6D, ROG Phone 7, ROG Phone 7 Ultimate, ROG Phone 8, ROG Phone 8 Pro, ROG Phone 9, ROG Phone 9 Pro")],
    ["Zenfone", M("ASUS", "Zenfone 5, Zenfone 5Z, Zenfone 6, Zenfone 7, Zenfone 7 Pro, Zenfone 8, Zenfone 8 Flip, Zenfone 9, Zenfone 10, Zenfone 11 Ultra, Zenfone 12 Ultra, Zenfone Max Pro M1, Zenfone Max Pro M2, Zenfone Max M2")]
  ],

  "ZTE / Nubia": [
    ["ZTE Blade / Axon", M("ZTE", "Blade A5 2020, Blade A7 2020, Blade A31, Blade A51, Blade A52, Blade A53, Blade A54, Blade A72, Blade A73, Blade V10, Blade V20 Smart, Blade V30, Blade V40, Blade V40 Design, Blade V50, Blade V60, Blade V70, Axon 10 Pro, Axon 11, Axon 20, Axon 30, Axon 40 Ultra")],
    ["Nubia", M("Nubia", "Red Magic 3, Red Magic 3S, Red Magic 5G, Red Magic 5S, Red Magic 6, Red Magic 6S Pro, Red Magic 7, Red Magic 7S Pro, Red Magic 8 Pro, Red Magic 8S Pro, Red Magic 9 Pro, Red Magic 10 Pro, Z50, Z50S Pro, Z60 Ultra, Z70 Ultra, Flip, Focus, V60")]
  ],

  "Lenovo / Meizu": [
    ["Lenovo", M("Lenovo", "K9, K12, K13, K14, Z5, Z5 Pro, Z5s, Z6, Z6 Pro, S5 Pro, Legion Phone Duel, Legion Phone Duel 2, Legion Y70, Legion Y90")],
    ["Meizu", M("Meizu", "Note 8, Note 9, M8, M10, X8, 16, 16s, 16T, 17, 17 Pro, 18, 18 Pro, 18s, 18x, 20, 20 Pro, 20 Infinity, 21, 21 Pro, 21 Note")]
  ],

  "Nothing / CMF": [
    ["Nothing", M("Nothing", "Phone (1), Phone (2), Phone (2a), Phone (2a) Plus, Phone (3), Phone (3a), Phone (3a) Pro, Phone (4a)")],
    ["CMF", M("CMF", "Phone 1, Phone 2 Pro")]
  ],

  "Itel": [
    ["Itel", M("Itel", "A49, A56, A58, A60, A60s, A70, A80, P40, P40+, P55, P55+, P65, S18, S23, S23+, S24, S25, Vision 1, Vision 1 Pro, Vision 3")]
  ],

  "Защищённые и другие": [
    ["Защищённые", M("Blackview", "BV4900, BV5900, BV6600, BV8800, BV9600, BV9800 Pro, BV9900, BL8800")
      .concat(M("Ulefone", "Armor 9, Armor 11, Armor 12, Armor 13, Armor 15"))
      .concat(M("Doogee", "S88 Pro, S98, S100, V30, V Max, Blade 10"))
      .concat(M("Oukitel", "WP5, WP15, WP19, WP21, WP30"))
      .concat(M("Cat", "S62 Pro, S75"))],
    ["Cubot / Umidigi / Fairphone", M("Cubot", "Note 20, Note 40, KingKong X, P80")
      .concat(M("Umidigi", "A9, A11, A13, Bison X10, Bison GT2, G5"))
      .concat(M("Fairphone", "3, 3+, 4, 5, 6"))
      .concat(M("BlackBerry", "KEY2, KEY2 LE"))],
    ["TCL / Alcatel", M("TCL", "10 Pro, 20 SE, 20 Pro 5G, 30 SE, 30 5G, 40 SE, 40 NXTPAPER, 50 SE, 50 NXTPAPER")
      .concat(M("Alcatel", "3X (2019), 1S (2020), 3L (2020), 1V (2021), 1B (2022)"))]
  ]
};

/* Убираем дубликаты внутри групп */
Object.keys(DB).forEach(function (b) {
  DB[b].forEach(function (g) {
    g[1] = g[1].filter(function (v, i, a) { return a.indexOf(v) === i; });
  });
});

/* =====================================================================
   НАСТРОЙКИ
   ===================================================================== */
var PHONE_MAIN  = "77002151617";   // основной WhatsApp
var PHONE_ADMIN = "77786459056";   // главный администратор
var ADDRESS     = "Орбита 3, 5/9";
var OTHER_BRAND = "Другой бренд";

var ACTIONS = {
  acc: {
    emoji: "🎧", title: "Купить аксессуары", sub: "Чехлы, стёкла, зарядки, наушники и многое другое",
    cls: "", label: "Покупка аксессуаров", field: "Нужно",
    detailTitle: "Что вам нужно?", detailSub: "Выберите один или несколько вариантов",
    opts: [["🛡️", "Чехол"], ["📱", "Защитное стекло"], ["🧴", "Защитная плёнка"], ["🔌", "Зарядное устройство"], ["🧵", "Кабель"], ["🎧", "Наушники"], ["🔋", "Powerbank"], ["🚗", "Автодержатель / зарядка"], ["📷", "Защита камеры"], ["💾", "Карта памяти"], ["⌚", "Умные часы / браслет"], ["✨", "Другое"]]
  },
  rep: {
    emoji: "🛠️", title: "Сдать в ремонт", sub: "Быстрая диагностика и качественный ремонт",
    cls: "repair", label: "Ремонт телефона", field: "Проблема",
    detailTitle: "Что случилось с телефоном?", detailSub: "Отметьте проблему — мастер уточнит детали",
    opts: [["📱", "Разбит экран"], ["🔋", "Замена аккумулятора"], ["🔌", "Не заряжается / разъём"], ["⚫", "Не включается"], ["💧", "Попала вода"], ["📷", "Камера"], ["🔈", "Динамик / микрофон"], ["🧩", "Задняя крышка / корпус"], ["🔄", "Зависает / прошивка"], ["📶", "Нет сети / Wi-Fi"], ["🔘", "Кнопки"], ["🔍", "Нужна диагностика"]]
  },
  sell: {
    emoji: "💰", title: "Продать телефон", sub: "Оценим быстро и выгодно",
    cls: "sell", label: "Продажа телефона", field: "Состояние",
    detailTitle: "В каком состоянии телефон?", detailSub: "Это поможет назвать точную цену",
    opts: [["🌟", "Идеальное"], ["👍", "Хорошее"], ["🩹", "Есть царапины"], ["📉", "Разбит экран"], ["🔧", "Был в ремонте"], ["⚫", "Не включается"]],
    single: true
  }
};

/* =====================================================================
   СОСТОЯНИЕ И ПОМОЩНИКИ
   ===================================================================== */
var S = { action: null, brand: null, model: null, details: [], note: "", memory: "", step: 0 };
var STEP_NAMES = ["Услуга", "Бренд", "Модель", "Детали", "Готово"];

function $(id) { return document.getElementById(id); }

function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function countModels(b) {
  return DB[b].reduce(function (n, g) { return n + g[1].length; }, 0);
}

function setProgress() {
  $("barFill").style.width = ((S.step + 1) / STEP_NAMES.length * 100) + "%";
  $("stepsLabel").textContent = "Шаг " + (S.step + 1) + " из " + STEP_NAMES.length + " · " + STEP_NAMES[S.step];
  $("backBtn").classList.toggle("hidden", S.step === 0);
  $("sticky").classList.toggle("hidden", S.step !== 4);
}

function go(step, scroll) {
  S.step = step;
  setProgress();
  try {
    [renderAction, renderBrand, renderModel, renderDetails, renderFinal][step]();
  } catch (err) {
    $("app").innerHTML = '<div class="error-box">Произошла ошибка: ' + esc(err.message) + '. Обновите страницу и попробуйте снова.</div>';
    if (window.console) console.error(err);
  }
  if (scroll !== false) $("flow").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =====================================================================
   ШАГ 1: УСЛУГА
   ===================================================================== */
function renderAction() {
  var html = Object.keys(ACTIONS).map(function (k) {
    var a = ACTIONS[k];
    return '<button type="button" class="card ' + a.cls + '" data-k="' + k + '">' +
      

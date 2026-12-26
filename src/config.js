require("dotenv").config();

module.exports = {
  botToken: process.env.BOT_TOKEN,
  timezone: "Asia/Tashkent",
  // Masjid qidirish: avval 2 km, topilmasa 5 km, 20 km, 100 km, keyin butun O'zbekiston
  searchRadii: [2000, 5000, 20000, 100000, Infinity],
  maxMosques: 5,
  // O'zbekiston taqvimiga yaqinlashtirilgan maxsus sozlama (Aladhan method 99).
  // 26-12-2026 Toshkent jadvali bo'yicha tanlangan.
  prayerMethod: 99,
  // Bomdod burchagi, Shom (standart), Xufton burchagi
  methodSettings: "15.5,null,15",
  // Daqiqali tuzatish: Imsak,Bomdod,Quyosh,Peshin,Asr,Shom,Sunset,Xufton,Midnight
  prayerTune: "0,0,-5,4,0,5,0,0,0",
  // Asr: 1 = Hanafiy
  asrSchool: 1,
  
  // Vaqt kirgandan keyin xabar yuborish uchun maksimal kechikish (daqiqa)
  notifyGraceMinutes: 5
};
 

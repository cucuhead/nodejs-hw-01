// src/scripts/countContacts.js

import { readContacts } from '../utils/readContacts.js';

export const countContacts = async () => {
  try {
    // 1. readContacts yardımcı fonksiyonunu kullanarak tüm kişileri oku
    const contacts = await readContacts();

    // 2. Listenin uzunluğunu (sayısını) al
    const count = contacts.length;

    // 3. Sayıyı konsola yazdır
    console.log(`Toplam kayıtlı kişi sayısı: ${count}`);

    // 4. Sayıyı döndür
    return count;
  } catch (error) {
    console.error('Kişi sayma hatası:', error);
    return 0; // Hata durumunda 0 döndür
  }
};

// npm run count komutu bu fonksiyonu çağırır
countContacts();

// src/scripts/getAllContacts.js

import { readContacts } from '../utils/readContacts.js';

export const getAllContacts = async () => {
  try {
    // 1. readContacts yardımcı fonksiyonunu kullanarak tüm kişileri oku
    const contacts = await readContacts();

    // 2. Kişileri konsola yazdır (Bu kısım ödevin kabul kriteri için önemlidir)
    console.log('Tüm İletişim Bilgileri:', contacts);

    // 3. Okunan diziyi döndür
    return contacts;
  } catch (error) {
    console.error('Kişileri getirme hatası:', error);
    return []; // Hata durumunda boş dizi döndür
  }
};

// npm run get-all komutu bu fonksiyonu çağırır
getAllContacts();

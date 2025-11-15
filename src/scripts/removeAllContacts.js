// src/scripts/removeAllContacts.js

import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  try {
    // 1. readContacts'a gerek yok. writeContacts'ı doğrudan boş bir diziyle çağırarak
    // dosyanın içeriğini tamamen boşaltıyoruz.
    await writeContacts([]);
    console.log('Tüm iletişim bilgileri başarıyla silindi.');
  } catch (error) {
    console.error('Tüm kişileri silme hatası:', error);
  }
};

// npm run remove-all komutu bu fonksiyonu çağırır
removeAllContacts();

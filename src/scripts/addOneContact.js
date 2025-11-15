// src/scripts/addOneContact.js

import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

export const addOneContact = async () => {
  try {
    // 1. Mevcut kişileri oku
    const currentContacts = await readContacts();

    // 2. Yeni sahte kişiyi oluştur
    const newContact = createFakeContact();

    // 3. Mevcut kişilere yenisini ekle
    const updatedContacts = [...currentContacts, newContact];

    // 4. Güncellenmiş listeyi dosyaya yaz
    await writeContacts(updatedContacts);

    console.log(
      `Yeni bir kişi başarıyla eklendi. Toplam kişi sayısı: ${updatedContacts.length}`,
    );
  } catch (error) {
    console.error('Tek kişi ekleme hatası:', error);
  }
};

// npm run add-one komutu bu fonksiyonu çağırır
addOneContact();

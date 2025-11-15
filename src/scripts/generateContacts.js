// src/scripts/generateContacts.js

import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js'; // Şablonun sağladığı fonksiyon

// Kaç tane yeni kişi oluşturulacağını belirleyen sabit
const generateCount = 5;

export const generateContacts = async () => {
  try {
    // 1. Mevcut kişileri oku
    const currentContacts = await readContacts();

    // 2. Yeni sahte kişileri oluştur
    const newContacts = [];
    for (let i = 0; i < generateCount; i++) {
      newContacts.push(createFakeContact());
    }

    // 3. Mevcut kişilere (currentContacts) yenilerini (newContacts) ekle
    const updatedContacts = [...currentContacts, ...newContacts];

    // 4. Güncellenmiş listeyi dosyaya yaz
    await writeContacts(updatedContacts);

    console.log(
      `${generateCount} yeni kişi başarıyla eklendi. Toplam kişi sayısı: ${updatedContacts.length}`,
    );
  } catch (error) {
    console.error('Kişi üretme hatası:', error);
  }
};

// npm run generate komutu bu fonksiyonu çağırır
generateContacts();

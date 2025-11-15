// src/scripts/removeLastContact.js

import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeLastContact = async () => {
  try {
    // 1. Oku: Mevcut kişileri al
    const currentContacts = await readContacts();

    // 2. Mantık: Dizi boş değilse, son elemanı sil
    if (currentContacts.length > 0) {
      // slice(0, -1) son eleman hariç tüm elemanları içeren yeni bir dizi oluşturur
      const updatedContacts = currentContacts.slice(0, -1);

      // 3. Yaz: Güncellenmiş listeyi dosyaya kaydet
      await writeContacts(updatedContacts);
      console.log(
        'Son kişi başarıyla silindi. Kalan kişi sayısı:',
        updatedContacts.length,
      );
    } else {
      console.log('Silinecek kişi yok, liste zaten boş.');
    }
  } catch (error) {
    console.error('Son kişiyi silme hatası:', error);
  }
};

// npm run remove-last komutu bu fonksiyonu çağırır
removeLastContact();

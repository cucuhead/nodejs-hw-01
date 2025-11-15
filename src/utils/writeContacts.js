// src/utils/writeContacts.js

import fs from 'node:fs/promises';
import { PATH_DB } from '../constants/contacts.js';

export const writeContacts = async (contacts) => {
  try {
    // 1. JavaScript dizisini, okunabilirlik için 2 boşluk girintili JSON metnine dönüştür
    const data = JSON.stringify(contacts, null, 2);

    // 2. Veriyi dosyaya yaz
    await fs.writeFile(PATH_DB, data, 'utf8');
  } catch (error) {
    console.error('Dosya yazma hatası:', error);
    throw error;
  }
};

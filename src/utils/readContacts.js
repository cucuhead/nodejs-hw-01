// src/utils/readContacts.js

import fs from 'node:fs/promises';
import { PATH_DB } from '../constants/contacts.js';

export const readContacts = async () => {
  try {
    // 1. Dosyanın içeriğini metin olarak oku
    const data = await fs.readFile(PATH_DB, { encoding: 'utf8' });

    // 2. JSON metnini JavaScript dizisine dönüştür
    const contacts = JSON.parse(data);

    return contacts;
  } catch (error) {
    // Dosya mevcut değilse (ilk çalıştırmada olabilir), boş dizi döndür
    if (error.code === 'ENOENT') {
      return [];
    }
    console.error('Dosya okuma hatası:', error);
    throw error;
  }
};

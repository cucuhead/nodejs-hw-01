// src/constants/contacts.js

import path from 'node:path';

// process.cwd() (Current Working Directory) uygulamanın çalıştığı kök dizini (nodejs-hw-01) verir.
// path.join ile işletim sistemi uyumlu (Windows/Linux fark etmeksizin) bir dosya yolu oluşturulur.
export const PATH_DB = path.join(process.cwd(), 'src', 'db', 'db.json');

import { readFile, writeFile } from 'node:fs/promises';

// Yazma işlemlerini aynı sırada çalıştırır.
let writeQueue = Promise.resolve();

export const readJsonFile = async (filePath) => {
  const data = await readFile(filePath, 'utf-8');

  try {
    return JSON.parse(data);
  } catch (error) {
    throw new Error(`JSON dosyası okunamadı veya geçersiz: ${filePath}`);
  }
};

export const writeJsonFile = async (filePath, data) => {
  const writeOperation = async () => {
    const jsonData = JSON.stringify(data, null, 2);
    await writeFile(filePath, jsonData, 'utf-8');
  };

  // currentWrite hata sonucunu çağırana iletir.
  const currentWrite = writeQueue.then(writeOperation);

  // Kuyruğun bir hata sonrasında da çalışmasını sağlar.
  writeQueue = currentWrite.catch((error) => {
    console.error('WRITE QUEUE ERROR:', error);
  });

  return currentWrite;
};

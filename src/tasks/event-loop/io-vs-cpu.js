import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);

const __dirname = path.dirname(__filename);

// CPU-bound: напишите синхронную функцию, которая считает сумму от 1 до 1 000 000 000 в цикле. Замерьте время через console.time / console.timeEnd.
function CPUBound() {

  console.time('CPU-bound');

  let result = 0
  for (let i = 1; i <= 1000000000; i++) {
    result = result + i;
  }

  console.timeEnd('CPU-bound');
  
  return result;
}

CPUBound();


// I/O-bound: прочитайте 10 файлов параллельно через Promise.all + fs.promises.readFile (файлы создайте заранее — небольшие, по ~1 КБ). Замерьте время.

async function ioBound() {
  const files = [
    'file1.txt',
    'file2.txt',
    'file3.txt',
    'file4.txt',
    'file5.txt',
    'file6.txt',
    'file7.txt',
    'file8.txt',
    'file9.txt',
    'file10.txt',
  ];

  console.time('io-bound');

  await Promise.all(
    files.map(file => {
      const filePath = path.join(__dirname, file);
      return fs.readFile(filePath)
    })
  );

  console.timeEnd('io-bound');
  
  console.log('Files read');
}

ioBound();

// Чтение файлов при I/O не блокирует event loop, потому что выполнение происходит асинхроно.

// CPU же работает в рамках одного потока и выполняет синхронный код, поэтому event loop блокируется. 
// Пока не выполнится то, что уже началось - не начинается следующее действие.
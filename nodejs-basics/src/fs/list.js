import fs from 'node:fs/promises';
import path from 'node:path';
import { logMsg, getPathData } from '../utils.js';

const errorMap = {
  ENOENT: 'FS operation failed', 
};

const { __dirname } = getPathData(import.meta.url);

const read = async () => {
  logMsg('Starting work read.js');

  const filePath = path.join(__dirname, 'files', 'fileToRead.txt');

  try {
    const data = await fs.readFile(filePath, 'utf8');
    console.log(data); 
    logMsg('Success: fileToRead.txt printed');
  } catch (error) {
    const errorMessage = errorMap[error.code] || error.message;
    logMsg ({
        msg: errorMessage,
        cause: error,
        type: 'error',
    });
  }

  logMsg('Ending work read.js');
};

await read();

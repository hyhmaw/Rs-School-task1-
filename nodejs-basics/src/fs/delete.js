import fs from 'node:fs/promises';
import path from 'node:path';
import { logMsg, getPathData } from '../utils.js';

const errorMap = {
  ENOENT: 'FS operation failed', 
};

const { __dirname } = getPathData(import.meta.url);

const remove = async () => {
  logMsg('Starting work delete.js');

  const filePath = path.join(__dirname, 'files', 'fileToRemove.txt');

  try {
    await fs.unlink(filePath);
    logMsg('Success: fileToRemove.txt deleted');
  } catch (error) {
    const errorMessage = errorMap[error.code] || error.message;
    logMsg ({
        msg: errorMessage,
        cause: error,
        type: 'error',
    });
  }

  logMsg('Ending work delete.js');
};

await remove();
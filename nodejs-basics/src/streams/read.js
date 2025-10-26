import fs from 'node:fs';
import os from 'node:os';
import { pipeline } from 'node:stream/promises';
import { stdout } from 'node:process';
import { logMsg, getPathData } from '../utils.js';
import path from 'node:path';

const dirName = 'files';
const fileName = 'fileToRead.txt';
const { __dirname } = getPathData(import.meta.url);
const filePath = path.join(__dirname, dirName, fileName);

const read = async () => {
  logMsg('Starting work read.js');

  const sourceStream = fs.createReadStream(filePath);
  sourceStream.on('end', () => process.stdout.write(os.EOL));

  try {
    await pipeline(sourceStream, stdout);
  } catch (err) {
    logMsg(err, 'error');
  }

  logMsg('Ending work read.js');
};

await read();
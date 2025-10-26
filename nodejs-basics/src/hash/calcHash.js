import { logMsg, getPathData } from '../utils.js';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

const { __dirname } = getPathData(import.meta.url);
const dirName = 'files';
const fileName = 'fileToCalculateHashFor.txt';
const filePath = path.join(__dirname, dirName, fileName);
const hashAlgorithm = 'sha256';

const calculateHash = async () => {
  logMsg('Starting work calcHash.js');

  const hash = createHash(hashAlgorithm);

  try {
    const stream = createReadStream(filePath);
    await pipeline(stream, hash);
    logMsg(hash.digest('hex'), 'important');
  } catch (err) {
    logMsg(err, 'error');
  }

  logMsg('Ending work calcHash.js');
};

await calculateHash();
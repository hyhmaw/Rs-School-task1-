import { logMsg } from '../utils.js';

const parseEnv = () => {
    logMsg('Starting work env.js');  

    const rssVars = Object.entries(process.env)
        .filter(([key]) => key.startsWith('RSS_'))
        .map(([key, value]) => `${key}=${value}`);

    const message = rssVars.length === 0
        ? 'No RSS variables found'
        : rssVars.join('; ');

    logMsg(message);  

    logMsg('Ending work env.js');  
};

parseEnv();
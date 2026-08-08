import{generateKeyPairSync, verify, sign} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import{homedir} from 'node:os';
import {join} from 'node:path';

const CONFIG_DIR = join(homedir(),'.kairos');
const CONFIG_PATH = process.env.KAIROS_CONFIG_PATH ?? join(CONFIG_DIR, 'config.json');

export function generatekeys(){
    const {privateKey, publicKey} = generateKeyPairSync('ed25519');
    return{
        publicKey: publicKey.export({type:'spki',format:'pem'}),
        privateKey: privateKey.export({type:'pkcs8',format:'pem'})
    }
}

export function signnonce(nonce, privateKey){
    const key = {key:privateKey,format:'pem'};
    const signature = sign(null,Buffer.from(nonce),key);
    return signature.toString('base64');
}

export function verifysign(nonce, signature, publicKey){
    const key = {key: publicKey, format:'pem'};
    const signatures = Buffer.from(signature,'base64');
    return verify(null,Buffer.from(nonce),key,signatures);
}


export function loadorcreateconfig(){
    if(existsSync(CONFIG_PATH)){
        return JSON.parse(readFileSync(CONFIG_PATH,'utf-8'))
    }
    const {privateKey, publicKey} = generatekeys();
    const config = {publicKey,privateKey};
    
    if (!existsSync(CONFIG_DIR)) mkdirSync(CONFIG_DIR, { recursive: true });
    writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), { mode: 0o600 });

    return config;
}

export function savetoken(token,username) {
  const config = loadorcreateconfig();
  config.token = token;
  config.username = username;
  writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), { mode: 0o600 });
}

export function configExists() {
  return existsSync(CONFIG_PATH);
}

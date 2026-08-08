import {loadorcreateconfig, signnonce, savetoken, configExists} from './keys.js'
import { ask } from './prompt.js';

const SERVER = process.env.KAIROS_SERVER_URL || "http://localhost:3000"

export async function register(){
    const isFirstRun = !configExists();
    const config = loadorcreateconfig();

    let username;
    if (isFirstRun) {
      username = await ask('Choose a username: ');
    }

    const registerRes = await fetch(`${SERVER}/auth/register`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({publicKey:config.publicKey, username}),
    });

     const registerData = await registerRes.json();

  if (isFirstRun && registerData.username) {
    console.log(`Registered as "${registerData.username}"`);
  }

    const challengeRes = await fetch(`${SERVER}/auth/challenge`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({publicKey:config.publicKey}),
    });

    const {nonce} = await challengeRes.json();
    const signature = signnonce(nonce,config.privateKey);

    const verifyRes = await fetch(`${SERVER}/auth/verify`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({publicKey:config.publicKey,signature}),

    })

    const {token,error} = await verifyRes.json();

    if(error){
        console.log('login failed:',error);
        return false;
    }
    savetoken(token, username);
    // console.log('logged in succesfully');
    return true;
}


// register();

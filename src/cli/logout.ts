import {configExists} from "./keys.ts";

export async function logout(){
    if(configExists()){
        const {homedir} = await import('node:os');
        const {join} = await import('node:path');
        const {unlinkSync} = await import('node:fs');

        const CONFIG_DIR = join(homedir(),'.kairos');
        const CONFIG_PATH = join(CONFIG_DIR,'config.json');

        unlinkSync(CONFIG_PATH);
        console.log("Logged out successfully.");
    } else {
        console.log("No configuration found. You are not logged in.");
    }
}

// logout();
import figlet from 'figlet';
import gradient from 'gradient-string';
import {configExists,loadorcreateconfig} from './keys.ts';
import { register } from './register.ts';
import ora from 'ora';
import { select } from '@inquirer/prompts';
import readline from 'node:readline';
import {ask} from './prompt.ts';
import boxen from 'boxen';
import chalk from 'chalk';
import {logout} from './logout.ts';
import { io } from 'socket.io-client';



const SERVER1 = "http://localhost:3000";
const width = process.stdout.columns || 80;
const SERVER2 = "http://localhost:3400";


function center(text: string): string {
  const width = process.stdout.columns || 80;
  return text
    .split('\n')
    .map((line) => {
      const pad = Math.max(0, Math.floor((width - line.length) / 2));
      return ' '.repeat(pad) + line;
    })
    .join('\n');
}



function showbanner(){
  const rawBanner = figlet.textSync('KAIROS', { font: 'ANSI Shadow' });
  const centeredBanner = center(rawBanner); 
  const mintext = center("There is no upload. There is only permission.");
  const coloredBanner = gradient(['#ff5353', '#da1f1f']).multiline(centeredBanner);
  console.log('\n' + coloredBanner);
  console.log(chalk.dim(mintext + '\n'));
}

async function main(){
  showbanner();
  const firstrun = !configExists();

  const spinner = ora('Checking registration status...').start();
  await new Promise((r) => setTimeout(r, 2000));

  if(firstrun) {
    spinner.text = 'First run detected. Registering...';
    const ok = await register();
    if (!ok) {
      spinner.fail('Registration failed. Exiting.');
      process.exit(1);
    }
    spinner.succeed('   Registration successful!');
  } else {
    spinner.succeed('  i can see you');
  }

  const data = loadorcreateconfig();
  console.log(boxen(`  so you logged in as ${data.username}!`, { padding: 0.3, borderColor: 'red',  width: width - 2, title: 'greetings', titleAlignment: 'center'}));


  console.log(chalk.dim('  type /menu for the options.\n'));

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  rl.prompt();

  rl.on('line', async (input) => {
    if(input.trim() === '/join') {
      process.exit(0);
    }
    if(input.trim()==='/menu'){
      rl.close();
      const choice = await select({
      message: '\n'+'What would you like to do?'+'\n',
      choices: [
        {name:'Join a room', value: 'join' },
        {name:'Create a room', value: 'create' },
        {name:'all rooms', value: 'rooms'},
        {name:'delete account', value:'logout'},
        {name:'chat with me', value:'assistant'},
        {name:'build something', value:'builder'},
        {name: 'exit', value: 'exit'},
      ],
    });
    // rl.resume();
    console.log(chalk.dim(`You selected: ${choice}`));
    switch(choice){
      case 'join':
        // rl.pause();
        const roomcode = await ask("Enter room code to join: ");
        const codename = await ask("Enter your codename: ");
        // rl.resume();
        console.log(chalk.dim(`Joining room ${roomcode} as ${codename}...`));
        const socket = io(SERVER2, { auth: { token: data.token } });
        socket.on("connect",()=>{
          console.log(chalk.dim(`Connected to server with id: ${socket.id}`));
          socket.emit("room:join",{roomcode,codename},(res:any)=>{
            console.log(chalk.dim("Join result:",res));
          });
        });
        break;     
      case 'logout':
        console.log(chalk.dim('Logging out...'));
        await logout();
        break;


      case 'create':
        spinner.start('Creating room...');
        await new Promise((r) => setTimeout(r, 1000));
        spinner.succeed('Room creation process started.');
        // const roomcode2 = await ask("Enter a room code to create: ");
        // const codename2 = await ask("Enter your codename: ");
        const socket2 = io(SERVER2, { auth: { token: data.token } });
        await new Promise<void>((resolve) => socket2.on("connect", () => resolve()));
        // rl.pause();
        let created = false;
        const code2 = await ask("Enter a room code to create: ");
        const codename2 = await ask("Enter your codename: ");
        // rl.resume();
        while(!created){         
          const res:any = await new Promise((resolve)=>socket2.emit("room:create",{code:code2,codename:codename2},resolve));
          if(res.success){
            console.log(chalk.dim(`Room ${code2} created successfully!`));
            created = true;
          } else {
            console.log(chalk.dim(`Failed to create room choose a diff code: ${res.error}`));
          }
        }
        
        // console.log(chalk.dim('to join run /join'));
        if(created){
          socket2.emit("room:join",{roomcode:code2,codename:codename2},(res:any)=>{
            console.log(boxen(`  You have successfully joined ${code2}! as ${codename2}`, { padding: 0.3, borderColor: 'red',  width: width - 2, title: `welcome to ${code2}`, titleAlignment: 'center'}));
          });
        }

        
        break;
      case 'rooms':
        spinner.start('Fetching rooms...');
        await new Promise((r) => setTimeout(r, 1000));
        spinner.succeed('Room list fetched.');
        console.log(chalk.dim('Available rooms:'));
        // Here you would fetch and display the list of rooms from the server
        break;

      case 'assistant':
        console.log(chalk.dim('backlog'));
        break;
      case 'builder':
        console.log(chalk.dim('backlog'));
        break;
      case 'exit':
        console.log(chalk.dim('Exiting...'));
        process.exit(0);
        break;
      default:
        console.log(chalk.dim('Invalid choice.'));
    }
  }
    rl.prompt();
});






  // // const config = loadorcreateconfig();
  

  // if(firstrun){
  //   console.log("Welcome to Kairos! It seems this is your first time running the application let us register you real quick.");
  //   const ok = await register();
  //   if (!ok) process.exit(1);
  // }

  // const data = loadorcreateconfig();
  // console.log(`Welcome back ${data.username}!`);

  // const roomcode = await ask("Enter room code to join: ");
  // const codename = await ask("Enter your codename: ");
 
  // const socket = io(SERVER2, { auth: { token: data.token },
  // });

  // socket.on("connect",()=>{
  //   console.log(`Connected to server with id: ${socket.id}`);
  //   socket.emit("room:join",{roomcode,codename},(res:any)=>{
  //     console.log("Join result:",res);
  //   });
  // });


}

main();
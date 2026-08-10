import React, { useEffect, useState } from 'react';
import { render, Box, Text, useInput } from 'ink';
import TextInput from 'ink-text-input';
import figlet from 'figlet';
import gradient from 'gradient-string';
import ora from 'ora';
import { spinners } from 'ora';
import { io } from 'socket.io-client';
import {register} from './register.ts';

import { useRef } from "react";
import { loadorcreateconfig,configExists } from './keys.ts'
import { Socket } from "socket.io-client";



const banner = figlet.textSync('KAIROS', { font: 'ANSI Shadow' });
const coloredBanner = gradient(['#ff5353', '#da1f1f']).multiline(banner);
const SERVER2 = "http://localhost:3400";


function App() {
  const [messages, setMessages] = useState<string[]>([]);
  // const [joinroom, setjoinroom] = useState(false);
  const [input, setInput] = useState('');
  const [menu,showmenu] = useState(false);
  const menuoptions = ['Join a room','join a room', 'create a room','list rooms', 'exit kairos']
  const [selectedIndex,setselectedIndex] = useState(0);
  const [joinStep, setJoinStep] = useState<'code' | 'codename' | null>(null);
  const [pendingRoomCode, setPendingRoomCode] = useState('');
  const [inroom,setinroom] = useState(false);
  const socketRef = useRef<Socket | null>(null);
  // const socketRef = useRef<any>(null);
  

  useEffect(()=>{
    if(!configExists){
      register();
    }
  },[]);


  useEffect(() => {
      const data = loadorcreateconfig();

      const socket = io(SERVER2, {
          auth: {
              token: data.token,
          },
      });

      socketRef.current = socket;

      socket.on("message:new", (msg) => {
          setMessages(prev => [
              ...prev,
              `${msg.codename}: ${msg.text}`,
          ]);
      });

      socket.on("room:presence", (msg) => {
          setMessages(prev => [
              ...prev,
              `> ${msg.codename} ${msg.event}`,
          ]);
      });

      return () => {
          socket.disconnect();
      };
  }, []);

  

  // const data = loadorcreateconfig();
  
  const handleSubmit = (value: string) => {
  const trim = value.trim();
  const text = trim;
  
    if (trim === "/leave") {
        socketRef.current?.emit("room:leave", (res: any) => {
            if (res.success) {
                setMessages(prev => [...prev, "> Left room"]);
                setinroom(false);
            }
        });
        
        setInput("");
        return;
    }

    if (inroom) {
        socketRef.current?.emit("message:send", text, (res: any) => {
            if (res.error) {
                setMessages(prev => [...prev, `> ${res.error}`]);
            }
        });

        setInput("");
        return;
    }

  

    // if(joinroom){
    //   setInput('joining room');
    //   return;
    // }

    if(joinStep == 'code'){
      const roomcode = trim;
      setMessages((prev)=>[...prev, `> Joining Room: ${roomcode}`])
      // setJoinStep('codename');
      socketRef.current?.emit("room:join",{roomcode},(res:any)=>{
        if(res.error){
          setMessages(prev => [...prev, `> ${res.error}`]);
          return;
        }
        if(!res.needsCodename){
          setMessages((prev)=>[...prev,`> welcome back in ${roomcode}`]);
          setinroom(true);
          setJoinStep(null);
          return;
        }
        setPendingRoomCode(roomcode);
        setJoinStep("codename");
        setMessages((prev)=>[...prev,`> First time in ${roomcode}, enter codename`])
      })
      setInput('')
      return;
    }

    if(joinStep == 'codename'){
      // const data = loadorcreateconfig()
      const codename = trim;
      setMessages((prev) => [...prev, `> Codename: ${codename}`]);
      socketRef.current?.emit("room:join-new",{roomcode:pendingRoomCode,codename},
        (res:any)=>{
          if(res.error){
            setMessages(prev => [...prev, `> ${res.error}`]);
            return;
          }
          setMessages(prev=>[...prev,`> Joined room: ${pendingRoomCode} as ${res.codename} run /help to know more commands`])
          setinroom(true);
        }
      )
      setInput('');
      setJoinStep(null);
      return;
    }


   
    if(trim === '/quit'){
      setInput('');
      process.exit(0);
    }else if(trim === '/clear'){
      setMessages([]);
    }else if(trim === '/menu'){
      showmenu(true);

    }else{
    setMessages((prev) => [...prev, value]);
    }
    setInput('');
  };

  useInput((char,key)=>{
    if(!menu) return;
    if(key.upArrow){
      setselectedIndex((prev)=>Math.max(0,prev-1));
    }else if(key.downArrow){
      setselectedIndex((prev)=>Math.min(menuoptions.length - 1, prev + 1));
    }else if(key.return){
      switch(selectedIndex){
        case 1:
          setJoinStep('code');
          setMessages((prev) => [...prev, `> Enter Room Code`]);
          showmenu(false);
          break;
        case 2:
          setInput('creating-room')
          showmenu(false);
          break;
        case 3:
          setInput('list-rooms')
          showmenu(false);
          break;
        case 4:
          process.exit(0);
          break;
        default:
          setInput('select-something')
          showmenu(false);
      }
    }
  })

  

  return (
    <Box flexDirection="column" height={process.stdout.rows}>
      

      <Box flexDirection='column' height={process.stdout.rows} alignItems='center'>
        <Box marginTop={3}>
          <Box flexDirection='rows'>
          <Text>{coloredBanner}</Text>
          <Box alignItems='center' flexDirection='column' height={process.stdout.rows} marginTop={2} gap={0.8}>
          <Text>we're working together until you die.</Text>
          <Text color='gray'>version @1.1.0</Text>
          </Box>
          </Box>
        </Box>
      </Box>

      {/* {joinroom && (
        spinner.start('Fetching rooms...');
        await new Promise((r) => setTimeout(r, 1000));
        spinner.succeed('Room list fetched.');
      )} */}


      {menu && (
          <Box flexDirection="column">
            {menuoptions.map((opt, i) => (
              <Text key={i} color={i === selectedIndex ? 'red' : 'white'}>
                {i === selectedIndex ? '> ' : '  '}{opt}
              </Text>
            ))}
          </Box>
      )}


      <Box flexDirection="column" flexGrow={1} marginLeft={2}>
        {messages.map((m, i) => (
          <Text key={i}>-{m}</Text>
        ))}
      </Box>

      <Box borderStyle="round" borderColor="#da1f1f" marginLeft={1} marginRight={1} flexGrow={1}>
        <TextInput focus={!menu} value={input} onChange={setInput} onSubmit={handleSubmit} placeholder='  type /menu to get started'/>
      </Box>



    </Box>
  );
}

render(<App />);
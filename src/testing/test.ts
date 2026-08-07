import { io } from "socket.io-client";
import { readFileSync } from "fs";
const fileBuffer = readFileSync("./test.txt");

const TOKEN_A = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YTc2MWU2YjZkNzM5YTQ0YWUxNTI2N2QiLCJpYXQiOjE3ODYxMjU5MzIsImV4cCI6MTc4ODcxNzkzMn0.POPLCsGLsLSWXm2K_pFpBebH-SAhPuIFHnWK9-fTUuM";
const TOKEN_B = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YTc2MWVhNTZkNzM5YTQ0YWUxNTI2N2UiLCJpYXQiOjE3ODYxMjU5OTAsImV4cCI6MTc4ODcxNzk5MH0.L9NzPTH-80DqL9AZKuwd-fgYA80iy4qugyxYd9Ahfyo";

const SERVER_URL = "http://localhost:3400"; // matches your PORT in server.ts

function makeClient(label: string, token: string) {
  const socket = io(SERVER_URL, { auth: { token } });

  socket.on("connect", () => console.log(`[${label}] connected: ${socket.id}`));
  socket.on("connect_error", (err) => console.log(`[${label}] rejected: ${err.message}`));
  socket.on("room:presence", (data) => console.log(`[${label}] presence event:`, data));
  socket.on("message:new", (msg) => console.log(`[${label}] message: [${msg.codename}]: ${msg.text}`));
  socket.on("file:incoming", (file) => {
  console.log(`[${label}] file received: ${file.name} (${file.size} bytes, ${file.mimeType})`);

});

  return socket;
}

async function main() {
  const clientA = makeClient("A", TOKEN_A);

  // give A a moment to connect before joining
  await new Promise((r) => setTimeout(r, 500));

  clientA.emit("room:join", { roomcode: "test123", codename: "yasfs" }, (res: unknown) => {
    console.log("[A] join result:", res);
  });

  // wait, then bring in B so we can watch A receive the broadcast
  await new Promise((r) => setTimeout(r, 1500));

  const clientB = makeClient("B", TOKEN_B);
  await new Promise((r) => setTimeout(r, 500));

  clientB.emit("room:join", { roomcode: "test123", codename: "sowufse" }, (res: unknown) => {
    console.log("[B] join result:", res);
  });

  clientA.emit("message:send", "hey, this actually works", (res: unknown) => {
  console.log("[A] send result:", res);
});

clientA.emit("file:send", {
  name: "test.txt",
  mimeType: "text/plain",
  data: fileBuffer,
}, (res: unknown) => {
  console.log("[A] file send result:", res);
});

  // after a pause, have B leave and watch A see the "left" event
  await new Promise((r) => setTimeout(r, 2000));

  clientB.emit("room:leave", (res: unknown) => {
    console.log("[B] leave result:", res);
  });

  // keep process alive a bit to catch the final broadcast, then exit
  await new Promise((r) => setTimeout(r, 1500));
  process.exit(0);
}

main();
import {io} from 'socket.io-client';


const socket = io("http://localhost:3400", {
  auth: { token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YTc2MGU1ZTBiYmM4NWRmZmMyYTkzMTMiLCJpYXQiOjE3ODYxMjE4MjIsImV4cCI6MTc4ODcxMzgyMn0.dtdY7bOBdP18xTVk_4s0zv7bCcrFNfSTtsNZrl0VePI" },
});

socket.on("connect", () => console.log("connected!", socket.id));
socket.on("connect_error", (err) => console.log("rejected:", err.message));

socket.emit("room:join", { roomcode: "test123", codename: "yash" }, (res) => {
  console.log(res);
});
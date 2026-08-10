import express from 'express';
import {createServer} from 'http';
import {Server} from 'socket.io';
// import socketIO from 'socket.io';
import authRoutes from './src/routes/auth.js';
import dotenv from 'dotenv';
dotenv.config();
import jwt from 'jsonwebtoken';
import { prisma } from './lib/prisma.js';

const PORT = process.env.PORT || 3400;
const FILE_SIZE = 15 * 1024 * 1024;
const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

// const PORT = process.env.PORT || 3000;

io.use((socket,next)=>{
    const token = socket.handshake.auth.token;
    console.log('Received token:', token); //debugger
    if(!token){
        return next(new Error('Authentication error: Token not provided'));
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        socket.data.userId = decoded.userId;
        next();

    }catch(err){
        console.error('JWT verification failed:', err); //deburger
        next(new Error('Authentication error: Invalid token'));
    }
})

io.on('connection',(socket)=>{
    console.log(`User connected: ${socket.data.userId}`);


    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.data.userId}`);
        if (socket.data.roomCode) {
            io.to(socket.data.roomCode).emit("room:presence", {
            codename: socket.data.codename,
            event: "left",
            });
        }
    });

    socket.on("room:create", async({code,codename},callback)=>{
        try{
            const room = await prisma.room.create({data:{code}});
            const membership = await prisma.membership.create({
                data:{userId:socket.data.userId, roomId:room.id, codename}
            });
            socket.join(room.code);
            socket.data.roomCode = room.code;
            socket.data.codename = codename;
            io.to(room.code).emit("room:presence", { codename: membership.codename, event: "joined" });
            callback({ success: true, codename: membership.codename });
        }catch(err){
            callback({error:'Failed to create room'});
        }
    })

    socket.on("room:join-new",async ({roomcode,codename},callback)=>{
        const room = await prisma.room.findUnique({where:{code:roomcode}});
        if(!room){
            return callback({error:'Room not exists'})
        }

        try {
            const membership = await prisma.membership.create({
            data: { userId: socket.data.userId, roomId: room.id, codename },
            });
            socket.join(room.code);
            socket.data.roomCode = room.code;
            socket.data.codename = codename;
            io.to(room.code).emit("room:presence", { codename, event: "joined" });
            callback({ success: true, codename });
        } catch (err) {
            callback({ error: "codename taken" });
        }
    });

    
    socket.on("room:join",async ({roomcode},callback) => {
        // console.log(data);
        const room = await prisma.room.findUnique({where:{code:roomcode}});

        if(!room){
            return callback({error:'Room not found'});
        }
        
        const alrmem = await prisma.membership.findUnique({
        where: { userId_roomId: { userId: socket.data.userId, roomId: room.id } }
        });

        if(alrmem){
            socket.join(room.code);
            socket.data.roomcode = room.code;
            socket.data.codename = alrmem.codename
            return callback ({ success: true, codename: alrmem.codename, needsCodename: false });
        }

        return callback({ success: false, needsCodename: true });
    });


    socket.on("room:leave", (callback) => {
        const roomCode = socket.data.roomCode;
        const codename = socket.data.codename;

        if (!roomCode) {
            return callback?.({ error: "not in a room" });
        }

        socket.leave(roomCode);
        io.to(roomCode).emit("room:presence", { codename, event: "left" });

        socket.data.roomCode = null;
        socket.data.codename = null;

        callback?.({ success: true });
    });


    socket.on("message:send",(text,callback)=>{
        const roomCode = socket.data.roomCode;
        const codename = socket.data.codename;

        if(!roomCode){
            return callback?.({error:'not in a room'});
        }

        io.to(roomCode).emit("message:new", {
            codename,
            text,
            sentAt: new Date().toISOString(),
        });

        callback?.({ success: true });
    });


    socket.on("file:send",(file,callback)=>{
        const roomCode = socket.data.roomCode;
        const codename = socket.data.codename;

        if(!roomCode){
            return callback?.({error:'not in a room'});
        }

        const { name, mimeType, data } = file;

        if (!data || data.byteLength > FILE_SIZE) {
            return callback?.({ error: "file too large" });
        }

        io.to(roomCode).emit("file:new",{
            codename,
            name,
            mimeType,
            size: data.byteLength,
            data,
            sentAt: new Date().toISOString(),
        });

        callback?.({ success: true });
    });
});


httpServer.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});




app.use(express.json());
app.use('/auth',authRoutes);

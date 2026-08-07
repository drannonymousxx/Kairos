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
    socket.on('disconnect',()=>{
        console.log(`User disconnected: ${socket.data.userId}`);
    });
    
    socket.on("room:join",async ({roomcode, codename},callback) => {
        const room = await prisma.room.findUnique({where:{code:roomcode}});

        if(!room){
            return callback({error:'Room not found'});
        }

        try{
            const membership = await prisma.membership.upsert({
                where:{userId_roomId:{userId:socket.data.userId, roomId:room.id}},
                update:{},
                create:{userId:socket.data.userId, roomId:room.id, codename}
            });
            socket.join(roomcode);
            socket.data.roomCode = room.code;
            socket.data.codename = codename;
            io.to(room.code).emit("room:presence", { codename: membership.codename, event: "joined" });
            callback({ success: true, codename: membership.codename });
        }catch(err){
            callback({error:'Failed to join room, codename taken'});
        }
    });
});



httpServer.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});




app.use(express.json());
app.use('/auth',authRoutes);

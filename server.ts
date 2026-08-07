import express from 'express';
import {createServer} from 'http';
import {Server} from 'socket.io';
import authRoutes from './src/routes/auth.js';
import dotenv from 'dotenv';
dotenv.config();
import jwt from 'jsonwebtoken';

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
});

httpServer.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});

app.use(express.json());
app.use('/auth',authRoutes);

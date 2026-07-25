import{Router} from 'express';
import jwt from 'jsonwebtoken';
import {prisma} from '/home/potato/Desktop/Kairos/lib/prisma.ts';
import {consumeNonce, createNonce} from '../lib/nonce.ts';
import {verifysign} from '../cli/keys.ts';
import dotenv from 'dotenv';
dotenv.config();

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET;

router.post('/register',async (req,res)=>{
const {publicKey,username} = req.body;
if(!publicKey) return res.status(400).json({error:'public key required'})

const existing = await prisma.user.findUnique({where:{publicKey}});
if(existing) return res.status(409).json({error:'public key already registered'})

const user = await prisma.user.create({data:{publicKey,username}})
res.json({id:user.id,username:user.username})
});

router.post('/challenge', async (req,res)=>{
    const {publicKey} = req.body;

    const user = await prisma.user.findUnique({where:{publicKey}});
    if(!user) return res.status(404).json({error:'unknown user'})

    const nonce = createNonce(publicKey);
    res.json({nonce});
})

router.post('/verify',async (req,res) => {
    const {publicKey,signature} = req.body;

    const nonce = consumeNonce(publicKey);
    if(!nonce) return res.status(400).json({error:'no active session or session expired'})

    const isvalid = verifysign(nonce, signature,publicKey);
    if(!isvalid) return res.status(401).json({error:'invalid signature'})

    const user = await prisma.user.findUnique({where:{publicKey}});
    const token = jwt.sign({userId:user.id},JWT_SECRET,{expiresIn:'30d'});

    res.json({token})
})

export default router

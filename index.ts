import express from 'express';
import router  from './src/routes/auth.js';

const app = express();
app.use(express.json()); // needed to parse req.body
app.use('/auth', router);

app.listen(3000, () => console.log('Kairos server running on :3000'));

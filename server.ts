import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static('public'));
io.on('connection', (socket) => {
  socket.on('light', () => io.emit('light'));
  socket.on('blow', () => io.emit('blow'));
});

server.listen(process.env.PORT || 3000, () => console.log('Running'));
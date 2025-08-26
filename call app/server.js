const express = require('express');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static('.')); // Serve HTML & JS

io.on('connection', socket => {
    socket.on('signal', data => {
        socket.broadcast.emit('signal', data); // Send to all except sender (for demo; for prod, send to specific users)
    });
});

server.listen(3000, () => console.log('Server running at http://localhost:3000'));

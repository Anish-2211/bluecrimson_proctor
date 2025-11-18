// Reads length-prefixed JSON messages from stdin (native messaging protocol)
function readMessage() {
  const buffer = Buffer.alloc(4);
  let offset = 0;
  while (offset < 4) {
    const chunk = fs.readSync(0, buffer, offset, 4 - offset, null);
    if (chunk === 0) throw new Error('stdin closed');
    offset += chunk;
  }
  const msglen = buffer.readUInt32LE(0);
  const msgbuf = Buffer.alloc(msglen);
  offset = 0;
  while (offset < msglen) {
    const chunk = fs.readSync(0, msgbuf, offset, msglen - offset, null);
    if (chunk === 0) throw new Error('stdin closed');
    offset += chunk;
  }
  return JSON.parse(msgbuf.toString());
}

function sendMessage(msgObj){
  const msg = Buffer.from(JSON.stringify(msgObj));
  const header = Buffer.alloc(4);
  header.writeUInt32LE(msg.length, 0);
  fs.writeSync(1, header);
  fs.writeSync(1, msg);
}

const fs = require('fs');

try {
  const msg = readMessage();
  console.log('Native host received:', msg);
  sendMessage({ reply: 'ack', ts: Date.now() });
} catch (e) {
  // no-op
}

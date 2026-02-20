const EventEmitter = require('events')
const emitter = new EventEmitter()
emitter.on('ping', () => {
  console.log('pong')
})
emitter.emit('ping')
emitter.emit('ping')
emitter.emit('ping')

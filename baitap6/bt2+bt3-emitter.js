const EventEmitter = require('events')
const emitter = new EventEmitter()
emitter.on('order:created', (order) => {
  if (order.total <= 0) {
    emitter.emit('error', new Error('Invalid total'))
    return
  }
  console.log(`Order #${order.id} - total: ${order.total}`)
})
emitter.on('error', (err) => {
  console.log('ERROR:', err.message)
})
const orders = [
  { id: 1, total: 100 },
  { id: 2, total: 250 },
  { id: 3, total: -50 },
  { id: 4, total: 0 },  
  { id: 5, total: 500 }
]
orders.forEach(order => {
  emitter.emit('order:created', order)
})

class Stock {
  constructor() {
    this.observers = [];
    this.price = 0;
  }
  subscribe(observer) {
    this.observers.push(observer);
  }
  setPrice(price) {
    this.price = price;
    this.notify();
  }
  notify() {
    this.observers.forEach(o => o.update(this.price));
  }
}
class Investor {
  constructor(name) {
    this.name = name;
  }
  update(price) {
    console.log(`${this.name} nhận giá mới: ${price}`);
  }
}

const stock = new Stock();
const a = new Investor("A");
const b = new Investor("B");

stock.subscribe(a);
stock.subscribe(b);

stock.setPrice(100);
stock.setPrice(200);

//Hệ thống cũ
class LegacyPayment {
  makePayment(money) {
    console.log(`Thanh toán ${money} bằng hệ thống cũ`);
  }
}
//Adapter
class PaymentAdapter {
  constructor(legacyPayment) {
    this.legacyPayment = legacyPayment;
  }
  pay(amount) {
    this.legacyPayment.makePayment(amount);
  }
}
// Hệ thống mới
class CheckoutSystem {
  constructor(paymentMethod) {
    this.paymentMethod = paymentMethod;
  }
  checkout(amount) {
    this.paymentMethod.pay(amount);
  }
}

const oldPayment = new LegacyPayment();
const adapter = new PaymentAdapter(oldPayment);

const checkout = new CheckoutSystem(adapter);
checkout.checkout(50000); 

class CreditCardPayment {
  pay(amount) {
    console.log(`Thanh toán ${amount} bằng thẻ tín dụng`);
  }
}
class PayPalPayment {
  pay(amount) {
    console.log(`Thanh toán ${amount} bằng PayPal`);
  }
}
class ShoppingCart {
  setStrategy(strategy) {
    this.strategy = strategy;
  }

  checkout(amount) {
    this.strategy.pay(amount);
  }
}

const cart = new ShoppingCart();

cart.setStrategy(new CreditCardPayment());
cart.checkout(500);

cart.setStrategy(new PayPalPayment());
cart.checkout(300);


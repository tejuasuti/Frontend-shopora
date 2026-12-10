const checkoutSource = "https://checkout.razorpay.com/v1/checkout.js";
let checkoutScript;

function loadCheckout() {
  if (window.Razorpay) return Promise.resolve(window.Razorpay);
  if (!checkoutScript) {
    checkoutScript = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = checkoutSource;
      script.async = true;
      script.onload = () => {
        if (window.Razorpay) resolve(window.Razorpay);
        else reject(new Error("Razorpay Checkout could not start."));
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("Razorpay Checkout could not load. Try again from My Orders."));
      };
      document.head.appendChild(script);
    }).catch(error => {
      checkoutScript = null;
      throw error;
    });
  }
  return checkoutScript;
}

export async function openRazorpay(checkout, user) {
  const Razorpay = await loadCheckout();
  return new Promise((resolve, reject) => {
    let paymentReceived = false;
    const gateway = new Razorpay({
      key: checkout.keyId,
      order_id: checkout.gatewayOrderId,
      amount: checkout.amount,
      currency: checkout.currency,
      name: "SHOPORA",
      description: "Order payment",
      prefill: { name: user.name, email: user.email },
      theme: { color: "#204b3b" },
      handler: response => {
        paymentReceived = true;
        resolve(response);
      },
      modal: {
        ondismiss: () => {
          if (!paymentReceived) reject(new Error("Checkout closed. You can resume payment from My Orders."));
        }
      }
    });
    gateway.open();
  });
}

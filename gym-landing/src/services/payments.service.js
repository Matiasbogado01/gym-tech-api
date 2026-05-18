export const createPayment = async (plan) => {
  const res = await fetch("http://localhost:3001/payments/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: plan.name,
      price: plan.price,
    }),
  });

  return res.json();
};
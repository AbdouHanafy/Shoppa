export async function initPaymeePayment(order: {
  id: string;
  total: number;
  customerName: string;
  customerPhone: string;
  shopSlug: string;
}) {
  const res = await fetch(`${process.env.PAYMEE_BASE_URL}/payments/create`, {
    method: "POST",
    headers: {
      Authorization: `Token ${process.env.PAYMEE_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      vendor: process.env.PAYMEE_VENDOR_ID,
      amount: order.total,
      note: `Commande #${order.id}`,
      first_name: order.customerName.split(" ")[0],
      last_name: order.customerName.split(" ")[1] || "",
      phone: order.customerPhone,
      order_id: order.id,
    }),
  });

  return res.json();
}

export async function initKonnectPayment(order: { id: string; total: number; shopSlug: string }) {
  const res = await fetch(`${process.env.KONNECT_BASE_URL}/payments/init-payment`, {
    method: "POST",
    headers: {
      "x-api-key": process.env.KONNECT_API_KEY!,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      receiverWalletId: process.env.KONNECT_WALLET_ID,
      token: "TND",
      amount: Math.round(order.total * 1000),
      type: "immediate",
      description: `Commande #${order.id}`,
      orderId: order.id,
    }),
  });

  return res.json();
}

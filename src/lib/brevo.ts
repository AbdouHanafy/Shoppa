import * as Brevo from "@getbrevo/brevo";

const client = new Brevo.TransactionalEmailsApi();

if (process.env.BREVO_API_KEY) {
  client.setApiKey(Brevo.TransactionalEmailsApiApiKeys.apiKey, process.env.BREVO_API_KEY);
}

export async function sendEmail({ to, subject, html }: { to: string; subject: string; html: string }) {
  await client.sendTransacEmail({
    sender: { email: "noreply@shoppa.tn", name: "Shoppa" },
    to: [{ email: to }],
    subject,
    htmlContent: html,
  });
}

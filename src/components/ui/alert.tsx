type AlertProps = {
  type?: "error" | "success";
  message?: string;
};

export default function Alert({ type = "success", message }: AlertProps) {
  if (!message) {
    return null;
  }

  const className =
    type === "error"
      ? "border-danger/30 bg-danger/10 text-danger"
      : "border-success/30 bg-success/10 text-success";

  return <p className={`rounded-lg border px-4 py-3 text-sm font-bold ${className}`}>{message}</p>;
}

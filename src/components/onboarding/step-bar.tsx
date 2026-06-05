export function StepBar({ progress = 25 }: { progress?: number }) {
  return (
    <div className="h-2 rounded-full bg-primary-light">
      <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
    </div>
  );
}

export default function Loading() {
  return (
    <div className="shell pt-10" role="status">
      <span className="sr-only">Loading</span>
      <div aria-hidden className="animate-pulse space-y-4">
        <div className="h-10 w-2/3 max-w-md rounded-(--radius-control) bg-sand" />
        <div className="h-72 rounded-(--radius-media) bg-sand" />
        <div className="h-72 rounded-(--radius-media) bg-sand" />
      </div>
    </div>
  );
}

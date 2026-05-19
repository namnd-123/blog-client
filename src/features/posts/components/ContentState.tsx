import { Button } from "@/components/ui/button";

type ContentStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function ContentState({
  title,
  description,
  actionLabel,
  onAction,
}: ContentStateProps) {
  return (
    <div className="border-border bg-card rounded-lg border px-6 py-10 text-center">
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="text-muted-foreground mx-auto mt-2 max-w-md text-sm leading-6">
        {description}
      </p>
      {actionLabel && onAction ? (
        <Button className="mt-5" onClick={onAction} type="button">
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}

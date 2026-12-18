type EditorialMediaPlaceholderProps = {
  label: string;
  description: string;
  wide?: boolean;
};

export default function EditorialMediaPlaceholder({
  label,
  description,
  wide = false,
}: EditorialMediaPlaceholderProps) {
  return (
    <figure className="mb-8">
      <div
        className={`flex items-center justify-center rounded-xl border border-dashed border-border bg-secondary/40 p-8 text-center ${
          wide ? "min-h-64 md:min-h-80" : "min-h-48 md:min-h-64"
        }`}
      >
        <div>
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
    </figure>
  );
}

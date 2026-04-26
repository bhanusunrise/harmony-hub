import { Input } from "@/components/ui/input";

interface SearchToolbarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

/*
  Simple, reusable search input.
  Controlled from parent.
*/
export function SearchToolbar({
  value,
  onChange,
  placeholder = "Search...",
  className,
}: SearchToolbarProps) {
  return (
    <div className={className}>
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full sm:w-72"
      />
    </div>
  );
}
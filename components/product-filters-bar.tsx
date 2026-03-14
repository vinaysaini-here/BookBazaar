import { Search } from "lucide-react";

interface ProductFiltersBarProps {
  categories: any[];
}

export function ProductFiltersBar({ categories }: ProductFiltersBarProps) {
  return (
    <form className="mt-8 grid gap-4 rounded-[28px] border border-white/70 bg-white/80 p-5 shadow-soft md:grid-cols-5">
      <div className="relative md:col-span-2">
        <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
        <input
          name="query"
          placeholder="Search books, notes, subjects..."
          className="h-11 w-full rounded-2xl border border-border pl-11 pr-4 text-sm"
        />
      </div>
      <select name="category" className="h-11 rounded-2xl border border-border px-4 text-sm">
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category._id.toString()} value={category._id.toString()}>
            {category.name}
          </option>
        ))}
      </select>
      <select name="type" className="h-11 rounded-2xl border border-border px-4 text-sm">
        <option value="">All product types</option>
        <option value="book">Books</option>
        <option value="notes">Notes</option>
      </select>
      <button className="h-11 rounded-2xl bg-primary px-4 text-sm font-medium text-white">
        Apply filters
      </button>
    </form>
  );
}

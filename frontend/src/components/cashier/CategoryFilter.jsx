export default function CategoryFilter({
  categories,
  selected,
  onChange,
}) {
  return (
    <div className="flex gap-2 overflow-x-auto mb-5">

      <button
        onClick={() => onChange("")}
        className={`px-4 py-2 rounded-lg ${
          selected === ""
            ? "bg-ngip-accent text-ngip-bg"
            : "bg-ngip-panel"
        }`}
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onChange(cat.id)}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            selected === cat.id
              ? "bg-ngip-accent text-ngip-bg"
              : "bg-ngip-panel"
          }`}
        >
          {cat.name}
        </button>
      ))}

    </div>
  );
}
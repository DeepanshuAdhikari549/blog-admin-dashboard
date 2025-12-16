export default function SearchFilter({ search, setSearch }) {
  return (
    <input
      className="input"
      placeholder="Search blogs..."
      value={search}
      onChange={e => setSearch(e.target.value)}
    />
  );
}

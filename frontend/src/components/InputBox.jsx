export function InputBox({ placeholder, label, onChange, value }) {
  return (
    <div>
      <div className="text-sm font-medium text-left py-2">{label}</div>
      <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type="text"
        className="w-full px-2 py-1"
      />
    </div>
  );
}

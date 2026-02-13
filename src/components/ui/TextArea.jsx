function TextArea({ label, name, value, onChange, placeholder, className }) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="font-medium">{label}</label>}
      <textarea
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        rows={1}
        className={
          className ||
          "border rounded px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400"
        }
      />
    </div>
  );
}

export default TextArea;

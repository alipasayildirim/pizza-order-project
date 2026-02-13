function Checkbox({ label, name, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="hidden"
      />
      <span
        className={`flex items-center justify-center w-14 h-14 rounded-md transition-colors ${
          checked ? "bg-yellow" : "bg-[#FAF7F2]"
        }`}
      >
        {checked && (
          <span className="font-barlow font-bold text-[16px] text-black">
            ✔
          </span>
        )}
      </span>
      <span className="font-barlow">{label}</span>
    </label>
  );
}

export default Checkbox;

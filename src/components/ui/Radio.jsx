function Radio({ label, name, value, checked, onChange }) {
  return (
    <label className="cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="hidden peer"
      />
      <span className="flex items-center justify-center w-15 h-15 rounded-full border border-gray-300 bg-[#FAF7F2] font-barlow font-semibold text-dark-gray peer-checked:bg-[#FFEECC]! peer-checked:border-[#FFEECC]! transition-colors">
        {label}
      </span>
    </label>
  );
}

export default Radio;

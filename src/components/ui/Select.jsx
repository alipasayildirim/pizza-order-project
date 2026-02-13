function Select({ name, value, onChange, children, className = "" }) {
  return (
    <select name={name} value={value} onChange={onChange} className={className}>
      {children}
    </select>
  );
}
export default Select;

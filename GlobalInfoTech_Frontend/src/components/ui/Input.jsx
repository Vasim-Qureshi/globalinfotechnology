const Input = ({ type = "text", placeholder, value, onChange, disabled }) => (
  <input
    type={type}
    placeholder={placeholder}
    value={value}
    disabled={disabled}
    onChange={(e) => onChange?.(e.target.value)}
    className="input"
  />
);
export default Input;
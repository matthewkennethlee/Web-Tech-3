const Input = ({ label, value, onChange, placeholder }) => {
  return (
    <>
      <label className="converter-label">{label}</label>
      <input
        type="text"
        className="converter-input"
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    </>
  );
};

export default Input;

const Button = ({ text, onClick }) => {
  return (
    <button className="converter-button" onClick={onClick}>
      {text}
    </button>
  );
};

export default Button;

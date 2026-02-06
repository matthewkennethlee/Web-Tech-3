const CurrencyRow = ({ code, name, amount, isBase = false }) => {
  return (
    <div className={`currency-row ${isBase ? 'base-currency' : ''}`}>
      <div className="col-currency">
        <span className="flag-text">{code}</span>
        <span>{name}</span>
      </div>
      <div className="col-amount">{amount}</div>
    </div>
  );
};

export default CurrencyRow;

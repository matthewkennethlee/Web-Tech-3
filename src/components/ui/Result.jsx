const Result = ({ result }) => {
  if (result === null) return null;

  return (
    <div className="converter-result">
      <p>Hasil Konversi:</p>
      <h3>
        {isNaN(result) ? result : `Rp ${result.toLocaleString()}`}
      </h3>
    </div>
  );
};

export default Result;

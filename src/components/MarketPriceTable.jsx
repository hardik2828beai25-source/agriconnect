import './MarketPriceTable.css';

function MarketPriceTable({ prices }) {
  return (
    <div className="price-table-wrap card">
      <table className="price-table">
        <thead>
          <tr>
            <th>Crop</th>
            <th>Market</th>
            <th>Price</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {prices.map((row) => (
            <tr key={row.id}>
              <td className="price-crop">{row.crop}</td>
              <td>{row.market}</td>
              <td className="price-value">{row.price}</td>
              <td>
                <span className={`badge ${row.trend === 'up' ? 'badge-up' : 'badge-down'}`}>
                  {row.trend === 'up' ? '▲' : '▼'} {row.change}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MarketPriceTable;

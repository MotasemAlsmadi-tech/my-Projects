export function DateRangeFilter({ dateFrom, dateTo, onChangeFrom, onChangeTo }) {
  return (
    <div className="space-y-2">
      <div>
        <label className="sn-label">From</label>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => onChangeFrom(e.target.value)}
          className="sn-input"
        />
      </div>
      <div>
        <label className="sn-label">To</label>
        <input
          type="date"
          value={dateTo}
          onChange={(e) => onChangeTo(e.target.value)}
          className="sn-input"
        />
      </div>
    </div>
  )
}

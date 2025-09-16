const BalanceCard = ({ income, expense, balance }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
      {/* Balance */}
      <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 shadow-lg">
        <h3 className="text-lg font-semibold">Balance</h3>
        <p className="text-2xl font-bold mt-2">${balance.toFixed(2)}</p>
      </div>

      {/* Income */}
      <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
        <h3 className="text-lg font-semibold">Income</h3>
        <p className="text-2xl font-bold mt-2">+${income.toFixed(2)}</p>
      </div>

      {/* Expense */}
      <div className="p-6 rounded-xl bg-gradient-to-br from-rose-500 to-rose-600 shadow-lg">
        <h3 className="text-lg font-semibold">Expense</h3>
        <p className="text-2xl font-bold mt-2">-${expense.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default BalanceCard;

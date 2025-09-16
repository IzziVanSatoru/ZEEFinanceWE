import { useState } from "react";

const ExpenseForm = ({ onAdd }) => {
  const [amount, setAmount] = useState("");
  const [desc, setDesc] = useState("");
  const [type, setType] = useState("expense"); // default expense

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || !desc) return;

    const newExpense = {
      amount: parseFloat(amount),
      description: desc,
      type,
      created_at: new Date(),
    };

    await onAdd(newExpense);

    // reset form
    setAmount("");
    setDesc("");
    setType("expense");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 text-white"
    >
      <h2 className="text-xl font-semibold mb-2">Add Transaction</h2>

      <div className="flex flex-col space-y-2">
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full py-2 rounded-lg bg-blue-500 hover:bg-blue-600 transition-colors font-medium"
      >
        Save
      </button>
    </form>
  );
};

export default ExpenseForm;

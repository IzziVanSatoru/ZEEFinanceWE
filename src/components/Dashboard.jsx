import { useState, useEffect, useRef } from "react";
import { supabase } from "../libs/supabase";
import BalanceCard from "./BalanceCard";
import ExpenseForm from "./ExpenseForm";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);

  // 🔹 Ambil data dari Supabase
  const fetchExpenses = async () => {
    const { data, error } = await supabase
      .from("expenses")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) console.error("Error fetching expenses:", error.message);
    else setExpenses(data || []);
  };

  // 🔹 Tambah expense baru
  const addExpense = async (expense) => {
    const { error } = await supabase.from("expenses").insert([expense]).select();
    if (error) console.error("Error adding expense:", error.message);
    else await fetchExpenses();
  };

  // 🔹 Hapus expense permanen
  const deleteExpense = async (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    const { error } = await supabase.from("expenses").delete().eq("id", id);
    if (error) {
      console.error("Error deleting expense:", error.message);
      await fetchExpenses();
    } else {
      await fetchExpenses();
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // 🔹 Hitung balance
  const totalIncome = expenses
    .filter((e) => e.type === "income")
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const totalExpense = expenses
    .filter((e) => e.type === "expense")
    .reduce((sum, e) => sum + Number(e.amount), 0);
  const balance = totalIncome - totalExpense;

  // 🔹 Chatbot state
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // 🔹 Scroll otomatis
  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => scrollToBottom(), [messages, loading]);

  // 🔹 Fungsi ringkasan & insight
  const summarizeExpenses = () => {
    const categories = {};
    expenses.forEach(e => {
      const cat = e.category || "Umum";
      categories[cat] = (categories[cat] || 0) + Number(e.amount);
    });
    const categorySummary = Object.entries(categories)
      .map(([k, v]) => `  - ${k}: Rp${v.toLocaleString()}`)
      .join("\n");

    return `💰 Ringkasan Dashboard:\n- Income: Rp${totalIncome.toLocaleString()}\n- Expense: Rp${totalExpense.toLocaleString()}\n- Balance: Rp${balance.toLocaleString()}\n📊 Per Kategori:\n${categorySummary}`;
  };

  // 🔹 Fungsi buat "pivot table" sederhana
  const generatePivotTable = () => {
    const pivot = {};
    expenses.forEach(e => {
      const cat = e.category || "Umum";
      pivot[cat] = pivot[cat] || { income: 0, expense: 0 };
      if (e.type === "income") pivot[cat].income += Number(e.amount);
      else pivot[cat].expense += Number(e.amount);
    });
    return Object.entries(pivot)
      .map(([cat, val]) => `${cat}: Income Rp${val.income.toLocaleString()}, Expense Rp${val.expense.toLocaleString()}`)
      .join("\n");
  };

  // 🔹 Logika chatbot Dashboard
  const handleBotResponse = async (text) => {
    const lc = text.toLowerCase();

    if (lc.includes("summary") || lc.includes("ringkas") || lc.includes("histori"))
      return summarizeExpenses();

    if (lc.includes("pivot") || lc.includes("buat tabel"))
      return "📊 Pivot Table Dashboard:\n" + generatePivotTable();

    if (lc.includes("insight") || lc.includes("analisis"))
      return `💡 Insight:\n- Income terbesar: Rp${Math.max(...expenses.filter(e=>e.type==="income").map(e=>Number(e.amount))).toLocaleString() || 0}\n- Expense terbesar: Rp${Math.max(...expenses.filter(e=>e.type==="expense").map(e=>Number(e.amount))).toLocaleString() || 0}\n- Saran: Fokus kurangi kategori expense terbesar untuk balance optimal.`;

    return "⚠️ Saya hanya bisa membahas Dashboard transaksi: income, expense, balance, histori, kategori, pivot, atau insight.";
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = { sender: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const botText = await handleBotResponse(input);
      setMessages(prev => [...prev, { sender: "bot", text: botText }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { sender: "bot", text: "Terjadi kesalahan saat memproses permintaan." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => { if (e.key === "Enter") sendMessage(); };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <h1 className="text-3xl font-extrabold mb-8 tracking-tight">💸 ZEEFinanceWE</h1>

      {/* Balance Card */}
      <BalanceCard income={totalIncome} expense={totalExpense} balance={balance} />

      {/* Form Input */}
      <div className="mt-8">
        <ExpenseForm onAdd={addExpense} />
      </div>

      {/* Histori Transaksi */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Histori Transaksi</h2>
        <div className="space-y-3">
          {expenses.map(e => (
            <div key={e.id} className={`p-4 rounded-xl shadow-md flex justify-between items-center ${e.type==="income"?"bg-green-900/40 border border-green-600/40":"bg-red-900/40 border border-red-600/40"}`}>
              <div>
                <p className="text-sm text-slate-400">{new Date(e.created_at).toLocaleString("id-ID")}</p>
                <p className="font-medium">{e.description}</p>
              </div>
              <div className="flex items-center gap-4">
                <p className={`text-lg font-bold ${e.type==="income"?"text-green-400":"text-red-400"}`}>
                  {e.type==="income"?"+":"-"} Rp{Number(e.amount).toLocaleString("id-ID")}
                </p>
                <button onClick={()=>deleteExpense(e.id)} className="px-2 py-1 text-xs rounded-md bg-red-600 hover:bg-red-700">Hapus</button>
              </div>
            </div>
          ))}
          {expenses.length===0 && <p className="text-slate-400 italic">Belum ada transaksi, ayo tambahin dulu 🚀</p>}
        </div>
      </div>

      {/* Chatbot */}
      <div className="mt-10 w-full max-w-md mx-auto bg-slate-800 rounded-xl shadow-lg p-4 flex flex-col h-[400px]">
        <h2 className="text-xl font-bold mb-4 text-white">🤖 Chatbot Dashboard</h2>
        <div className="flex-1 overflow-y-auto mb-4 space-y-3">
          {messages.map((m,i)=>(
            <div key={i} className={`p-2 rounded-lg max-w-[80%] ${m.sender==="user"?"bg-blue-600 text-white self-end":"bg-slate-600 text-white self-start"}`}>
              {m.text}
            </div>
          ))}
          {loading && <p className="text-sm text-gray-300">Typing...</p>}
          <div ref={chatEndRef}></div>
        </div>
        <div className="flex gap-2">
          <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} onKeyDown={handleKeyPress}
            className="flex-1 px-3 py-2 rounded-md bg-slate-700 text-white focus:outline-none" placeholder="Tulis pesanmu..." />
          <button onClick={sendMessage} className="px-4 py-2 rounded-md bg-blue-500 hover:bg-blue-600 text-white">Kirim</button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

import React, { useState } from "react";

const SplitExpenseApp = () => {
  const [members, setMembers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [payer, setPayer] = useState("");

  const addMember = () => {
    if (name && !members.includes(name)) {
      setMembers([...members, name]);
      setName("");
    }
  };

  const addExpense = () => {
    const amt = parseFloat(amount);
    if (!title || !amt || !payer || members.length < 2) return;

    const splitAmount = amt / members.length;

    const shares = members.map((member) => ({
      name: member,
      owes: member === payer ? 0 : splitAmount,
    }));

    setExpenses([...expenses, { title, amount: amt, payer, shares }]);

    setTitle("");
    setAmount("");
    setPayer("");
  };

  const getTotals = () => {
    const totals = {};
    members.forEach((m) => (totals[m] = 0));

    expenses.forEach((exp) => {
      exp.shares.forEach(({ name, owes }) => {
        totals[name] += owes;
      });
    });

    return totals;
  };

  const totals = getTotals();
  return (
    <>
      <div className="w-full max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Split & Track Expenses
        </h1>

        {/* Add Members */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Add Members</h2>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter name"
              className="border px-4 py-2 rounded-md w-full"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <button
              onClick={addMember}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              Add
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {members.map((m, i) => (
              <span
                key={i}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
              >
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* Add Expense */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Add Expense</h2>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
            <input
              type="text"
              placeholder="Expense title"
              className="border px-4 py-2 rounded-md"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="number"
              placeholder="Amount"
              className="border px-4 py-2 rounded-md"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <select
              className="border px-4 py-2 rounded-md"
              value={payer}
              onChange={(e) => setPayer(e.target.value)}
            >
              <option value="">Select payer</option>
              {members.map((m, i) => (
                <option key={i} value={m}>
                  {m}
                </option>
              ))}
            </select>
            <button
              onClick={addExpense}
              className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
            >
              Add Expense
            </button>
          </div>
        </div>

        {/* Expenses List */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-2">Expenses</h2>
          {expenses.length === 0 ? (
            <p className="text-gray-500">No expenses added yet.</p>
          ) : (
            <ul className="space-y-2">
              {expenses.map((exp, i) => (
                <li key={i} className="bg-gray-100 p-3 rounded-md shadow-sm">
                  <p className="font-semibold">{exp.title}</p>
                  <p className="text-sm text-gray-600">
                    ₹{exp.amount} paid by <strong>{exp.payer}</strong>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Totals */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Total Owed</h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {Object.entries(totals).map(([person, amt]) => (
              <li
                key={person}
                className="bg-blue-50 px-4 py-2 rounded-md text-blue-800 font-medium shadow-sm"
              >
                {person} owes ₹{amt.toFixed(2)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};

export default SplitExpenseApp;

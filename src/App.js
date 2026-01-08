import React, { useState } from "react";
import Expenses from "./components/Expense/Expenses";
import NewExpense from "./components/NewExpense/NewExpense";

const DUMMY_EXPENSES = [
  {
    id: "e1",
    title: "Mobile",
    amount: 32000,
    date: new Date(2026, 4, 25),
  },
  {
    id: "e2",
    title: "Laptop Table",
    amount: 800,
    date: new Date(2026, 3, 22),
  },
  {
    id: "e3",
    title: "Shoes",
    amount: 3200,
    date: new Date(2025, 1, 3),
  },
  {
    id: "e4",
    title: "Tv",
    amount: 45000,
    date: new Date(2025, 2, 3),
  },
];

const App = () => {
  const [expenses, setExpenses] = useState(DUMMY_EXPENSES);

  const addExpenseHandler = (expense) => {
    setExpenses((prevExpenses) => {
      return [expense, ...prevExpenses];
    });
  };

  return (
    <div className="app-container">
      <NewExpense onAddExpense={addExpenseHandler} />

      <Expenses items={expenses} />
    </div>
  );
};

export default App;

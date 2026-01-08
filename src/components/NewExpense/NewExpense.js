import React from "react";
import "./NewExpense.css";

import "./ExpenseForm";
import ExpenseForm from "./ExpenseForm";

const NewExpense = (props) => {
  const SaveExpenseDataHandle = (enteredExpenseData) => {
    const expenseData = {
      ...enteredExpenseData,
      id: Math.random().toString(),
    };
    props.onAddExpense(expenseData);
  };

  return (
    <div className="new-expense">
      <div>
        <ExpenseForm onSaveExpenseData={SaveExpenseDataHandle} />
      </div>
    </div>
  );
};

export default NewExpense;

import './App.css';
// import Expenses from './components/Expense.jsx';
import Expenses from './components/Expense.jsx';
import NewExpense from './components/NewExpense.jsx';
// import NavBar from './components/NavBar.jsx';
// import Home from './components/Home.jsx';
// import About from './components/About.jsx';
// import Contact from './components/Contact.jsx';
// import { useState } from 'react';

function App() {
  const expenses = [
    { date: new Date(2026, 2, 18), desc: 'House Expense', price: 25800 },
    { date: new Date(2026, 2, 19), desc: 'Travel Expense', price: 1800 },
    { date: new Date(2026, 2, 20), desc: 'School Expense', price: 5000 },
  ];

  return (
    <div className="app">
      <h3>Expense Chart</h3>
      <NewExpense />
      <Expenses items={expenses} />
    </div>
  );

  // const [page, setPage] = useState("home");
  // return (
  //   <div>
  //     <NavBar page={page} setPage={setPage} />
  //     {page === "home" && <Home />}
  //     {page === "about" && <About />}
  //     {page === "contact" && <Contact />}
  //   </div>
  // );
}

export default App;
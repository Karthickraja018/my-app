import Card from "./Card";
import ExpenseItem from "./ExpenseItem";

function Expenses(props) {
  return (
    <Card>
      {props.items.map((item, idx) => (
        <ExpenseItem
          key={idx}
          date={item.date}
          desc={item.desc}
          price={item.price}
        />
      ))}
    </Card>
  );
}

export default Expenses;
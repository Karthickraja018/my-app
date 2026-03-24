import React,{useState} from "react";
import './ExpenseItem.css'
import ExpenseDate from "./ExpenseDate";
import Card from "./Card";

function ExpenseItem(props){
    
    const [desc,setDesc]=useState(props.desc)
   
    const clickHandler=()=>{
        console.log("Clicked!")
        setDesc('Updated')
        console.log(desc)
    }
    return(
    <Card className="expense-item">
        <ExpenseDate date={props.date}/>
        <div className="expense-desc">{desc}</div>
        <div className="expense-price">{props.price}</div>
        <button onClick={clickHandler}>Click to change</button>
    </Card>
    );
}

export default ExpenseItem;
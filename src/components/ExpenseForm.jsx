import React,{useState} from 'react';


function ExpenseForm() {
    const [userInput,setUserInput]=useState({iDate:'',iDesc:'',iPrice:''})

    const descHandler=(event)=>{
        
        setUserInput({
            ...userInput,
            iDesc:event.target.value
        })
        console.log(userInput)
    }

    const dateHandler=(event)=>{
        
        setUserInput({
            ...userInput,
            iDate:event.target.value
        })
        console.log(userInput)
    }

    const priceHandler=(event)=>{
       
        setUserInput({
            ...userInput,
            iPrice:event.target.value
        })
        console.log(userInput)
    }
    return(
        <form>
            <div>
                <label>Date</label>
                <input type="date" min="2026-03-01" max="2026-03-31" onChange={dateHandler} />
            </div>
            <div>
                <label>Description</label>
                <input type="text" onChange={descHandler} />
            </div>
            <div>
                <label>Price</label>
                <input type="number" min="1" step="10000" onChange={priceHandler}/>
            </div>
             <div>
                <button type="submit">Add Expense</button>
            </div>
            <div>
                <button type="submit">Submit</button>

            </div>
        </form>
    );
}

export default ExpenseForm;
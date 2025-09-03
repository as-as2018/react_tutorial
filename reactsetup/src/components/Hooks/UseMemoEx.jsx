import React, { useCallback, useMemo, useState } from 'react'
import { Button } from '../Button';

function UseMemoEx() {
  const [items, setItems] = useState(0);

 
  const expensiveCalculation = (data) => {
    console.log("Calculating...");
    let total = 0;
    for (let i = 0; i < data; i++) {
      total = +data*i ;
    }
    console.log("Total:", total);
    return total;
  };

  const memoizedValue = useMemo(()=>{return expensiveCalculation(items)},[items]);

  const TestUseCallBack =useCallback((e)=>{
    console.log("Button Clicked",e);
  },[])

  return (
    <div>
      <h1>UseMemoEx</h1>    
      <input className='border-2 border-blue-500 p-2 rounded' type="number" value={items} onChange={(e) => setItems(Number(e.target.value))} />
      <h2>Memoized Value: {memoizedValue}</h2>
      <Button text="Add Item" click={TestUseCallBack} cssClass="bg-blue-500 text-white p-2 rounded cursor-pointer" />
    </div>
  )
}

export default UseMemoEx
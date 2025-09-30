import React from 'react'

const InputBox = (
    {
        label="--",
        amount,
        currencyOptions = [],
        slectedCurrency,
        amountDisabled = false,
        currencyDisabled = false,
        onAmountChange,
        onCurrencyChange

    }
) => {

  return (

    <>

    <div className='p-[15px] bg-amber-50 rounded-2xl shadow flex flex-row justify-between sm:gap-[15rem] gap-[5rem]'>

        <div >
            <p>{label}</p>
            <input
            className='w-[100px] p-0.5' 
            type="number" 
            value={amount}
            disabled={amountDisabled}
            onChange={(e)=> onAmountChange && onAmountChange(Number(e.target.value))}
            
            />
        </div>

        <div >
            <p>Currency</p>
            <select value={slectedCurrency}
            onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisabled}
            >

                {
                    currencyOptions.map((currency)=>(

                        <option key={currency} value={currency}>{currency}</option>

                    ))
                }

                
                
            </select>
            
        </div>
        
    </div>


    </>

  )
}

export default InputBox

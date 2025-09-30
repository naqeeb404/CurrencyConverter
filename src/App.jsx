import { useEffect, useState } from "react"
import Footer from "./components/Footer"
import Header from "./components/Header"
import InputBox from "./components/InputBox"
import useCurrencyConverter from "./hooks/useCurrencyConverter"

function App() {
  const [amount, setAmount] = useState(1) // default to 1
  const [convertedAmount, setConvertedAmount] = useState(0)
  const [to, setTo] = useState("PKR")
  const [from, setFrom] = useState("USD")

  // fetch exchange rates for "from"
  const data = useCurrencyConverter(from)

  const cOptions = Object.keys(data?.conversion_rates || {})

  // conversion logic
  useEffect(() => {
    if (!data || !data.conversion_rates) return

    const rate = data.conversion_rates[to]
    setConvertedAmount(amount * rate)
  }, [amount, to, from, data])

  // swap logic
  const handleSwap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount) // reset or recalc
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[url(./assets/imgs/bg-image-CC.jpg)] bg-bg-cover">
      <Header />

      <main className="flex flex-row justify-center">
        <div className="bg-[#ffffff56] rounded-2xl shadow p-[25px]">
          {/* From box */}
          <InputBox
            label="From"
            amount={amount}
            currencyOptions={cOptions}
            selectedCurrency={from}
            onCurrencyChange={(currency) => setFrom(currency)}
            onAmountChange={(val) => setAmount(val)}
          />

          {/* Swap */}
          <div className="text-center">
            <button
              className="bg-black text-amber-50 py-2 px-8 my-[-20px] rounded-[10px] cursor-pointer"
              onClick={handleSwap}
            >
              SWAP
            </button>
          </div>

          {/* To box */}
          <InputBox
            label="To"
            amount={convertedAmount}
            currencyOptions={cOptions}
            selectedCurrency={to}
            onCurrencyChange={(currency) => setTo(currency)}
            amountDisabled={true}
          />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App

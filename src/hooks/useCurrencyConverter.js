import { useState, useEffect } from "react";

const useCurrencyConverter = (currency) => {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://v6.exchangerate-api.com/v6/ed3572b4b7d372e4392453fe/latest/${currency}`)
      .then((response) => response.json())
      .then((json) => {
        console.log("Fetched data:", json);
        setData(json);
      })
      .catch((error) => {
        console.error("Error fetching exchange rates:", error);
      });
  }, [currency]); // ✅ refetch when "from" changes

  return data;
};

export default useCurrencyConverter;

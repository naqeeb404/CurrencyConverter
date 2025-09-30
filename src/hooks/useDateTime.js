import React, { useEffect, useState } from "react";

const useDateTime = () => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const setDateTime = () => {
    const now = new Date();
    setDate(now.toLocaleDateString());
    setTime(now.toLocaleTimeString());
  };


  useEffect(()=>{

    setDateTime();  // run immediately when mounted

    const timer = setInterval(setDateTime, 1000);

    // cleanup on unmount
    return ()=> clearInterval(timer);

  },[]);




  return {date, time};
};

export default useDateTime;

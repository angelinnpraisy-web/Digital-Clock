import { useState,useEffect } from 'react'

import './App.css'

function App() {
  const [time,setTime]=useState(new Date());
  useEffect(()=>{
    const timer = setInterval(()=>{
      setTime(new Date());
    },1000);
    return () => clearInterval(timer);
  
  },[])

  //for 00 format
  const formatTimeWithLeadingZero = (num) =>{
    return num<10 ? `0${num}`:num;
  };

  const formatHour = (hour) => {
    return hour===0? 12: hour >12 ? hour -12 :hour;
  };
  const formatDate = (date) =>{
    const options = {weekday:"long",year:"numeric",month:"long",
      day:"numeric"
    };
    return date.toLocaleDateString(undefined,options);
  }
  return (
    <>
    <div className='wholeContainer'>
      <div className='details'>
        <h1>Digital Clock</h1>
        <div className='time'>
          <h2>
            <span className="clockTime">
              {formatTimeWithLeadingZero(formatHour(time.getHours()))}:{formatTimeWithLeadingZero(time.getMinutes())}:{formatTimeWithLeadingZero(time.getSeconds())}
            </span>
            <span className="period">{time.getHours()>=12 ? "PM" : "AM"}</span>
          </h2>
        </div>
        <div className='date'>
          <h4>{formatDate(time)}</h4>
        </div>
      </div>
    </div>
    </>
  )
}

export default App

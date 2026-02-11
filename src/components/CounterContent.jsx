import React, { useState } from "react";

// import myphoto from "../assets/myphoto.JPG"

function CounterContent() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prev) => prev + 1)
  }

  console.log(count);
  return (
    <div
      style={{
        width: "100%",
        // height: "65px",
        display: "flex",
        // justifyContent: "center",
        alignItems: "center",


        marginTop: "36px",

        padding: "0 40px",
        flexDirection: "column",

        // border: "2px solid white",
      }}
    >
      {/* <img src = {myphoto} alt = "myphoto" style = {{width:"128px",height:"128px",borderRadius:"64px"}}/> */}
      <button
        style={{

          color: "green",
          border: "2px solid white",

        }}
        // onClick={() => increment()}
        onClick={increment}
      // onClick={increment()}
      >
        +
      </button>
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontWeight: "400", // Bold
          fontSize: "16px",
          lineHeight: "24px",
          letterSpacing: "0px",
          color: "#9EABBA",

        }}


      // onClick={() => console.log("Clicked")}
      >
        {count}
      </div>

    </div>
  );
}

export default CounterContent;
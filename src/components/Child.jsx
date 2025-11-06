
import React from "react";

function Child({ message, name, color }) {
  return (
    <div className={`rounded-xl p-4`}>
      <h2>message:{message}</h2>
      <p>name:{name}</p>
      <p>favoriteColor:{color}</p>
    </div>
  );
}

export default Child;

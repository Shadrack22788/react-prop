import React from "react";
import Child from "./Child";

function Parent() {

    
  const message = "How are you doing!";
  const name = "cedric";
  const favoriteColor = "Black";
  

  return (
    <div>
      <Child message={message} name={name} color={favoriteColor} />
    </div>
  );
}

export default Parent; 

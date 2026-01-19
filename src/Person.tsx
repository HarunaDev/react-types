import React, { useState } from "react";

interface Person {
  name: string;
  age: number;
  isMarried: boolean;
}

const Person = ({ name, age, isMarried }: Person) => {
  const [isInfo, setIsInfo] = useState<boolean>(true);

  const toogleInfo = () => {
    setIsInfo((prev) => !prev)
  } 
  return (
    <div>
      {isInfo && (
        <>
          <h3>{name}</h3>
          <h4>{age}</h4>
          <h5>{isMarried ? "married" : "single"}</h5>

          
        </>
      )}

<button onClick={toogleInfo}>Toggle info</button>
    </div>
  );
};

export default Person;

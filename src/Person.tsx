import React, { useState } from "react";

export interface Person {
  name: string;
  age: number;
  isMarried: boolean;
}

const Person = ({ name, age, isMarried }: Person) => {
  const [personalBio, setPersonalBio] = useState<string | null>(null)

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPersonalBio(event?.target.value)
  }

//   FOR FORM EVENTS BELOW 
//   const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {event.preventDefalt()}
  
  return (
    <div>
      
        <>
          <h3>{name}</h3>
          <h4>{age}</h4>
          <h5>{isMarried ? "married" : "single"}</h5>

          
        </>

        <p>{name} Bio: {!personalBio ? "No Bio Available" : personalBio}</p>
        <input onChange={handleChange} />
    </div>
  );
};

export default Person;

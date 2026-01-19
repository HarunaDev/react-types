import React from 'react'

interface Person {
    name: string;
    age: number;
    isMarried: boolean
}

const Person = ({name, age, isMarried}: Person) => {
  return (
    <div>
        <h3>{name}</h3>
        <h4>{age}</h4>
        <h5>{isMarried ? "married" : "single"}</h5>
    </div>
  )
}

export default Person
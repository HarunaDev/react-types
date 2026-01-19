import './App.css'
import Person from './Person';

const fetchUser = () => ({name: "Pedro", age: 43, isMarried: null})
// force programmer to write error boundry code which prevents bugs
const userFetched = fetchUser()

function App() { 
  return (
    <>
      <Person name={userFetched.name} age={userFetched.age} isMarried={userFetched.isMarried}/>
      <Person name={"water"} age={43} isMarried={false}/>
    </>
  )
}

export default App

import './App.css'
import User from './Person';
import { UserProvider } from './UserContextProvider';

function App() { 
  return (
    <UserProvider>
      <User name={"predro"} age={40} isMarried={true}/>
      <User name={"water"} age={43} isMarried={false}/>
    </UserProvider>
  )
}

export default App

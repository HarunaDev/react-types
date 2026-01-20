import './App.css'
import User, {Countries} from './Person';
import { UserProvider } from './UserContextProvider';

function App() { 
  return (
    <UserProvider>
      <User name={"predro"} age={40} isMarried={true} country={Countries.Brazil}/>
      <User name={"water"} age={43} isMarried={false} country={Countries.Nigeria}/>
    </UserProvider>
  )
}

export default App

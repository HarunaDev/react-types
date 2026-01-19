import { useContext } from "react";
import { UserContext } from "./UserContextProvider";
interface Props {
  name: string;
  age: number;
  isMarried: boolean;
}

const User = ({ name, age, isMarried }: Props) => {
  const {updateUser, users} = useContext(UserContext)
  return (
    <div>
      
        <>
          <h3>{name}</h3>
          <h4>{age}</h4>
          <h5>{isMarried ? "married" : "single"}</h5>

          
        </>
    </div>
  );
};

export default User;

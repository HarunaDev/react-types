import { useContext } from "react";
import { UserContext } from "./UserContextProvider";
interface Props {
  name: string;
  age: number;
  isMarried: boolean;
  country: Countries;
}

export enum Countries {
    Brazil = "Brazil",
    Germany = "Germany",
    Nigeria = "Nigeria",
}

const User = ({ name, age, isMarried, country }: Props) => {
  const {updateUser, users} = useContext(UserContext)
  return (
    <div>
      
        <>
          <h3>{name}</h3>
          <h4>{age}</h4>
          <h5>{isMarried ? "married" : "single"}</h5>

          <p>Country of Origin: {country}</p>
        </>
    </div>
  );
};

export default User;

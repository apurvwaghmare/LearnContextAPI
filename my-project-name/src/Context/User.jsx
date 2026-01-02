import { createContext, useState } from "react";

const UserName = createContext();
const FruitName = createContext();

const Provider = ({ children }) => {
  const firstName = "asmita";
  const lastName = "waghmare";

  const [fruit, setFruit] = useState("apple");

  return (
    <UserName.Provider value={{ firstName, lastName}}>
        <FruitName.Provider value={{fruit, setFruit}}>
            {children}
        </FruitName.Provider>
    </UserName.Provider>
  );
};

export default Provider;
export {UserName, FruitName};
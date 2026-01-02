import React, { useContext } from "react";
import { UserName, FruitName } from "../Context/User";

const Child = () => {
  const { firstName, lastName} = useContext(UserName);
  const {fruit, setFruit} = useContext(FruitName);

  return (
    <div className="child">
      <h1>Hey i am Child</h1>
      <p>my name is {firstName}</p>
      <p>my surName is {lastName}</p>
      <p>{fruit}</p>
      <button onClick={() => setFruit("mango")}>Change</button>
    </div>
  );
};

export default Child;

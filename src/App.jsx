import { useState } from "react";
import Data from "./Component/Data";
import List from "./Component/List";

const App = () => {
  const [Students, setStudents] = useState(Data);

  return (
    <>
      <div className="container">
        <h2> {Students.length} Students</h2>
        <List Students={Students} />
        <button onClick={() => setStudents([])}>Clear All</button>
      </div>
    </>
  );
};

export default App;

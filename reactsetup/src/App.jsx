import { useState } from "react";
import { Button } from "./components/Button";
import { ButtonStateFull } from "./components/ButtonStateFull";
import { ControlledComp } from "./components/ControlledComp";
import { UnControlled } from "./components/UnControlled";
import { ClassBasedComponent } from "./components/classBasedComponent";
import UseEffectEx from "./components/Hooks/UseEffectEx";
import UseMemoEx from "./components/Hooks/UseMemoEx";

function App() {
  const [count, setCount] = useState(0);

  const [username, setUsername] = useState("");

  console.log(username);

  const [formValue, setFormValue] = useState({
    email: "aman@gmail.com",
    password: "12356",
  });

  return (
    <>
      <div className="p-6 m-auto">
        {/* <h1>Stateless</h1>
        <Button
          text="Click Me"
          click={() => setCount(count + 1)}
          cssClass="bg-blue-500 text-white p-2 rounded cursor-pointer"
        />
        {count}
        <br />
        <br />
        <h1>Statefull</h1>
        <ButtonStateFull />
        <br />
        <br />
        <h1>Controlled Component</h1>
        {Object.keys(formValue).map((key) => (
          <ControlledComp
            key={key}
            value={formValue[key]}
            onChange={(e) =>
              setFormValue({ ...formValue, [key]: e.target.value })
            }
          />
        ))}
        <h1>Uncontrolled Component</h1>
        <UnControlled />
        <h1>Class Component</h1>
        <ClassBasedComponent /> */}

        <UseEffectEx />
        <h1>UseMemo</h1>
        <UseMemoEx />
      </div>
    </>
  );
}

export default App;

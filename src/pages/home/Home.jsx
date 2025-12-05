// import { useEffect, useMemo, useState } from "react";
// import { Input } from "../../components/ui/input";
// import { Button } from "../../components/ui/button";

// export default function Home() {
//   const [count, setCount] = useState(1);

//   const [a, setA] = useState(1);

//   const [m, setM] = useState(1);

//   const func = () => {
//     for (let i = 0; i < 1000000000; i++) {}
//     return a * 2;
//   };

//   // const m = useMemo(() => {
//   //   console.log('hello');
//   //   return func()
//   // }, [a]);

//   useEffect(() => {
//     setM(func());
//   }, [a]);

//   return (
//     <div className="max-w-sm">
//       <h1>{m}</h1>
//       <Button onClick={() => setA(a + 1)}>A Value Change</Button>

//       <Input placeholder="Search" />

//       <h1>{count}</h1>
//       <Button onClick={() => setCount(count + 1)}>Increment</Button>
//     </div>
//   );
// }

// import { useMemo, useState } from "react";
// import { Input } from "../../components/ui/input";
// import { Button } from "../../components/ui/button";

// export default function Home() {
//   const [count, setCount] = useState(1);

//   const [a, setA] = useState(1);

//   const func = () => {
//     for (let i = 0; i < 1000000000; i++) {}
//     return a * 2;
//   };

//   const m = useMemo(() => {
//     console.log("hello");
//     return func();
//   }, [a]);

//   return (
//     <div className="max-w-sm">
//       <h1>{m}</h1>
//       <Button onClick={() => setA(a + 1)}>A Value Change</Button>

//       <Input placeholder="Search" />

//       <h1>{count}</h1>
//       <Button onClick={() => setCount(count + 1)}>Increment</Button>
//     </div>
//   );
// }


import { memo, useMemo, useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import ChildComponent from "./ChildComponent";

export default function Home() {
  const [count, setCount] = useState(1);

  return (
    <div className="max-w-sm">
      {/* 
      <Input placeholder="Search" /> */}

      <h1>{count}</h1>
      <Button onClick={() => setCount(count + 1)}>Increment</Button>
      <ChildComponent />
    </div>
  );
}
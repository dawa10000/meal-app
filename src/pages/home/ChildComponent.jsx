import { memo } from "react";

function ChildComponent() {
  console.log("child render");
  return (
    <div>
      <h1>Hello Im child</h1>
    </div>
  );
}

export default memo(ChildComponent);

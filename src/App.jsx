import { useState } from "react";
import qrcode from "./assets/image.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <main>
        <img src={qrcode} alt="QRCode to access frontendmentor.io"></img>
        <div>
          <p className="header">
            Improve your front-end skills by building projects.
          </p>
          <p className="description">
            Scan the QR code to visit Frontend Mentor and take your coding
            skills to the next level
          </p>
        </div>
      </main>
    </>
  );
}

export default App;

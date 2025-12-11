import { useState } from "react";
import Contact from "./controller/Contact.jsx";
import Hero from "./controller/Hero.jsx";

function App() {
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <Hero setShowContact={setShowContact} />
      {showContact && <Contact />}
    </>
  );
}

export default App;

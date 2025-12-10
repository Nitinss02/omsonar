import { useState } from "react";
import Hero from "./controller/hero";
import Contact from "./controller/Contact.jsx";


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

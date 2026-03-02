import { useContext } from "react";
import { AppContext } from "../context/AppContext";
 
 function About() {
  const { username, setUsername } = useContext(AppContext);

  setTimeout(() => {
    setUsername("David Houde");
  }, 3000);

  return (
    <div>
      <h1>About</h1>
      <p>This is a simple SPA built with React.</p>
      <p>Current username: {username}</p>
    </div>
  );
}

export default About;

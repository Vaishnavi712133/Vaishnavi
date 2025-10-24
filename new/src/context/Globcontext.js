import { createContext } from "react"; 

export const Globcontext = createContext();

function GlobProvider({ children }) {
  let values = {
    name: "Vaishnavi"
  };

  return (
    <Globcontext.Provider value={values}>
      {children}
    </Globcontext.Provider>
  );
}

export default GlobProvider;
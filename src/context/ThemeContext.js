import { createContext } from "react";

// createContext() - set up context with a default variable
// needs to be created in order to utilize and provide context
//const ThemeContext = createContext("light")
const ThemeContext = createContext({ theme: "light", toggleTheme: () => {} });
export default ThemeContext;

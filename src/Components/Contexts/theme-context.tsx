//@ts-nocheck
'use client'
import { Theme } from "@radix-ui/themes";
import React, { useContext, useState } from "react";
import { createContext } from "react";

export const themeContext = createContext();

export default function ThemeContextProvider({ children }) {
    const [isDark, setIsDark] = useState(false);
    
  return (
    <themeContext.Provider value={{isDark, setIsDark}}>
      <Theme appearance={isDark ? "dark" : "light" }>
        {children}
        </Theme>
    </themeContext.Provider>
  );
}

export function useThemeContext(){
    return useContext(themeContext)
}

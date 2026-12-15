import { createContext, useContext, useEffect, useState } from "react";
import supabase from "../supabase-client";

const Context = createContext();

// make and export component for Auth
export default function AuthContextProvider({ children }) {
  // create session
  const [session, setSession] = useState("Soyeb Ahmed");

  // bind with supabase auth state change

  useEffect(() => {
    async function getInitialSession() {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          throw error;
        }
        console.log(data.session);
        setSession(data.session);
      } catch (error) {
        console.log(error);
      }
    }
    getInitialSession();

    supabase.auth.onAuthStateChange((event, session) => {
      console.log("supabase.auth.onAuthStateChange: ", event, session);
      console.log("session changed ", session);
      setSession(session);
    });
  }, []);

  const signInUser = async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.toLowerCase(),
        password,
      });
      if (error) {
        throw Error(error.message);
        return { success: false, error: error.message };
      }

      console.log(data);

      return { success: true, data };
    } catch (error) {
      console.log(error?.message);
      return { success: false, error: error?.message };
    }
  };

  const singOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw Error(error.message);
        return { success: false, error: error.message };
      }

      return { success: true };
    } catch (error) {
      console.log(error.message);
      return { success: false, error: error.message };
    }
  };

  return (
    <Context.Provider value={{ session, signInUser, singOut }}>
      {children}
    </Context.Provider>
  );
}

// export createContest()

export const useAuth = () => useContext(Context);

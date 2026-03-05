import { createContext, useMemo } from "react";
import { useState, useEffect } from "react";
import {locationlist, subjectslist, teachersData} from "../assets/data.js"
import { tr } from "framer-motion/client";
import axios from "axios";

export const AppContext=createContext();

const AppContextProvider=({children})=>{

     const [user, setUser] = useState(null)
     const [isLoading, setIsLoading] = useState(true)
    //  const [teachers,setTeachers]=useState([])
     const [subjects, setSubjects] = useState([])
     const [locations, setLocations] = useState([])
   
    
  //  const fetchTeachers=()=>{
  //   setTeachers(teachersData)//fetch teachers from backend and setTeachers
  //  };
   const fetchSubjects=()=>{
     setSubjects(subjectslist)
   }
   const fetchLocations=()=>{
    setLocations(locationlist)
   }
   useEffect(()=>{
    // fetchTeachers(teachersData)
    fetchSubjects()
    fetchLocations()
   },[])


  useEffect(() => {
  const storedUser = localStorage.getItem("user");

  if (storedUser && storedUser !== "undefined") {
    try {
      setUser(JSON.parse(storedUser));
    } catch (error) {
      console.error("Invalid user in localStorage");
      localStorage.removeItem("user");
    }
  }

  setIsLoading(false);
}, []);

   const register = async (name, email, password, role) => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/register",
      { name, email, password, role }
    );

    // Save token
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data));

    setUser(res.data);

    return res.data;

  } catch (error) {
    console.error(error.response?.data?.message);
    return null;
  }
};

   const login = async (email, password) => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      { email, password }
    );

    // Save full response (not res.data.user)
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data));

    setUser(res.data);

    return res.data;

  } catch (error) {
    console.error(error.response?.data?.message);
    return null;
  }
};

  const logout = () => {
  setUser(null);
  localStorage.removeItem("user");
  localStorage.removeItem("token");
};
  const value = useMemo(() => ({
      user,
      isLoading,
      register,
      login,
      logout,
      subjects,
      locations,
    }), [ user, subjects, locations])

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
export default AppContextProvider
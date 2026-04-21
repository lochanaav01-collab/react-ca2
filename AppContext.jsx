
import { createContext, useReducer, useEffect } from "react";
import AppReducer from "../reducers/AppReducer";
import { fetchActivities } from "../services/api";


export const AppContext = createContext();


const initialState = {
  activities: [],
  loading: true,
  error: null
};


export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchActivities();

        dispatch({
          type: "SET_DATA",
          payload: data
        });
      } catch (error) {
        dispatch({
          type: "ERROR",
          payload: error.message
        });
      }
    };

    loadData();
  }, []);

  return (
    <AppContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};
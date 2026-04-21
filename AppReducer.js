const AppReducer = (state, action) => {
    switch (action.type) {
      
      case "SET_DATA":
        return {
          ...state,
          activities: action.payload,
          loading: false
        };
  
      case "ERROR":
        return {
          ...state,
          error: action.payload,
          loading: false
        };
  
      default:
        return state;
    }
  };
  
  export default AppReducer;
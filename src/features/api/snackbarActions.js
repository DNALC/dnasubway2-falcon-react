export const showSnackbar = (message, severity) => {
    return dispatch => {
      dispatch({ type: "SNACKBAR_APPEAR", message, severity });
    };
  };
  
  export const clearSnackbar = () => {
    return dispatch => {
      dispatch({ type: "SNACKBAR_CLEAR" });
    };
  };

const snackbarReducer=(state={}, action)=>{
    switch (action.type) {
        case "SNACKBAR_APPEAR":
          return {
            ...state,
            snackbarOpen: true,
            snackbarMessage: action.message,
            snackbarSeverity: action.severity
            
          };
        case "SNACKBAR_CLEAR":
          return {
            ...state,
            snackbarOpen: false,
            errorSnackbarOpen: false,
            infoSnackbarOpen: false
          };
        default:
          return state;
      }
    };
    
    export default snackbarReducer;

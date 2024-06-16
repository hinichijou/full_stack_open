import { createContext, useState } from "react";

interface NotificationState {
  message: string;
  msgTimeoutId: number | null;
}

interface NotificationMessageContextType {
  successMessage: string;
  errorMessage: string;
}

interface NotificationDispatchContextType {
  showSuccessMessage: (message: string) => void;
  showErrorMessage: (message: string) => void;
}

export const NotificationMessageContext =
  createContext<NotificationMessageContextType>(
    {} as NotificationMessageContextType
  );
export const NotificationDispatchContext =
  createContext<NotificationDispatchContextType>(
    {} as NotificationDispatchContextType
  );

function NotificationProvider({ children }: React.PropsWithChildren) {
  const [errorState, setErrorMessage] = useState<NotificationState>({
    message: "",
    msgTimeoutId: null,
  });

  const [successState, setSuccessMessage] = useState<NotificationState>({
    message: "",
    msgTimeoutId: null,
  });

  const showSuccessMessage = (message: string) => {
    showMessage(setSuccessMessage, message, successState.msgTimeoutId);
  };

  const showErrorMessage = (message: string) => {
    showMessage(setErrorMessage, message, errorState.msgTimeoutId);
  };

  const showMessage = (
    setState: React.Dispatch<React.SetStateAction<NotificationState>>,
    message: string,
    timeoutId: number | null
  ) => {
    //console.log(timeoutId)
    if (timeoutId) clearTimeout(timeoutId);

    const newTimeoutId = setTimeout(() => {
      setState({ message: "", msgTimeoutId: null });
    }, 5000);

    setState({
      message: message,
      msgTimeoutId: newTimeoutId,
    });
  };

  return (
    <NotificationMessageContext.Provider
      value={{
        successMessage: successState.message,
        errorMessage: errorState.message,
      }}
    >
      <NotificationDispatchContext.Provider
        value={{
          showSuccessMessage: showSuccessMessage,
          showErrorMessage: showErrorMessage,
        }}
      >
        {children}
      </NotificationDispatchContext.Provider>
    </NotificationMessageContext.Provider>
  );
}

export default NotificationProvider;

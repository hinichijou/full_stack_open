import { useContext } from "react";
import { checkIfStringEmpty } from "../utils/functions";
import { NotificationMessageContext } from "./NotificationProvider";
import { NotificationType } from "../types";

interface NotificationProps {
  classname: NotificationType;
}

const Notification = ({ classname }: NotificationProps) => {
  const { successMessage, errorMessage } = useContext(
    NotificationMessageContext
  );

  const message =
    classname === NotificationType.Error ? errorMessage : successMessage;

  if (checkIfStringEmpty(message)) return null;

  return <div className={classname}>{message}</div>;
};

export default Notification;

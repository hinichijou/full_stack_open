import { useContext, useState } from "react";

import { NewDiary } from "../types";
import { checkIfStringEmpty } from "../utils/functions";
import Input from "./Input";
import { NotificationDispatchContext } from "./NotificationProvider";

const AddNewSection = ({
  createDiary,
}: {
  createDiary: (diary: NewDiary) => void;
}) => {
  const [newDate, setNewDate] = useState("");
  const [newVisibility, setNewVisibility] = useState("");
  const [newWeather, setNewWeather] = useState("");
  const [newComment, setNewComment] = useState("");
  const { showErrorMessage: showErrorMessage } = useContext(
    NotificationDispatchContext
  );

  const createNewDiary = (event: React.SyntheticEvent) => {
    event.preventDefault();

    if (
      checkIfStringEmpty(newDate) ||
      checkIfStringEmpty(newVisibility) ||
      checkIfStringEmpty(newWeather) ||
      checkIfStringEmpty(newComment)
    ) {
      showErrorMessage(
        "Please add a date, time, weather and comment for the entry"
      );
      return;
    }

    createDiary({
      date: newDate,
      visibility: newVisibility,
      weather: newWeather,
      comment: newComment,
    });

    setNewDate("");
    setNewVisibility("");
    setNewWeather("");
    setNewComment("");
  };

  return (
    <div>
      <form onSubmit={createNewDiary}>
        <Input
          header={"date"}
          type={"text"}
          value={newDate}
          name={"date"}
          handleChange={(event) => setNewDate(event.target.value)}
        />
        <Input
          header={"visibility"}
          type={"text"}
          value={newVisibility}
          name={"visibility"}
          handleChange={(event) => setNewVisibility(event.target.value)}
        />
        <Input
          header={"weather"}
          type={"text"}
          value={newWeather}
          name={"weather"}
          handleChange={(event) => setNewWeather(event.target.value)}
        />
        <Input
          header={"comment"}
          type={"text"}
          value={newComment}
          name={"comment"}
          handleChange={(event) => setNewComment(event.target.value)}
        />
        <button type="submit">add</button>
      </form>
    </div>
  );
};

export default AddNewSection;

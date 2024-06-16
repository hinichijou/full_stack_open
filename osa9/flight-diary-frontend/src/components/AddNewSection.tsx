import { useContext, useState } from "react";

import { NewDiary, Visibility, Weather } from "../types";
import { checkIfStringEmpty } from "../utils/functions";
import Input from "./Input";
import RadioInputGroup from "./RadioInputGroup";
import { NotificationDispatchContext } from "./NotificationProvider";

const AddNewSection = ({
  createDiary,
}: {
  createDiary: (diary: NewDiary) => void;
}) => {
  const [newDate, setNewDate] = useState("");
  const [newVisibility, setNewVisibility] = useState<Visibility | undefined>();
  const [newWeather, setNewWeather] = useState<Weather | undefined>();
  const [newComment, setNewComment] = useState("");
  const { showErrorMessage: showErrorMessage } = useContext(
    NotificationDispatchContext
  );

  const createNewDiary = (event: React.SyntheticEvent) => {
    event.preventDefault();

    if (
      checkIfStringEmpty(newDate) ||
      !newVisibility ||
      !newWeather ||
      checkIfStringEmpty(newComment)
    ) {
      showErrorMessage(
        "Please add a date, visibility, weather and comment for the entry"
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
    setNewVisibility(undefined);
    setNewWeather(undefined);
    setNewComment("");
  };

  return (
    <div>
      <form onSubmit={createNewDiary}>
        <Input
          header={"date"}
          type={"date"}
          value={newDate}
          name={"date"}
          handleChange={(event) => setNewDate(event.target.value)}
        />
        <RadioInputGroup
          e={Object.values(Visibility)}
          name={"visibility"}
          currentValue={newVisibility?.toString()}
          setValue={(value) => setNewVisibility(value as Visibility)}
        />
        <RadioInputGroup
          e={Object.values(Weather)}
          name={"weather"}
          currentValue={newWeather?.toString()}
          setValue={(value) => setNewWeather(value as Weather)}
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

import { useContext, useEffect, useState } from "react";
import axios from "axios";

import { Diary, NewDiary, NotificationType } from "./types";
import { getAllDiaries, createDiary } from "./services/diaryService";
import Content from "./components/Content";
import Header from "./components/Header";
import Notification from "./components/Notification";
import AddNewSection from "./components/AddNewSection";
import { NotificationDispatchContext } from "./components/NotificationProvider";

function App() {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const { showSuccessMessage, showErrorMessage } = useContext(
    NotificationDispatchContext
  );

  useEffect(() => {
    getAllDiaries().then((data) => {
      setDiaries(data);
    });
  }, []);

  const diaryCreation = (newDiary: NewDiary) => {
    createDiary(newDiary)
      .then((data) => {
        setDiaries(diaries.concat(data));
        showSuccessMessage("Successfully added diary for date: " + data.date);
      })
      .catch((error) => {
        let errorMessage = "Something went wrong";

        if (axios.isAxiosError(error)) {
          if (error.response && error.response.data)
            errorMessage = error.response.data;
          else errorMessage = `${error.message}`;
        } else errorMessage = `${error}`;

        showErrorMessage(errorMessage);
        console.error(errorMessage);
      });
  };

  return (
    <div>
      <Header text={"Add new entry"} level={"h2"} />
      <Notification classname={NotificationType.Success} />
      <Notification classname={NotificationType.Error} />
      <AddNewSection createDiary={diaryCreation} />
      <Header text={"Diary entries"} level={"h2"} />
      <Content diaries={diaries} />
    </div>
  );
}

export default App;

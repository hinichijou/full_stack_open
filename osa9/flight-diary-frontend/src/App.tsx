import { useEffect, useState } from "react";

import { Diary, NewDiary } from "./types";
import { getAllDiaries, createDiary } from "./services/diaryService";
import Content from "./components/Content";
import Header from "./components/Header";

function App() {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [newDiary, setNewDiary] = useState<NewDiary>();

  useEffect(() => {
    getAllDiaries().then((data) => {
      setDiaries(data);
    });
  }, []);

  const diaryCreation = (event: React.SyntheticEvent) => {
    event.preventDefault();

    if (!newDiary) return;

    createDiary(newDiary).then((data) => {
      setDiaries(diaries.concat(data));
    });
    setNewDiary(undefined);
  };

  return (
    <div>
      <Header text={"Diary entries"} level={"h2"} />
      <Content diaries={diaries} />
    </div>
  );
}

export default App;

import { Diary } from "../types";

const DiaryContent = ({ diary }: { diary: Diary }) => {
  //div cannot appear as child of p but span can. Something about HTML semantics
  const diarySpanStyle = { display: "block" };

  return (
    <p>
      <span style={diarySpanStyle}>
        <b>{diary.date}</b>
      </span>
      <span style={diarySpanStyle}>Visibility: {diary.visibility}</span>
      <span style={diarySpanStyle}>Weather: {diary.weather}</span>
    </p>
  );
};

export default DiaryContent;

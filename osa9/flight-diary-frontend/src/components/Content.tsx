import { Diary } from "../types";
import DiaryContent from "./DiaryContent";

const Content = ({ diaries }: { diaries: Diary[] }) => {
  return (
    <div>
      {diaries.map((diary) => (
        <DiaryContent key={diary.id} diary={diary} />
      ))}
    </div>
  );
};

export default Content;

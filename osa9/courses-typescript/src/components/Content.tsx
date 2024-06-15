import { CoursePart } from "../types";

const Content = ({ parts }: { parts: CoursePart[] }) => {
  return (
    <div>
      {parts.map((part) => (
        <Part key={part.name} part={part} />
      ))}
    </div>
  );
};

const Part = ({ part }: {part: CoursePart}) => {
  return (
    <p>
      {part.name} {part.exerciseCount}
    </p>
  );
};

export default Content
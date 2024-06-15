import Total from "./components/Total";
import Content from "./components/Content";
import Header from "./components/Header";
import courseParts from "../data/courseparts";

const App = () => {
  const courseName = "Half Stack application development";

  const totalExercises = courseParts.reduce(
    (sum, part) => sum + part.exerciseCount,
    0
  );

  return (
    <div>
      <Header text={courseName} level={"h2"} />
      <Content parts={courseParts} />
      <Total total={totalExercises} />
    </div>
  );
};

export default App;

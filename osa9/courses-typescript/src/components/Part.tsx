import { CoursePart, CoursePartDescription } from "../types";
import { assertNever } from "../utils";

const Part = ({ part }: { part: CoursePart }) => {
  //div cannot appear as child of p but span can. Something about HTML semantics
  const diarySpanStyle = { display: "block" };

  const getHeaderElement = (part: CoursePart): JSX.Element => (
    <span style={diarySpanStyle}>
      <b>
        {part.name} {part.exerciseCount}
      </b>
    </span>
  );

  // const getElementWithTags = (
  //   content: string,
  //   tag: keyof HTMLElementTagNameMap
  // ): JSX.Element => {
  //   const Tag = tag;
  //   return <Tag>{content}</Tag>;
  // };

  const getDescriptionElement = (part: CoursePartDescription): JSX.Element => (
    <span style={diarySpanStyle}>
      <i>{part.description}</i>
    </span>
  );

  const getContent = (part: CoursePart): JSX.Element => {
    switch (part.kind) {
      case "basic":
        return <>{getDescriptionElement(part)}</>;
      case "group":
        return <>Project exercises: {part.groupProjectCount}</>;
      case "background":
        return (
          <>
            {getDescriptionElement(part)}
            Submit to:{part.backgroundMaterial}
          </>
        );
      case "special":
        return (
          <>
            {getDescriptionElement(part)}
            Required skills: {part.requirements.join(", ")}
          </>
        );
      default:
        return assertNever(part);
    }
  };

  return (
    <p>
      {getHeaderElement(part)}
      {getContent(part)}
    </p>
  );
};

export default Part;

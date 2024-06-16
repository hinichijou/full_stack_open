interface SpanProps {
  text: string;
  minWidth: number;
}

const Span = ({ text, minWidth }: SpanProps) => (
  <span style={{ display: "inline-block", minWidth: minWidth }}>{text}</span>
);

export default Span;

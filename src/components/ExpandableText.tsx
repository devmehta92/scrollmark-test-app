import { type CSSProperties, useState } from 'react';

type ExpandableTextProps = {
  text: string;
  clampLines?: number;
};

const ExpandableText = ({ text, clampLines = 2 }: ExpandableTextProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="expandable-text" data-expanded={expanded}>
      <p
        className="expandable-text__content"
        style={
          {
            ['--line-clamp' as string]: clampLines
          } as CSSProperties
        }
      >
        {text}
      </p>
      <button
        className="expandable-text__button"
        onClick={() => setExpanded((prev) => !prev)}
        type="button"
      >
        {expanded ? 'Show less' : 'Read more'}
      </button>
    </div>
  );
};

export default ExpandableText;

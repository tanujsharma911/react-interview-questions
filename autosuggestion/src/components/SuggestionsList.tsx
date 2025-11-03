import React from "react";

type SuggestionItem = string | Record<string, string | number | string[]>;

interface SuggestionsListProps {
  suggestions?: SuggestionItem[];
  highlight: string;
  dataKey?: string;
  onSuggestionClick: (item: SuggestionItem) => void;
}

const SuggestionsList = ({
  suggestions = [],
  highlight,
  dataKey,
  onSuggestionClick,
}: SuggestionsListProps) => {
  const getHighlightedText = (text: string, highlight: string) => {
    const parts = text.split(new RegExp(`(${highlight})`, "gi"));

    return (
      <p>
        {parts.map((item, i) => {
          if (item.toLowerCase() === highlight.toLowerCase())
            return <strong key={i}>{item}</strong>;
          else return item;
        })}
      </p>
    );
  };
  return (
    <React.Fragment>
      {suggestions.map((item: SuggestionItem, i: number) => {
        const currSuggestion =
          dataKey && typeof item === "object" ? item[dataKey] : item;

        return (
          <li key={i} onClick={() => onSuggestionClick(item)}>
            {getHighlightedText(String(currSuggestion), highlight)}
          </li>
        );
      })}

      {!suggestions.length && <p>No Results</p>}
    </React.Fragment>
  );
};

export default SuggestionsList;

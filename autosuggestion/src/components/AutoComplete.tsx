import { useCallback, useEffect, useState, type ReactNode } from "react";
import SuggestionsList from "./SuggestionsList";
import debounce from "lodash.debounce";

type SuggestionItem = string | Record<string, string | number | string[]>;

interface AutoCompleteProps {
  placeholder: string;
  staticData?: string[];
  fetchSuggestions: (query: string | number) => Promise<SuggestionItem[]>;
  dataKey: string;
  customLoading: ReactNode;
  onBlur: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus: (e: React.FocusEvent<HTMLInputElement>) => void;
  customStyles: Record<string, string>;
}

const AutoComplete = ({
  placeholder,
  staticData,
  fetchSuggestions,
  dataKey,
  customLoading,
  onBlur = () => {},
  onFocus = () => {},
  customStyles,
}: AutoCompleteProps) => {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggustions] = useState<[] | SuggestionItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const getSuggestions = async (query: string) => {
    setError(null);
    setLoading(true);

    try {
      let result;
      if (staticData) {
        result = staticData.filter((item: string) => {
          return item.toLowerCase().includes(query.toLowerCase());
        });
      } else {
        result = await fetchSuggestions(query);

        console.log(result);
      }

      setSuggustions(result);
    } catch (err) {
      setError("Failed to fetch");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const getSuggestionDebounce = useCallback(debounce(getSuggestions, 400), []);

  useEffect(() => {
    if (inputValue.length > 1) {
      getSuggestionDebounce(inputValue);
    } else {
      setSuggustions([]);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputValue]);

  return (
    <div>
      <input
        type="text"
        value={inputValue}
        placeholder={placeholder}
        style={customStyles}
        onBlur={onBlur}
        onFocus={onFocus}
        onChange={handleOnChange}
      />
      {error && <div>{error}</div>}
      {loading && <div>{customLoading}</div>}

      <ul>
        <SuggestionsList
          suggestions={suggestions}
          dataKey={dataKey}
          onSuggestionClick={() => {}}
          highlight={inputValue}
        />
      </ul>
    </div>
  );
};

export default AutoComplete;

import AutoComplete from "./components/AutoComplete";
import axios from "axios";

function App() {
  const fetchSuggestions = async (query: string | number) => {
    const res = await axios.get(
      `https://dummyjson.com/recipes/search?q=${query}`
    );

    if (!res) {
      throw new Error("Network response was not OK");
    }

    return res.data.recipes;
  };
  // const sampleData = [
  //   "apple",
  //   "banana",
  //   "carrot",
  //   "orange",
  //   "pineapple",
  //   "blackberry",
  // ];

  return (
    <>
      <AutoComplete
        // staticData={sampleData}
        placeholder={"Enter recipe"}
        fetchSuggestions={fetchSuggestions}
        dataKey={"name"}
        customLoading={<>Loading...</>}
        onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
          console.log(e);
        }}
        onFocus={(e: React.FocusEvent<HTMLInputElement>) => {
          console.log(e);
        }}
        customStyles={{}}
      />
    </>
  );
}

export default App;

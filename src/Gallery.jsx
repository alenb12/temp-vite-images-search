import { useGlobalContext } from "./context";
import { useFetchTasks } from "./reactQueryCustomHooks";

const Gallery = () => {
  const { searchText } = useGlobalContext();

  const result = useFetchTasks(searchText);

  if (result.isLoading) {
    return <p style={{ marginTop: "1rem" }}>Loading...</p>;
  }

  if (result.isError) {
    return <p style={{ marginTop: "1rem" }}>Error. Try again!</p>;
  }

  const results = result.data.data.results;

  if (results < 1) {
    return <p style={{ marginTop: "1rem" }}>No results...</p>;
  }
  return (
    <section className="image-container">
      {result.data.data.results.map((item) => {
        return (
          <img
            key={item.id}
            src={item.urls.regular}
            alt={item.alt_description}
            className="img"
          />
        );
      })}
    </section>
  );
};
export default Gallery;

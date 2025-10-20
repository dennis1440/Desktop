import { useSelector } from "react-redux";
import { Select } from "antd";
import { useState } from "react";

function DisplayMovies() {
  // using useSelector to access the movies stored in the redux store
  const { movies } = useSelector((state) => state.movies);
  const [filteredMovies, setFilteredMovies] = useState(null);

  const onChange = (value) => {
    if (value === "all") {
      return setFilteredMovies(movies);
    }
    const filterResult = movies.filter(
      (item) => item.movie_rating === Number(value)
    );
    setFilteredMovies(filterResult);
  };

  return (
    <section className="mt-6">
      <Select
        showSearch
        placeholder="Filter by rating"
        optionFilterProp="label"
        onChange={onChange}
        options={[
          {
            value: "all",
            label: "All",
          },
          {
            value: "1",
            label: "1 ⭐️",
          },
          {
            value: "2",
            label: "2 ⭐️ ⭐️",
          },

          {
            value: "3",
            label: "3 ⭐️ ⭐️ ⭐️ ",
          },
          {
            value: "4",
            label: "4 ⭐️ ⭐️ ⭐️ ⭐️ ",
          },
          {
            value: "5",
            label: "5 ⭐️ ⭐️ ⭐️ ⭐️ ⭐️ ",
          },
        ]}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-10">
        {(filteredMovies ?? movies).map((item) => {
          return (
            <div
              key={item.movie_id}
              className="border border-gray-300 shadow rounded-xl p-4"
            >
              <img src={item.movie_poster} alt="" className="w-[500px]" />
              <h3 className="font-mono text-lg font-semibold my-2">
                {item.movie_title}
              </h3>
              <p className="animate-pulse text-amber-600">
                <strong>Rating </strong> {item.movie_rating}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default DisplayMovies;

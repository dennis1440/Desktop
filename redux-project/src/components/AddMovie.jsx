import React, { useState } from "react";
import { Button, Modal, Input, InputNumber } from "antd";
import { addNewMovie } from "../features/movies/movieSlice";
import { useDispatch } from "react-redux";

const AddMovie = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [movieDetails, setMovieDetails] = useState({
    movie_id: Date.now(),
    movie_title: null,
    movie_poster: null,
    movie_rating: 0,
  });
  const dispatch = useDispatch();

  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    if (movieDetails.movie_title === null) {
      return alert("Please provide movie title");
    }

    if (movieDetails.movie_poster === null) {
      return alert("Please provide movie poster");
    }

    dispatch(addNewMovie(movieDetails));

    setMovieDetails({
      movie_id: Date.now(),
      movie_poster: null,
      movie_rating: 0,
      movie_title: null,
    });
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Add movie here
      </Button>
      <Modal
        title="Movie details"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <div className="grid gap-4">
          <Input
            value={movieDetails.movie_title}
            onChange={(event) =>
              setMovieDetails({
                ...movieDetails,
                movie_title: event.target.value,
              })
            }
            placeholder="Enter movie title"
            size="large"
          />
          <Input
            value={movieDetails.movie_poster}
            onChange={(event) =>
              setMovieDetails({
                ...movieDetails,
                movie_poster: event.target.value,
              })
            }
            placeholder="Paste movie poster link"
            size="large"
          />
          <InputNumber
            value={movieDetails.movie_rating}
            onChange={(value) =>
              setMovieDetails({
                ...movieDetails,
                movie_rating: value,
              })
            }
            addonBefore="Rating"
            placeholder="Enter movie rating"
            min={1}
            max={5}
            size="large"
          />
        </div>
      </Modal>
    </>
  );
};
export default AddMovie;

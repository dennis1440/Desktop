import CustomButton from "../components/CustomButton";
import MovieCarousel from "../components/MovieCarousel";

function Home() {
  return (
    <div>
      <MovieCarousel />
      <CustomButton
        button_bg_color={"bg-red-500"}
        button_text={"Make payment"}
      />
      <CustomButton button_bg_color={"bg-blue-500"} button_text={"Checkout"} />
      <CustomButton button_bg_color={"bg-amber-500"} button_text={"Save"} />
      <CustomButton
        button_bg_color={"bg-green-500"}
        button_text={"Add to cart"}
      />
    </div>
  );
}

export default Home;

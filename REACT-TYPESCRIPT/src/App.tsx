import UserProfile from "./components/UserProfile";

function App() {
  return (
    <div>
      <UserProfile
        image_link={"https://wallpapercave.com/wp/wp4867200.jpg"}
        hobbies={["Reading", "playing", "laughing"]}
        marital_status="single"
        age={70}
        fullname={"Oyama Dennis"}
        location={{
          city: "abuja",
          state: "FCT",
        }}
      />
      <UserProfile
        image_link={"https://wallpapercave.com/wp/wp4867200.jpg"}
        hobbies={["working", "sleeping", "eating"]}
        marital_status="married"
        age={54}
        fullname={"John Thomas"}
        location={{
          city: "ikeja",
          state: "Lagos",
        }}
        qualifications={["BSc", "MSc"]}
      />
    </div>
  );
}

export default App;

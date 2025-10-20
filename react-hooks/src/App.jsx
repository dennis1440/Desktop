import AddPet from "./components/AddPet";
import Navbar from "./components/Navbar";
import PetList from "./components/PetList";
import { useState, useEffect } from "react";
import { Select } from "antd";

const App = () => {
  const [allPets, setAllPets] = useState(
    JSON.parse(localStorage.getItem("pets")) ?? []
  );
  const [displayFilteredPets, setDisplayFilteredPets] = useState(null);

  function handlePetAdoption(pet_id) {
    const updatedPets = allPets.map((item) => {
      if (item.pet_id === pet_id && item.pet_status === "available") {
        item.pet_status = "adopted";
      } else {
        item.pet_status = "available";
      }
      return item;
    });

    setAllPets(updatedPets);
  }

  // use effect hook
  useEffect(() => {
    localStorage.setItem("pets", JSON.stringify(allPets));
  }, [allPets]);

  // handle filter pets by location
  function handleFilterPetByLocation(selectedLocation) {
    // retrieve all the pets stored in the local storage
    const storedPets = JSON.parse(localStorage.getItem("pets")) ?? [];

    // check if user selected all
    if (selectedLocation === "all") {
      return setDisplayFilteredPets(storedPets);
    }

    // check the stored pets for the pets that are from the location the user selected
    const filteredPets = storedPets.filter(
      (item) => item.location === selectedLocation
    );

    setDisplayFilteredPets(filteredPets);
  }

  return (
    <div>
      <Navbar />

      <section className="py-20 px-4">
        <div className="flex justify-between px-4 py-2 rounded-md border my-4 max-w-[800px]">
          <Select
            showSearch
            placeholder="Filter by location"
            optionFilterProp="label"
            onChange={(value) => handleFilterPetByLocation(value)}
            options={[
              {
                value: "all",
                label: "All",
              },
              {
                value: "lagos",
                label: "Lagos",
              },
              {
                value: "benin",
                label: "Benin",
              },
              {
                value: "abuja",
                label: "Abuja",
              },
            ]}
          />
          <AddPet setAllPets={setAllPets} />
        </div>
        {displayFilteredPets === null ? (
          <PetList handlePetAdoption={handlePetAdoption} allPets={allPets} />
        ) : (
          <PetList
            handlePetAdoption={handlePetAdoption}
            allPets={displayFilteredPets}
          />
        )}
      </section>
    </div>
  );
};

export default App;

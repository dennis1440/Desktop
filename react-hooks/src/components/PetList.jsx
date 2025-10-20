import PetCard from "./PetCard";

const PetList = ({ allPets, handlePetAdoption }) => {
  return (
    <div>
      <h1>This is the pet list component</h1>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {allPets.map((item) => {
          return (
            <PetCard
              key={item.pet_id}
              name={item.name}
              location={item.location}
              race={item.race}
              type={item.type}
              photo={item.photo}
              pet_status={item.pet_status}
              handlePetAdoption={() => handlePetAdoption(item.pet_id)}
            />
          );
        })}
      </section>
    </div>
  );
};

export default PetList;

import React, { useState } from "react";
import { Button, Modal, Input, Select } from "antd";

const AddPet = ({ setAllPets }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [petDetails, setPetDetails] = useState({
    pet_id: Date.now(),
    name: "",
    location: null,
    race: "",
    photo: "",
    type: null,
    pet_status: "available",
  });
  const showModal = () => {
    setIsModalOpen(true);
  };
  const handleOk = () => {
    if (petDetails.name === "") {
      return alert("Please provide pet name");
    }

    if (petDetails.location === null) {
      return alert("Please provide pet location");
    }

    if (petDetails.race === "") {
      return alert("Please provide pet race");
    }

    if (petDetails.type === null) {
      return alert("please select pet type");
    }
    if (petDetails.photo === "") {
      return alert("Please provide pet photo");
    }
    // 1. add the pet details to the allPets when the user clicks on OK
    setAllPets((prevValues) => [...prevValues, petDetails]);
    //2. reset pet details to empty strings
    setPetDetails({
      pet_id: Date.now(),
      name: "",
      location: null,
      race: "",
      photo: "",
      type: null,
      pet_status: "available",
    });
    // 3. then close the modal
    setIsModalOpen(false);
  };
  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <Button type="primary" onClick={showModal}>
        Add new pet
      </Button>
      <Modal
        title="Enter pet information"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
        <div className="grid gap-3">
          <Input
            placeholder="Enter pet name"
            value={petDetails.name}
            onChange={(event) =>
              setPetDetails({ ...petDetails, name: event.target.value })
            }
          />
          <Select
            showSearch
            placeholder="Select pet location"
            value={petDetails.location}
            optionFilterProp="label"
            onChange={(value) =>
              setPetDetails({ ...petDetails, location: value })
            }
            options={[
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
          <Input
            placeholder="Enter pet race"
            value={petDetails.race}
            onChange={(event) =>
              setPetDetails({ ...petDetails, race: event.target.value })
            }
          />

          <Select
            showSearch
            value={petDetails.type}
            placeholder="Select pet type"
            optionFilterProp="label"
            onChange={(value) => setPetDetails({ ...petDetails, type: value })}
            options={[
              {
                value: "dog",
                label: "Dog",
              },
              {
                value: "cat",
                label: "Cat",
              },
              {
                value: "rabbit",
                label: "Rabbit",
              },
            ]}
          />
          <Input
            value={petDetails.photo}
            onChange={(event) =>
              setPetDetails({ ...petDetails, photo: event.target.value })
            }
            placeholder="Paste pet photo link"
          />
        </div>
      </Modal>
    </>
  );
};
export default AddPet;

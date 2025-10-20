import { Card, Button, Tag } from "antd";
const { Meta } = Card;

const PetCard = ({
  name,
  race,
  location,
  type,
  photo,
  pet_status,
  handlePetAdoption,
}) => {
  return (
    <Card hoverable cover={<img alt="example" src={photo} />}>
      <Meta
        title={name}
        description={
          <div>
            <p>
              <strong>Race:</strong> {race}
            </p>
            <p>
              <strong>Location:</strong>
              {location}
            </p>
            <p>
              <strong>Type: </strong> {type}
            </p>
            <Tag color={pet_status === "available" ? "green" : "red"}>
              {pet_status}
            </Tag>

            <Button onClick={handlePetAdoption} type="primary" block>
              Adopt
            </Button>
          </div>
        }
      />
    </Card>
  );
};

export default PetCard;

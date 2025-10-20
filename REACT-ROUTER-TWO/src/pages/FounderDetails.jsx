import { useParams } from "react-router";
import { app_founders } from "../FoundersData";
import { useEffect, useState } from "react";

function FounderDetails() {
  const params = useParams();
  const [founderDetails, setFounderDetails] = useState({
    id: null,
    name: null,
    position: null,
    years_of_experience: null,
    age: null,
  });

  const eFounderDetails = () => {
    // check for the founder details that has the extracted founder id from the url
    const singleFounder = app_founders.find(
      (item) => item.id === params.founders_id
    );

    setFounderInfo(singleFounder);
  };

  useEffect(() => {
    getFounderDetails();
  }, []);

  return (
    <div>
      <h1>Our incredible founder</h1>
      <p>Name: {founderInfo.name}</p>
      <p>Position: {founderInfo.position}</p>
      <p>Experience: {founderInfo.position}</p>
      <p>Age: {founderInfo.age}</p>
    </div>
  );
}

export default FounderDetails;

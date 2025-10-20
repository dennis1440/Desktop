interface IUserProfile {
  fullname: string;
  age: number;
  marital_status: "single" | "married" | "divorced";
  qualifications: string[];
  hobbies: string[];
  number_of_kids?: number;
  location: {
    city: string;
    state: string;
  };
  image_link: string;
}

function UserProfile({
  fullname,
  age,
  marital_status,
  qualifications,
  hobbies,
  number_of_kids,
  location,
    image_link,
}: IUserProfile) {
  return (
    <div>
        <imgsrc={image_link} 
      <h1>Name: {fullname}</h1>
      <h3>Age: {age}</h3>
      <p>Relationship status: {marital_status}</p>
      <h2>qualificatioin</h2>
      <h3>My Hobbies</h3>
      <div>
        {hobbies.map((item) => {
          return <span key={item}> {item} </span>;
        })}
      </div>
      <h3>Children: {number_of_kids}</h3>
      <div>
        <h3>location</h3>
        <p>city: {location.city}</p>
        <p>state: {location.state}</p>
      </div>
      <h3>My Qualifications</h3>
      <div>
        {qualifications.map((item) => {
          return <span key={item}> {item} </span>;
        })}
      </div>
    </div>
  );
}

export default UserProfile;

import { ArrowDownToDot } from "lucide-react";
import { useState } from "react";

function App() {
  const [dayValue, setDayValue] = useState(0);
  const [monthValue, setMonthValue] = useState(0);
  const [yearValue, setYearValue] = useState(0);

  const [userYearsOld, setuserYearsOld] = useState("");
  const [userMonthOld, setuserMonthOld] = useState("");
  const [userDayOld, setuserDayOld] = useState("");

  const calculateAge = () => {
    const currentDate = new Date();
    // check if the user provided a correct value
    if (Number(dayValue) > 31 || dayValue === 0) {
      return alert("invalid Date");
    }
    // check if the user provided a correct month
    if (Number(monthValue) > 12 || monthValue === 0) {
      return alert("invalid");
    }
    // check if the user provided a correct year
    if (Number(yearValue) > currentDate.getFullYear() || yearValue === 0) {
      return alert("year can't be in future");
    }

    const yearOld = currentDate.getFullYear() - Number(yearValue);
    const monthOld = Number(monthValue) - currentDate.getMonth() + 1;
    const dayOld = Number(dayValue) - currentDate.getDay();
    console.log("you are ${yearOld} old");

    setuserYearsOld(yearOld);
    setMonthValue(monthOld);
    setuserDayOld(dayOld);
  };

  return (
    <section className="h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white max-w-[600px] p-6 rounded-xl rounded-br-[4rem] shadow-2xl">
        <form className="flex gap-6">
          <div className="flex flex-col w-[30%]">
            <label
              htmlFor="day"
              className="tracking-[0.5rem] font-bold text-xs"
            >
              DAY
            </label>
            <input
              onChange={(event) => {
                setDayValue(event.target.value);
              }}
              className="p-3 mt-2 border border-gray-400 rounded-md outline-0 text-3xl font-bold"
              type="number"
              placeholder="DD"
            ></input>
          </div>
          <div className="flex flex-col w-[30%]">
            <label
              htmlFor="month"
              className="tracking-[0.5rem] font-bold text-xs"
            >
              MONTH
            </label>
            <input
              onChange={(event) => {
                setMonthValue(event.target.value);
              }}
              className="p-3 mt-2 border border-gray-400 rounded-md outline-0 text-3xl font-bold"
              type="number"
              placeholder="MM"
            ></input>
          </div>
          <div className="flex flex-col w-[30%]">
            <label
              htmlFor="year"
              className="tracking-[0.5rem] font-bold text-xs"
            >
              YEAR
            </label>
            <input
              onChange={(event) => {
                setYearValue(event.target.value);
              }}
              className="p-3 mt-2 border border-gray-400 rounded-md outline-0 text-3xl font-bold"
              type="number"
              placeholder="YYYY"
            ></input>
          </div>
        </form>

        <div className="h-[1px] bg-gray-400 my-16 relative">
          <div
            onClick={calculateAge}
            className="h-20 w-20 bg-purple-600 text-white grid place-items-center rounded-full absolute right-0 -top-10"
          >
            <ArrowDownToDot />
          </div>
        </div>

        <div>
          <h3 className="text-7xl font-bold italic mb-1">
            {userYearsOld === "" ? (
              <span className="text-purple-600 tracking-wider">--</span>
            ) : (
              <span className="text-purple-600 tracking-wider">
                {userYearsOld}
              </span>
            )}
            years
          </h3>
          <h3 className="text-7xl font-bold italic mb-1">
            <span className="text-purple-600 tracking-wider">--</span>months
          </h3>
          <h3 className="text-7xl font-bold italic mb-1">
            <span className="text-purple-600 tracking-wider">--</span>days
          </h3>
        </div>
      </div>
    </section>
  );
}

export default App;

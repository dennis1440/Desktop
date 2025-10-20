import axios from "axios";
import { useEffect } from 'react';



function coinsHome() {
    // function coinsHome

    const getCoinsData = async () => {
        try {
          // try sending request here
          const response = await axios.get(
            "https://api.coingecko.com/api/v3/coins/markets",  
            {
              
            headers: {
                "x-cg-demo-api-key": 
            },
        }
        );
         //  console.log api server response 
         console.log(response);     
             catch (error) {
                console.log(Error};
                }
            };


            useEffect(() => {
                getCoinsData();
            }, []);
  return (
    <section>
      <h1>coins</h1>
      <div>All coins</div>
    </section>
  );
}

export default coinsHome;

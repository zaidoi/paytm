import { Balance } from "../components/Balance";
import { Appbar } from "../components/Appbar";
import { User } from "../components/User";
import { useEffect, useState } from "react";
import axios from "axios";


export const Dashboard = () => {
  const token = localStorage.getItem('token')
  const [balance,setBalance] = useState()
  useEffect(() => {
  axios.get("http://localhost:3000/api/v1/account/balance",{
       headers:{
        Authorization:`Bearer ${token}`
       }
  }).then((res) => setBalance(Math.round(res.data.balance)))
  },[])

  return (
    <div>
      <Appbar />
      <Balance balance={balance} />
      <div className="px-4">
        <User/>
      </div>
    </div>
  );
};

import { Heading } from "../components/Heading";
import { InputBox } from "../components/InputBox";
import { Button } from "../components/Button";
import { AmountWarning } from "../components/AmountWarning";
import { Message } from "../components/Message";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";


export const SendMoney = () => {
  const [searchParams] = useSearchParams();
  const token = localStorage.getItem('token')
  const id = searchParams.get("id");
  const name = searchParams.get("name") || "";
  const [amount,setAmount] = useState("")
  const [amountWarning,setAmountWarning]  = useState(false)
  const [message,setMessage] = useState("")
  

  return (
    <div className="bg-slate-300 h-screen flex items-center justify-center">
      <div className="bg-white w-96 rounded-2xl shadow-lg p-6 space-y-6 ">
        
        <Heading label="Send Money" />

        
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center text-lg font-semibold text-gray-700">
            {name.charAt(0).toUpperCase()}
          </div>
          <div className="text-lg font-medium text-gray-800">
            {name}
          </div>
        </div>

        <Message message={message}/>
       {amountWarning  ? <AmountWarning/> : null}
        <InputBox placeholder="Enter Amount" label="Amount" onChange={(e) => setAmount(e.target.value)} value={amount}/>

       
        <Button label="Send" onClick={() => {
          if( Number(amount) <= 0) {
            setAmountWarning(true)
            return
          }else{
            setAmountWarning(false)
          }
          axios.post("http://localhost:3000/api/v1/account/transfer",{
            amount: amount,
            to: id
          },{
            headers:{
              Authorization:`Bearer ${token}`
            }
          }).then((res) =>{
              setMessage(res.data.message)
          }).catch((err) => {
             console.log(err.response?.data || err.message)
          })
        }} />


      </div>
    </div>
  );
};

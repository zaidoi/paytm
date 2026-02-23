import { Heading } from "../components/Heading";
import { SubHeading } from "../components/SubHeading";
import { InputBox } from "../components/InputBox";
import { Button } from "../components/Button";
import { BottomWarning } from "../components/BottomWarning";
import { useState } from "react";
import axios from "axios";

export const Signin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="bg-slate-300 h-screen flex justify-center">
      <div className="flex flex-col justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
          <Heading label={"Sign in"} />
          <SubHeading label={"Enter your credentials to access your account"} />
          <InputBox
            placeholder={"zaidbadgujar@gmail.com"}
            label={"Username"}
            onChange={(e) => {
              setUsername(e.target.value);
            }}
            value={username}
          />
          <InputBox
            placeholder={"123456"}
            label={"password"}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            value={password}
          />
          <div className="pt-4">
            <Button label={"Signin"} onClick={async ()=>{
             const response = await axios.post('http://localhost:5173/api/user/signin',{
                username,
                password
              })

              localStorage.setItem("token",response.data.token)
            }}/>
          </div>
          <BottomWarning
            label={"Don't have an account?"}
            buttonText={"Sign up"}
            to="/signup"
          />
        </div>
      </div>
    </div>
  );
};

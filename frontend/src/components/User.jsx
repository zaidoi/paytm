import { useEffect } from "react";
import axios from "axios";
import { Input } from "../components/Input";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export function User() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/v1/user/bulk?filter=" + search)
      .then((response) => {
        setUsers(response.data.user);
      });
  }, [search]);

  
  return (
    <>
      <Input
        placeholder={"Search User's"}
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
        }}
        />
    {users.map((user) => {
      return <UserItem key={user.username} name={user.username} onClick={() => {
        navigate(`/send?id=${user._id}&name=${user.username}`)
      }} />;
    })}
    </>
  );
}

function UserItem({name ,onClick}) {
  const initial = name?.charAt(0).toUpperCase();
  return (
    <div className="flex items-center justify-between px-4 py-3 hover:bg-slate-50 transition rounded-lg">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-slate-200 flex items-center justify-center text-lg font-semibold text-gray-700">
          {initial}
        </div>

        <div className="text-base font-medium text-gray-800">{name}</div>
      </div>

      <button
        onClick={onClick}
        className="bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-gray-400"
      >
        Send Money
      </button>
    </div>
  );
}

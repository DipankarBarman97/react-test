import React, { useEffect, useState } from "react";
import PageHeader from "../Components/PageHeader";

const Home = () => {
  const [counter, setCounter] = useState(0);
  const [loader, setLoader] = useState(false);

  const Users = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      age: 28,
      role: "Admin",
      active: true,
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane.smith@example.com",
      age: 24,
      role: "Editor",
      active: true,
    },
    {
      id: 3,
      name: "Michael Johnson",
      email: "michael.j@example.com",
      age: 32,
      role: "Viewer",
      active: false,
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily.davis@example.com",
      age: 27,
      role: "Editor",
      active: true,
    },
    {
      id: 5,
      name: "Robert Brown",
      email: "robert.brown@example.com",
      age: 30,
      role: "Viewer",
      active: false,
    },
  ];

  useEffect(() => {
    setLoader(true);
    const timeoutId = setTimeout(() => {
      setLoader(false);
    }, 2000);

    return () => clearTimeout(timeoutId);
  }, []);

  const handleAdd = (prev) => {
    setCounter(prev + 1);
  };

  return (
    <div>
      <PageHeader
        title="Hello this is Home Page"
        subTitle="Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, ex."
      />

      {loader ? (
        <div>Loading...</div>
      ) : (
        <div className="counter-box">
          <button onClick={() => setCounter((prev) => prev - 1)}>-</button>
          <h4>{counter}</h4>
          <button onClick={() => handleAdd(counter)}>+</button>
          <button onClick={() => setCounter(0)}>Reset</button>
        </div>
      )}

      <table>
        <thead>
          <tr>
            <th>Sl No.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Role</th>
            <th>Active</th>
          </tr>
        </thead>
        <tbody>
          {Users?.map((user, index) => {
            return (
              <tr key={user?.id}>
                <td>{index + 1}</td>
                <td>{user?.name}</td>
                <td>{user?.email}</td>
                <td>{user?.age}</td>
                <td>{user?.role}</td>
                <td>
                  {user?.active === true
                    ? "User is active"
                    : "User is not active"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Home;

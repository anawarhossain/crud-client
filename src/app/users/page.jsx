import React from "react";
import { getUsers } from "../lib/data";
import UsersTable from "@/components/users/UsersTable";
import AddUserModal from "@/components/users/AddUserModal";
import { createUser } from "../lib/actions";

const UserManagement = async () => {
  const users = await getUsers();

  return (
    <div className="p-4 flex flex-col justify-center items-center space-y-4 border  mx-auto  rounded-lg">
      <div className="flex justify-between items-center w-full">
        <h1 className="font-bold text-3xl">User Management: {users.length}</h1>
        <AddUserModal createUserAction= {createUser} />
      </div>
      <UsersTable users={users} />
    </div>
  );
};

export default UserManagement;

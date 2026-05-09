import { updateUser } from "@/app/lib/actions";
import { getUsersById } from "@/app/lib/data";
import { Button, Input, Label, TextField } from "@heroui/react";
import Link from "next/link";
import React from "react";

const UserEditPage = async ({ params }) => {
  const { userId } = await params;
  console.log(userId);
  const user = await getUsersById(userId);
  console.log(user);

  const updateUserWrapper = async (formData) => {
    "use server";
    return updateUser(userId, formData);
  };

  return (
    <div className="w-1/2 border mx-auto p-4 rounded-lg shadow-2xl">
      <h1 className="font-bold text-3xl">User Edit</h1>
      <form action={updateUserWrapper} className="flex flex-col gap-4">
        <TextField
          className="w-full"
          defaultValue={user?.username}
          name="username"
          type="text"
        >
          <Label>Name</Label>
          <Input placeholder="Enter your name" />
        </TextField>
        <TextField
          defaultValue={user?.email}
          className="w-full"
          name="email"
          type="email"
        >
          <Label>Email</Label>
          <Input placeholder="Enter your email" />
        </TextField>

        <TextField defaultValue={user?.role} className="w-full" name="role">
          <Label>Role</Label>
          <Input placeholder="Enter a role" />
        </TextField>
        <div className="flex gap-1.5 justify-end">
          <Link href={"/users"}>
            <Button slot="close" variant="secondary">
              Cancel
            </Button>
          </Link>

          <Button type="submit" slot="close">
            Update User
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UserEditPage;

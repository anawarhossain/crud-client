import { Button, Table } from "@heroui/react";
import Link from "next/link";
import UserDeleteAlert from "./UserDeleteAlert";
import { deleteUser } from "@/app/lib/actions";

const UsersTable = ({ users }) => {
  return (
    <div className="">
      <Table variant="secondary">
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="min-w-150">
            <Table.Header>
              <Table.Column className={"text-center"} isRowHeader>
                UserName
              </Table.Column>
              <Table.Column className={"text-center"}>Email</Table.Column>
              <Table.Column className={"text-center"}>Status</Table.Column>
              <Table.Column className={"text-center"}>Action</Table.Column>
            </Table.Header>
            <Table.Body>
              {users.map((user) => (
                <Table.Row key={user._id}>
                  <Table.Cell>{user.username}</Table.Cell>
                  <Table.Cell>{user.email}</Table.Cell>
                  <Table.Cell>{user.role}</Table.Cell>
                  <Table.Cell>
                    <div className="flex gap-1">
                      <Link href={`/users/${user._id}`}>
                        <Button variant="outline">Details</Button>
                      </Link>
                      <Link href={`/users/${user._id}/edit`}>
                        <Button variant="outline">Edit</Button>
                      </Link>
                      <UserDeleteAlert
                        user={user}
                        deleteUserAction={deleteUser}
                      />
                    </div>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default UsersTable;

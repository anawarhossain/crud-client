"use client";

import { AlertDialog, Button } from "@heroui/react";
import { useState } from "react";

const UserDeleteAlert = ({ user, deleteUserAction }) => {
  const [open, setOpen] = useState(false);

  const handleDelete = async () => {
    console.log("Deleted User:", user._id);
    // delete api call here
    const userId = user._id;
    await deleteUserAction(userId);
    setOpen(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {/* FIX 1: Use AlertDialog.Trigger to house your button */}
      <AlertDialog.Trigger>
        <Button variant="danger">Delete</Button>
      </AlertDialog.Trigger>
      <AlertDialog.Backdrop>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-100">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>
                Delete project permanently?
              </AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete
                <strong> {user.username} </strong>
                and all related data.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancel
              </Button>
              <Button
                onClick={handleDelete}
                slot="close"
                variant="danger"
              >
                Delete User
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
};

export default UserDeleteAlert;

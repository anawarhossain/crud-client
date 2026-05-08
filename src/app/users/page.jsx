import React from 'react';
import { getUsers } from '../lib/data';

const UserManagement = async() => {

    const users = await getUsers();

    return (
        <div>
            <h1>User Management: {users.length}</h1>
        </div>
    );
};

export default UserManagement;
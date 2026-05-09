export const getUsers = async () => {
    const res = await fetch("http://localhost:8000/users");
    const data = await res.json();
    return data;
}

export const getUsersById = async (userid) => {
    const res = await fetch(`http://localhost:8000/users/${userid}`);
    const data = await res.json();
    return data;
}
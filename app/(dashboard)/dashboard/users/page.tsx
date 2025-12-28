import React from "react";
import Link from "next/link";

const Users = () => {
  return (
    <>
      <div>Users</div>

      <ul className="mt-20">
        <li>
          <Link href="/dashboard/users/1">User 1</Link>
        </li>
        <li>
          <Link href="/dashboard/users/2">User 2</Link>
        </li>
        <li>
          <Link href="/dashboard/users/3">User 3</Link>
        </li>
        <li>
          <Link href="/dashboard/users/4">User 4</Link>
        </li>
      </ul>
    </>
  );
};

export default Users;

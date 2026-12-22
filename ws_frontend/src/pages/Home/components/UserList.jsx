import { useCallback, useEffect, useState } from "react";
import loadUsers from "./api";
import { Button } from "react-bootstrap";

const UserList = () => {
  const [userPage, setUserPage] = useState({
    content: [],
    last: false,
    first: true,
    number: 0,
  });

  const [apiProgress, setApiProgress] = useState(false);
  const [errorMessage, setErrorMessage] = useState();

  const getUsers = useCallback(async (page) => {
    setApiProgress(true);
    setErrorMessage(undefined);

    try {
      const response = await loadUsers(page);
      setUserPage(response.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Users could not be loaded.",
      );
    } finally {
      setApiProgress(false);
    }
  }, []);

  useEffect(() => {
    getUsers(0);
  }, [getUsers]);

  return (
    <>
      <div className="mb-2">Page: {userPage.number + 1}</div>

      <div>UserList</div>

      {errorMessage && <div className="text-danger">{errorMessage}</div>}

      {userPage.content.map((user) => (
        <div key={user.id}>{user.username}</div>
      ))}

      <Button
        className="me-2"
        variant="warning"
        disabled={userPage.first || apiProgress}
        onClick={() => getUsers(userPage.number - 1)}
      >
        Previous
      </Button>

      <Button
        variant="success"
        disabled={userPage.last || apiProgress}
        onClick={() => getUsers(userPage.number + 1)}
      >
        Next
      </Button>
    </>
  );
};

export default UserList;

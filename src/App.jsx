import useFetchUsers from "./hooks/useFetchUsers";
import "./App.css";

function App() {
  const {
    data: users,
    loading,
    error,
  } = useFetchUsers("https://jsonplaceholder.typicode.com/users");

  return (
    <>
      <h1>Custom Hook</h1>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.email}</li>
        ))}
      </ul>
    </>
  );
}

export default App;

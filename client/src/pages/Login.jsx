import { useState } from "react";
import { loginStudent } from "../services/StudentApi";
import { logoutStudent } from "../services/StudentApi";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginStudent({
        email: email,
        password: password
      });

      alert(response.message);

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleLogout = async () => {
  try {
    const response = await logoutStudent();

    alert(response.message);

    window.location.href = "/login";

  } catch (error) {
    alert(error.response?.data?.message || "Logout failed");
  }
};

  return (
    <form onSubmit={handleLogin}>
      <h2>Student Login</h2>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>
      {/* <br />
      <button onClick={handleLogout}>
  Logout
</button> */}
    </form>
  );
}

export default Login;
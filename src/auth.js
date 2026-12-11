const librarians = [
  {
    username: "admin",
    password: "1234",
  },
  {
    username: "admin2",
    password: "4321",
  },
];

let currentUser = null;

export function login(username, password) {
  const user = librarians.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return {
      ok: false,
      message: "Wrong username or password",
    };
  }

  currentUser = user;

  return {
    ok: true,
    message: "Login successful!",
    data: user,
  };
}

export function logout() {
  currentUser = null;
}

export function getCurrentUser() {
  return currentUser;
}

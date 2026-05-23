const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "123456";

export const login = (email, password) => {
  return (
    email === ADMIN_EMAIL &&
    password === ADMIN_PASSWORD
  );
};
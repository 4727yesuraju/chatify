export function signup(req, res) {
  try {
    return res.status(200).json({ message: "signup" });
  } catch (error) {
    console.log("-->error", error.message);
  }
}

export function login(req, res) {
  try {
    return res.status(200).json({ message: "login" });
  } catch (error) {
    console.log("-->error", error.message);
  }
}

export function logout(req, res) {
  try {
    return res.status(200).json({ message: "logout" });
  } catch (error) {
    console.log("-->error", error.message);
  }
}

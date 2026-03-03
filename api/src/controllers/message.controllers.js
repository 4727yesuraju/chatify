export default function send(req, res) {
  try {
    return res.status(200).json({ message: "send" });
  } catch (error) {
    console.log("-->error", error.message);
  }
}

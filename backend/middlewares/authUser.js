import jwt from "jsonwebtoken";

const authUser = (req, res, next) => {
  // console.log("🔥 AUTH MIDDLEWARE HIT"); // 👈 MUST PRINT

  try {
    const authHeader = req.headers.authorization;
    // console.log("AUTH HEADER 👉", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized login again",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    console.log("USER ID FROM TOKEN 👉", req.userId); // 👈 MUST PRINT

    next();
  } catch (error) {
    console.log("JWT ERROR 👉", error.message);
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }
};

export default authUser;
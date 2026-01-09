import jwt from "jsonwebtoken";
import "dotenv/config";

export const token = jwt.sign(
    { sub: 1, email: "test@mail.com", role: "user" },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
);

console.log(token);

import jwtmod from "jsonwebtoken";

export default function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  const publicKey = `-----BEGIN PUBLIC KEY-----
    ${process.env.PUBLIC_KEY}\n-----END PUBLIC KEY-----`;

  jwtmod.verify(token, publicKey, { algorithms: ["RS256"] }, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: "Failed to authenticate token" });
    }

    req.user = decoded;
    next();
  });
}

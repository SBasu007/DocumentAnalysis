
export const authenticate = (req, res, next) => {

  const key = req.headers["x-api-key"];
  if (!key || key !== process.env.API_KEY) {
    return res.status(401).json({
      status: "error",
      message: "Unauthorized"
    });
  }

  next();
};
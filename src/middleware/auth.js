export function auth(req, res, next) {
  const expected = process.env.API_TOKEN;
  const authz = req.headers.authorization || "";
  const token = authz.startsWith("Bearer ") ? authz.slice(7) : null;
  console.log(token);
  console.log("Expected:", expected);

  if (!expected || !token || token != expected) {
    return res.status(401).json({
      ok: false,
      error: "Unauthorized"
    });
  }
  return next();
}

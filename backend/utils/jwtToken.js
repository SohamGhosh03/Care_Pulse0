export const generateToken = (user, message, statusCode, res) => {
  const token = user.generateJsonWebToken();
  const cookieName = user.role === 'Admin' ? 'adminToken' : 'patientToken';

  res
    .status(statusCode)
    .cookie(cookieName, token, {
      maxAge: 24 * 60 * 60 * 1000, // ✅ 1 day in milliseconds
      httpOnly: true,
      sameSite: "Strict",
      secure: process.env.NODE_ENV === "production", // optional, for HTTPS
    })
    .json({
      success: true,
      message,
      user,
      token,
    });
};


import jwt from 'jsonwebtoken';
// Frontend JWT'yi JavaScript'ten erişilemeyen HttpOnly cookie içinde taşır.
// Postman ile test etmeyi sürdürmek için Bearer token desteğini de koruyoruz.
export default function authMiddleware(req, res, next) {
  const cookieToken = req.cookies?.pinnotes_token;
  const authorization = req.headers.authorization;
  const bearerToken = authorization?.startsWith('Bearer ')
    ? authorization.slice(7)
    : null;
  const token = cookieToken || bearerToken;

  if (!token) {
    return res.status(401).json({
      message: 'Oturum bulunamadı. Lütfen tekrar giriş yap.',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded?.id) {
      return res.status(401).json({ message: 'Geçersiz oturum.' });
    }

    req.user = { id: decoded.id };
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Oturum geçersiz veya süresi dolmuş. Lütfen tekrar giriş yap.',
    });
  }
}

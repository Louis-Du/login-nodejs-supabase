const jwt = require('jsonwebtoken');

// Middleware para autenticar el token JWT
const autenticarToken = (req, res, next) => {
    // Obtiene el token del encabezado de autorización
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Extrae el token del encabezado

    if (!token) {
        return res.status(401).json({ error: 'Token no proporcionado' });
    }

    // Verifica el token JWT
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Token inválido' });
        }
        req.user = user;
        next(); // Continúa con la siguiente función de middleware o ruta
    });
};

module.exports = autenticarToken;
require('dotenv').config(); // Carga las variables de entorno desde el archivo .env

// Imporatación de la librerias
const express = require('express');
const cors = require('cors');
const byscrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken'); 
const { createClient } = require('@supabase/supabase-js'); 
const autenticarToken = require('./middleware/autenticacion_middleware'); 

// Configuración del servidor y la base de datos
const app = express();
app.use(express.json()); // Permite al servidor entender solicitudes con formato JSON
app.use(cors()); // Habilita CORS para permitir solicitudes desde el frontend

// Configuración para servir archivos estáticos desde la carpeta 'public'
const patch = require('path');
app.use(express.static(patch.join(__dirname, 'public'))); 

const supabaseUrl = process.env.SUPABASE_URL; // URL de Supabase desde las variables de entorno
const supabaseKey = process.env.SUPABASE_ANON_KEY; // Clave de Supabase desde las variables de entorno
const supabase = createClient(supabaseUrl, supabaseKey); // Crea un cliente de Supabase

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
    });

// Ruta endpoint para registrar un nuevo usuario
app.post('/register', async (req, res) => {
    try{
        const { username, password } = req.body; // Obtiene el username y la contraseña del cuerpo de la solicitud

        if (!username || !password) {
            return res.status(400).json({ error: 'Nombre de usuario y contraseña son requeridos' }); 
        }

        // Hasheamos la contraseña
        const salt = await byscrypt.genSalt(10); // Genera un salt para el hash
        const hashedPassword = await byscrypt.hash(password, salt); // Hashea la contraseña con el salt

        // Insertamos el nuevo usuario en la base de datos
        const { data, error } = await supabase
            .from('usuarios') 
            .insert([{ username, password: hashedPassword }]); // Inserta el nuevo usuario con el username y la contraseña hasheada
            
        if (error) {
            console.error('Error al insertar el usuario:', error);
            return res.status(500).json({ error: 'Error al registrar el usuario'}); 
        }

        res.status(201).json({ message: 'Usuario registrado exitosamente' });
    } catch (error) {

        console.error('Error en el servidor:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
});

// Ruta endpoint para iniciar sesión
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body; // Obtiene el username y la contraseña del cuerpo de la solicitud

        // Busca el usuario en la base de datos 
        const { data: users, error } = await supabase
            .from('usuarios')
            .select('password')
            .eq('username', username)
            .single();

        if (error || !users) {
            return res.status(400).json({ error: 'Usuario no encontrado' }); 
        }

        // Compara la contraseña proporcionada con la contraseña hasheada en la base de datos
        const isMatch = await byscrypt.compare(password, users.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Contraseña incorrecta' }); 
        }
        
        // Genera un token JWT para el usuario autenticado
        const token = jwt.sign({ username: username }, process.env.JWT_SECRET, { expiresIn: '1h' }); // Crea un token JWT con el nombre de usuario y una expiración de 1 hora
     
        res.status(200).json({ message: 'Inicio de sesión exitoso', token });

    } catch (error) {
        console.error('Error en el servidor:', error);
        res.status(500).json({ error: 'Error en el servidor' });
    }
});

app.get('/protegida', autenticarToken, (req, res) => {
    res.status(200).json({

    message: `¡Bienvenido ${req.user.username}! Esta es una ruta protegida.`,
    data: `Esta información solo es accesible para usuarios autenticados.`
    });
});
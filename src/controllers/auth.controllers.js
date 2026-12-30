import User from "../models/User.js";
import { sendVerificationEmail } from "../config/nodemailer.js";

const getUsers = async (req, res) => {
  const users = await User.find();

  return res.status(200).json({
    ok: true,
    users,
  });
};

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    //crear el usuario con el modelo
    const user = new User({ username, email, password });

    //generar el código de validación
    const verificationCode = user.generateVerificationCode();

    //Guardar el usuario en la base de datos
    await user.save();

    //enviar por mail el código
    await sendVerificationEmail(email, username, verificationCode);

    //devolver la respuesta ok al cliente
    return res.status(201).json({
      ok: true,
      message: "Usuario creado!",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      error: error.message,
    });
  }
};

const verifyEmail = async (req, res) => {
  //codigo
  //email

  try {
    const { code, email } = req.body;

    //buscar un usuario con ese email
    const user = await User.findOne({ email });

    //verificar que exista y si no devolver un mensaje
    if (!user) {
      return res.status(404).json({
        ok: false,
        message: "Usuario no encontrado",
      });
    }
    //verificar el código
    if (user.verificationCode !== code) {
      return res.status(400).json({
        ok: false,
        message: "Código de verificación incorrecto",
      });
    }

    //verificar que el código no esté expirado
    if (user.verificationCodeExpires < Date.now()) {
      return res.status(400).json({
        ok: false,
        message: "El código de verificación ya expiró",
      });
    }

    //marcar email como verificado y quitar el código y la expiración
    user.emailVerifed = true;
    user.verificationCode = null;
    user.verificationCodeExpires = null;

    //guardar los cambios
    await user.save();

    return res.status(200).json({
      ok: true,
      message: "Email verificado correctamente",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      ok: false,
      error: error.message,
    });
  }
};

const logIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        ok: false,
        message: "Credenciales incorrectas",
      });
    }

    //Chequear que el password coincida
    const isPasswordValid = user.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(403).json({
        ok: false,
        message: "Credenciales incorrectas",
      });
    }

    //Chequear si tiene el código verificado
    if (!user.emailVerifed) {
      return res.status(403).json({
        ok: false,
        message: "El email no está verificado",
      });
    }

    //Generar token de verificación

    //Guardar ese token en las cookies

    return res.status(200).json({
      ok: true,
      message: "Login exitoso!!",
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: error.message,
    });
  }
};

export { getUsers, register, verifyEmail, logIn };

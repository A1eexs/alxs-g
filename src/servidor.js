import express from "express";
import conexion from "./config/conexion.js";

const aplicacion = express();
const puerto = 3000;

// Permitir el acceso a los archivos del frontend
aplicacion.use(express.static("public"));

// Verificar que la API está funcionando
aplicacion.get("/api/estado", (solicitud, respuesta) => {
  respuesta.json({
    tienda: "ALXS.G",
    mensaje: "API funcionando correctamente",
  });
});

// Obtener los productos registrados en MySQL
aplicacion.get("/api/productos", async (solicitud, respuesta) => {
  try {
    const [resultado] = await conexion.query("CALL sp_obtener_productos()");

    const productos = resultado[0];

    respuesta.status(200).json(productos);
  } catch (error) {
    console.error("Error al consultar productos:", error);

    respuesta.status(500).json({
      mensaje: "No se pudieron obtener los productos",
    });
  }
});

// Iniciar servidor
aplicacion.listen(puerto, () => {
  console.log(`Servidor iniciado en http://localhost:${puerto}`);
});

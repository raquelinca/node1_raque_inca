const express = require("express")
const app = express()
const PORT = 3000

// aca importamos el router modificado de greetings
const greetingRoute = require("./routes/greeting")

// localhost:3000/hola-mundo -> hola mundo
app.get("/hola-mundo", (req, res) => {
  res.send("Hola Mundo, este es mi primer endpoint desde express")
})

app.use("/api/hola-mundo", greetingRoute)

app.listen(PORT, () => {
  console.log("La aplicación está corriendo en el puerto 3000")
})

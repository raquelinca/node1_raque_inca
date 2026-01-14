const express = require("express")
// aca definimos el router
const router = express.Router()

// localhost:3000/api/hola-mundo/greeting/jorge/EN
router.get("/greeting/:name/:language", (req, res) => {
  console.log(req.params)

  const name = req.params.name
  const language = req.params.language

  let saludo

  switch (language) {
    case "EN":
      saludo = "Hello"
      break
    case "ES":
      saludo = "Hola"
      break
    case "FR":
      saludo = "Bonjour"
      break
    case "IT":
      saludo = "Ciao"
      break
    default:
      saludo = "Hola"
      break
  }

  res.json({
    message: `${saludo} ${name}`,
    timestamp: new Date().toLocaleDateString()
  })
})

module.exports = router
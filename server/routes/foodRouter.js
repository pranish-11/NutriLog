const { Router } = require("express")
const ctrl = require("../controller/usdaController")

const router = Router()

router.get("/api/foods", ctrl.search)

module.exports = router
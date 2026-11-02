const { Router } = require("express")
const ctrl = require("../controller/entryController")

const router = Router()

router.get("/api/entries", ctrl.list)
router.post("/api/entries", ctrl.create)
router.delete("/api/entries/:id", ctrl.remove)
router.put("/api/entries/:id", ctrl.update)

module.exports = router
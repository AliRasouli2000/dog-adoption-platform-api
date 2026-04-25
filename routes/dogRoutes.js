const {Router} = require("express")
const dogController = require("../controllers/dogController");
const {requireAuth, isDogOwner} = require("../middlewares/authMiddleware")

const router = Router();

router.post("/dogs", requireAuth, dogController.dogs_post);
router.post("/dogs/:id/adopt", requireAuth, dogController.dogs_adopt_post);
router.get("/dogs/registered", requireAuth, dogController.dogs_registered_get);
router.get("/dogs/adopted", requireAuth, dogController.dogs_adopted_get);
router.delete("/dogs/:id", requireAuth, isDogOwner, dogController.dogs_delete);


module.exports = router;
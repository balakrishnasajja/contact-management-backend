const express = require("express");
const router = express.Router();
const { getContact ,createContact ,updateContact ,getContactById ,deleteContact} = require("../controllers/contactController");
const validateToken = require("../middleware/validateTokenHandler");

router.use(validateToken);
// GET & POST
router.route("/").get(getContact).post(createContact);

// PUT & UPDATE & DELETE
router.route("/:id").put(updateContact).get(getContactById).delete(deleteContact);


module.exports = router;
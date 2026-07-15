var express = require('express');
var router = express.Router();
var controller = reqiure('../controllers/travel');

/* GET travel page. */
router.get('/', controller.travel);

module.exports = router;
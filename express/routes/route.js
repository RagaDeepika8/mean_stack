// const express = require('express');
// const router = express.Router();
// const controller = require('../controller/adventureController');

// router.get('/packages', controller.getPackages);
// router.post('/bookpackage', controller.bookPackage);
// router.all('*', controller.invalid);

// module.exports = router;

const express = require('express');
const router = express.Router();
const myController = require('../controllers/myController');

router.get('/login', myController.myMethod);
router.post('/submit', myController.handleSubmit);

module.exports = router;

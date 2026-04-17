const express = require('express');
const router = express.Router();
const { respondToOrderFromEmail } = require('../controllers/supplierOrderWorkflowController');

router.get('/:id/respond', respondToOrderFromEmail);

module.exports = router;

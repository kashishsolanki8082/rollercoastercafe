const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { allowRoles } = require('../middleware/roleCheck');
const {
    getInventory,
    getLowStockItems,
    addInventoryItem,
    updateInventoryItem,
    deleteInventoryItem,
    updateStock,
    toggleStatus
} = require('../controllers/inventoryController');

router.use(protect);

router.get('/', allowRoles('manager', 'admin', 'kitchen'), getInventory);
router.get('/low-stock', allowRoles('manager', 'admin', 'kitchen'), getLowStockItems);
router.post('/', allowRoles('manager', 'kitchen'), addInventoryItem);
router.put('/:id', allowRoles('manager', 'kitchen'), updateInventoryItem);
router.patch('/:id', allowRoles('manager', 'kitchen'), updateInventoryItem);
router.patch('/:id/stock', allowRoles('manager', 'admin', 'kitchen'), updateStock);
router.patch('/:id/toggle', allowRoles('manager', 'kitchen'), toggleStatus);
router.delete('/:id', allowRoles('manager','kitchen'), deleteInventoryItem);

module.exports = router;

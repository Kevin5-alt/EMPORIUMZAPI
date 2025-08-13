const router = require('express').Router();
const {
  listPromotions,
  getPromotionById,
  createPromotion,
  updatePromotion,
  deletePromotion
} = require('../controllers/promotion.controller');
const  adminAuth  = require('../authMid');

router.get('/', listPromotions);
router.get('/:promoId', getPromotionById);

router.post('/', adminAuth, createPromotion);
router.put('/:promoId', adminAuth, updatePromotion);
router.delete('/:promoId', adminAuth, deletePromotion);

module.exports = router;

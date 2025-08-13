const Promotion = require('../models/Promotion');

exports.listPromotions = async (req, res, next) => {
  try {
    const promos = await Promotion.find().populate('createdBy','adminId');
    res.json(promos);
  } catch (err) {
    next(err);
  }
};

exports.getPromotionById = async (req, res, next) => {
  try {
    const promo = await Promotion.findById(req.params.promoId)
      .populate('createdBy','adminId');
    if (!promo) return res.status(404).json({ error: 'Promoción no encontrada' });
    res.json(promo);
  } catch (err) {
    next(err);
  }
};

exports.createPromotion = async (req, res, next) => {
  try {
    const { product, category, discount, startDate, endDate } = req.body;
    const newPromo = new Promotion({
      product, category, discount, startDate, endDate,
      createdBy: req.admin._id,
      status: 'active',
      publishedAt: new Date()
    });
    await newPromo.save();
    res.status(201).json(newPromo);
  } catch (err) {
    next(err);
  }
};

exports.updatePromotion = async (req, res, next) => {
  try {
    const promo = await Promotion.findById(req.params.promoId);
    if (!promo) return res.status(404).json({ error: 'Promoción no encontrada' });
    Object.assign(promo, req.body, { publishedAt: new Date() });
    await promo.save();
    res.json(promo);
  } catch (err) {
    next(err);
  }
};

exports.deletePromotion = async (req, res, next) => {
  try {
    const result = await Promotion.findByIdAndDelete(req.params.promoId);
    if (!result) return res.status(404).json({ error: 'Promoción no encontrada' });
    res.json({ message: 'Promoción eliminada' });
  } catch (err) {
    next(err);
  }
};

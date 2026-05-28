var express = require('express');
var router = express.Router();
const ProductModel = require('../models/product.model');


router.get('/', async (req, res) => {
  const products = await ProductModel.find();
  res.render('product/index', { products });
});

router.get('/search', async (req, res) => {
  const keyword = req.query.keyword;
  const products = await ProductModel.find({ name: new RegExp(keyword, 'i') });
  return res.render('product/index', { products });
});

router.get('/create', (req, res) => {
  return res.render('product/create');
});

router.post('/create', async (req, res) => {
  const prod = req.body;
  await ProductModel.create(prod);
  return res.redirect('/products')
});

router.get('/update/:id', async (req, res) => {
  const pid = req.params.id
  const prod = await ProductModel.findById(pid);
  return res.render('product/update', { prod });
});

router.post('/update/:id', async (req, res) => {
  const pid = req.params.id
  const prod = req.body;
  await ProductModel.findByIdAndUpdate(pid, prod);
  return res.redirect('/products')
});

module.exports = router;

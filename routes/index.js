var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.locals.title = 'Index';
  res.render('index');
});
router.get('/home', function(req, res, next) {
  res.locals.title = 'Home';
  res.render('home');
});
router.get('/login', function(req, res, next) {
  res.locals.title = 'Login';
  res.render('login');
});
router.get('/register', function(req, res, next) {
  res.locals.title = 'Register';
  res.render('register');
});
router.get('/profile', function(req, res, next) {
  res.locals.title = 'Profile';
  res.render('profile');
});
router.get('/searchPg', function(req, res, next) {
  res.locals.title = 'Search';
  res.render('searchPg',);
});

module.exports = router;

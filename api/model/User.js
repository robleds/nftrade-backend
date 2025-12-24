const mongoose = require('mongoose');
const Schema = mongoose.Schema;
var crypto = require('crypto');

let User = new Schema({
  username: {
    type: String
  },
  hash: {
    type: String
  },
  salt: {
    type: String
  }
}, {
  collection: 'users'
})

User.methods.setPassword = function (password) {
  this.salt = crypto.randomBytes(16).toString('hex');
  this.hash = crypto.pbkdf2Sync(password, this.salt,
    1000, 64, `sha512`).toString(`hex`);
};

User.methods.validPassword = function(password) { 
  var hash = crypto.pbkdf2Sync(password,  
  this.salt, 1000, 64, `sha512`).toString(`hex`); 
  return this.hash === hash; 
}; 

module.exports = mongoose.model('User', User)
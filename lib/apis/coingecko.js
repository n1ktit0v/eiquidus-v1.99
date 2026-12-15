var request = require('postman-request');
var base_url = 'https://api.coingecko.com/api/v3/';
// coingecko api requires a descriptive User-Agent header on all requests
var req_headers = { 'User-Agent': 'eiquidus-explorer/1.103.0 (https://github.com/n1ktit0v/eiquidus)', 'Accept': 'application/json' };

function get_coin_list(cb) {
  request({ uri: base_url + 'coins/list?include_platform=false', json: true, headers: req_headers }, function (error, response, body) {
    if (error)
      return cb(error, []);
    else
      return cb(null, body);
  });
}

function get_usd_value(id, cb) {
  request({ uri: base_url + 'simple/price?ids=' + id + '&vs_currencies=usd', json: true, headers: req_headers }, function (error, response, body) {
    if (error)
      return cb(error, 0);
    else
      return cb(null, body[id].usd);
  });
}

module.exports = {
  get_coin_data: function (cb) {
    var error = null;

    get_coin_list(function (err, coin_list) {
      if (err)
        error = err;

      return cb(error, coin_list);
    });
  },
  get_data: function (id, cb) {
    var error = null;

    get_usd_value(id, function (err, last_usd) {
      if (err)
        error = err;

      return cb(error, last_usd);
    });
  }
};
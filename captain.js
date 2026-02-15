(function (global) {

  const Captain = {

    sum: function(a, b) {
      return a + b;
    },

    multiply: function(a, b) {
      return a * b;
    },

    capitalize: function(str) {
      return str.charAt(0).toUpperCase() + str.slice(1);
    }

  };

  // Browser
  if (typeof window !== "undefined") {
    global.Captain = Captain;
  }

  // Node
  if (typeof module !== "undefined" && module.exports) {
    module.exports = Captain;
  }

})(typeof window !== "undefined" ? window : global);

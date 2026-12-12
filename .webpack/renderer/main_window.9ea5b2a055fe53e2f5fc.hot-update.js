/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
self["webpackHotUpdatescreenby"]("main_window",{

/***/ "./src/web/clock.js"
/*!**************************!*\
  !*** ./src/web/clock.js ***!
  \**************************/
() {

eval("{const timeElement = document.querySelector(\"#time\");\n\nfunction updateTimeElement() {\n  /** @type {Date} */\n  const now = new Date()\n  timeElement.textContent = `${now.getHours()}:${now.getMinutes()}`;\n  requestAnimationFrame(updateTimeElement);\n}\n\nrequestAnimationFrame(updateTimeElement);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvd2ViL2Nsb2NrLmpzIiwibWFwcGluZ3MiOiJBQUFBOztBQUVBO0FBQ0EsYUFBYSxNQUFNO0FBQ25CO0FBQ0EsK0JBQStCLGVBQWUsR0FBRyxpQkFBaUI7QUFDbEU7QUFDQTs7QUFFQSIsInNvdXJjZXMiOlsid2VicGFjazovL3NjcmVlbmJ5Ly4vc3JjL3dlYi9jbG9jay5qcz9jNzA3Il0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IHRpbWVFbGVtZW50ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN0aW1lXCIpO1xuXG5mdW5jdGlvbiB1cGRhdGVUaW1lRWxlbWVudCgpIHtcbiAgLyoqIEB0eXBlIHtEYXRlfSAqL1xuICBjb25zdCBub3cgPSBuZXcgRGF0ZSgpXG4gIHRpbWVFbGVtZW50LnRleHRDb250ZW50ID0gYCR7bm93LmdldEhvdXJzKCl9OiR7bm93LmdldE1pbnV0ZXMoKX1gO1xuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodXBkYXRlVGltZUVsZW1lbnQpO1xufVxuXG5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUodXBkYXRlVGltZUVsZW1lbnQpOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/web/clock.js\n\n}");

/***/ }

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ /* webpack/runtime/getFullHash */
/******/ __webpack_require__.h = () => ("a81bbd5db0376ea75b0d");
/******/ 
/******/ }
);
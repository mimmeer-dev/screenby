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

eval("{const timeElement = document.querySelector(\"#_time\");\n\nfunction updateTimeElement() {\n  /** @type {Date} */\n  const now = new Date()\n  timeElement.textContent = `${now.getHours()}:${now.getMinutes()}`;\n  requestAnimationFrame(updateTimeElement);\n}\n\nrequestAnimationFrame(updateTimeElement);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvd2ViL2Nsb2NrLmpzIiwibWFwcGluZ3MiOiJBQUFBOztBQUVBO0FBQ0EsYUFBYSxNQUFNO0FBQ25CO0FBQ0EsK0JBQStCLGVBQWUsR0FBRyxpQkFBaUI7QUFDbEU7QUFDQTs7QUFFQSIsInNvdXJjZXMiOlsid2VicGFjazovL3NjcmVlbmJ5Ly4vc3JjL3dlYi9jbG9jay5qcz9jNzA3Il0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IHRpbWVFbGVtZW50ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNfdGltZVwiKTtcblxuZnVuY3Rpb24gdXBkYXRlVGltZUVsZW1lbnQoKSB7XG4gIC8qKiBAdHlwZSB7RGF0ZX0gKi9cbiAgY29uc3Qgbm93ID0gbmV3IERhdGUoKVxuICB0aW1lRWxlbWVudC50ZXh0Q29udGVudCA9IGAke25vdy5nZXRIb3VycygpfToke25vdy5nZXRNaW51dGVzKCl9YDtcbiAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHVwZGF0ZVRpbWVFbGVtZW50KTtcbn1cblxucmVxdWVzdEFuaW1hdGlvbkZyYW1lKHVwZGF0ZVRpbWVFbGVtZW50KTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/web/clock.js\n\n}");

/***/ }

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ /* webpack/runtime/getFullHash */
/******/ __webpack_require__.h = () => ("0307fb01ada0a352d951");
/******/ 
/******/ }
);
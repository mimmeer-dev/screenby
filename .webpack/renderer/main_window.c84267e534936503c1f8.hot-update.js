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

eval("{const timeElement = document.querySelector(\"#time\");\n\nfunction updateTimeElement() {\n  /** @type {Date} */\n  const now = Date(Date.now())\n  timeElement.textContent = `${now.getHours()} : ${now.getMinutes()}`;\n  requestAnimationFrame(updateTimeElement);\n}\n\nrequestAnimationFrame(updateTimeElement);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvd2ViL2Nsb2NrLmpzIiwibWFwcGluZ3MiOiJBQUFBOztBQUVBO0FBQ0EsYUFBYSxNQUFNO0FBQ25CO0FBQ0EsK0JBQStCLGdCQUFnQixJQUFJLGlCQUFpQjtBQUNwRTtBQUNBOztBQUVBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vc2NyZWVuYnkvLi9zcmMvd2ViL2Nsb2NrLmpzP2M3MDciXSwic291cmNlc0NvbnRlbnQiOlsiY29uc3QgdGltZUVsZW1lbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI3RpbWVcIik7XG5cbmZ1bmN0aW9uIHVwZGF0ZVRpbWVFbGVtZW50KCkge1xuICAvKiogQHR5cGUge0RhdGV9ICovXG4gIGNvbnN0IG5vdyA9IERhdGUoRGF0ZS5ub3coKSlcbiAgdGltZUVsZW1lbnQudGV4dENvbnRlbnQgPSBgJHtub3cuZ2V0SG91cnMoKX0gOiAke25vdy5nZXRNaW51dGVzKCl9YDtcbiAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHVwZGF0ZVRpbWVFbGVtZW50KTtcbn1cblxucmVxdWVzdEFuaW1hdGlvbkZyYW1lKHVwZGF0ZVRpbWVFbGVtZW50KTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/web/clock.js\n\n}");

/***/ }

},
/******/ function(__webpack_require__) { // webpackRuntimeModules
/******/ /* webpack/runtime/getFullHash */
/******/ __webpack_require__.h = () => ("059ccd24486b1b655c62");
/******/ 
/******/ }
);
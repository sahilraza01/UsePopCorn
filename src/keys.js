// export function useKey(key, action) {
//   useEffect(
//     function () {
//       function callback(e) {
//         if (document.activeElement === elment.current) return;
//         if (e.code.toLocaleLowerCase() === "key".toLocaleLowerCase()) {
//           elment.current.focus();
//           setQuery("");
//         }
//       }
//       document.addEventListener("keydown", callback);
//       return () => document.addEventListener("keydown", callback);
//     },
//     [key, action]
//   );
// }

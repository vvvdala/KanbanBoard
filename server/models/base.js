// import { Model } from "objection";

// function capitalize(str) {
//   return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
// }

// function toPascal(str) {
//   return str.split("_").map(capitalize).join("_");
// }

// function toSnake(str) {
//   return str
//     .split("_")
//     .map((s) => s.toLowerCase())
//     .join("_");
// }

// class BaseModel extends Model {
//   static get columnNameMappers() {
//     return {
//       parse(obj) {
//         const result = {};
//         for (const key in obj) {
//           result[toSnake(key)] = obj[key];
//         }
//         return result;
//       },
//       format(obj) {
//         const result = {};
//         for (const key in obj) {
//           result[toPascal(key)] = obj[key];
//         }
//         return result;
//       },
//     };
//   }
// }

// export default BaseModel;
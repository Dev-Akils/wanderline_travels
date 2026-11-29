
// import crypto from "crypto";

// export function same(a, b) {
//   const hash = (value) =>
//     crypto.createHash("sha256")
//       .update(String(value))
//       .digest();

//   return crypto.timingSafeEqual(hash(a), hash(b));
// }


import crypto from "crypto";

export function same(a, b) {
  const hash = (value) =>
    crypto.createHash("sha256")
      .update(String(value))
      .digest();

  return crypto.timingSafeEqual(hash(a), hash(b));
}
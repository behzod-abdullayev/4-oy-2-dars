// 1-masala
// https://leetcode.com/problems/sort-array-by-parity-ii/

// function sortArrayByParityII (nums) {
//     let i = 0;
//     let j = 1;
//     const n = nums.length;

//     while (i < n && j < n) {
//         if (nums[i] % 2 === 1) {
//             while (j < n && nums[j] % 2 === 1) {
//                 j += 2;
//             }
//             if (j < n) {
//                 let temp = nums[i];
//                 nums[i] = nums[j];
//                 nums[j] = temp;
//             }
//         }
//         i += 2;
//     }
//     return nums;
// };
// console.log(sortArrayByParityII([4, 2, 5, 7]));

// 2-masala (leetcode)
// https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/

// function findDisappearedNumbers (nums) {
//     for (let num of nums) {
//         let res1 = Math.abs(num) - 1;
//         nums[res1] = -Math.abs(nums[res1]);
//     }

//     let result = [];
//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i] > 0) {
//              result.push(i + 1);
//         }
//     }
//     return result;
// };
// console.log(findDisappearedNumbers([4,3,2,7,8,2,3,1]));

// 3-masala (leetcode)
// https://leetcode.com/problems/next-greater-element-i/

// function nextGreaterElement(nums1, nums2) {
//     let result = [];
//     for (let i = 0; i < nums1.length; i++) {
//         let current = nums1[i];
//         let index = -1;
//         for (let j = 0; j < nums2.length; j++) {
//             if (nums2[j] === current) {
//                 index = j;
//                 break;
//             }
//         }
//         let found = -1;
//         for (let k = index + 1; k < nums2.length; k++) {
//             if (nums2[k] > current) {
//                 found = nums2[k];
//                 break;
//             }
//         }

//         result.push(found);
//     }

//     return result;
// }
// console.log(nextGreaterElement([4,1,2], [1,3,4,2]))

// 4-masala (leetcode)
// https://leetcode.com/problems/reverse-integer/

// function reverse(x) {
//   let res1;
//   if (x < 0) {
//     res1 = -1;
//   } else {
//     res1 = 1;
//   }

//   let num = Number(String(Math.abs(x)).split("").reverse().join(""));
//   num *= res1;
//   if (num < -(2 ** 31) || num > 2 ** 31 - 1) {
//     return 0
//   }
//   return num;
// }
// console.log(reverse(-123));

// 5-masala
// https://leetcode.com/problems/divide-two-integers/ 

// function divide(dividend, divisor) {
//   let result = dividend / divisor;
//   if (result > 0) {
//     result = Math.floor(result);
//   } else {
//     result = Math.ceil(result);
//   }
//   const max = 2 ** 31 - 1;
//   const min = -(2 ** 31);
//   if (result > max) {
//     return max;
//   }
//   if (result < min) {
//     return min;
//   }

//   return result;
// }

// console.log(divide(10, 3));

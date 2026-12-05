// # Intuition
// Start from end of array and check both elements and insert in the nums1

// # Approach
// Two Pointers used to track, start from m+n-1 and loop through i>=0

// # Complexity
// ## Time complexity: O(m + n) because each element from nums1 and nums2 is considered exactly once in the reverse merge loop.

// ## Space complexity: O(1) extra space beyond the input array, since the merge is done in-place in nums1.

// # Code
/**
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */
var merge = function (nums1, m, nums2, n) {
  let p1 = m - 1;
  let p2 = n - 1;

  for (let i = m + n - 1; i >= 0; i--) {
    if (p2 < 0) {
      break;
    }
    if (p1 >= 0 && nums1[p1] > nums2[p2]) {
      nums1[i] = nums1[p1];
      p1--;
    } else {
      nums1[i] = nums2[p2];
      p2--;
    }
  }
};

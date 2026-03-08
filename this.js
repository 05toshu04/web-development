// Example 1:

// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].



let nums = [2, 7, 11, 15];
let target=18;

let sum=0;


for (let i= 0; i< nums.length;i++) {
    sum=0
    for (let j= i+1; j< nums.length;j++) {       
        sum = nums[i] + nums[j];
        if (sum === target) {
            console.log([i, j]);
            break;
        }
    }
}





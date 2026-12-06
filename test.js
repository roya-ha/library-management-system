import {getMemberStatistics} from '../services/memberService';

//run the member statistics report
const result = getMemberStatistics();

//display the result
console.log("Member Statistics:");
console.log(result);
import {sum} from '../sum'
//test("dedscription", "call back function")



test("sum function should calculate the sum of two functions ",()=>{
    const result = sum(4,8);

    //asertion
    expect(result).toBe(12)

})
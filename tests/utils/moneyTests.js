import { formatCurrency } from "../../scripts/utils/money.js";

describe('test suite :formatCurrency',()=>{
  it('2095',()=>{
   expect(formatCurrency(2095)).toEqual('20.95');
    
  });

  it('0',()=>{
   expect(formatCurrency(0)).toEqual('0.00');
    
  });

  it('2000.5',()=>{
   expect(formatCurrency(2000.5)).toEqual('20.01');
    
  });

  it('2000.4',()=>{
   expect(formatCurrency(2000.4)).toEqual('20.00');
    
  });
  
});

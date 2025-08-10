export interface MedicineReq{
    medicineName:string,
          category:number,
          manufacturer:string,
          batchNumber:string,
          expiryDate:Date|string,
          quantity:number,
          price:number,
          notes:string
}
import { AppDataSource } from "../data-source";
import { Customer } from "../entities/Customer";

AppDataSource

class ListCustomerService {
    async execute(){
        const customerRepository = AppDataSource.getMongoRepository(Customer);
        
        const customers = await customerRepository.find();

        return customers;
    }
}

export {ListCustomerService};
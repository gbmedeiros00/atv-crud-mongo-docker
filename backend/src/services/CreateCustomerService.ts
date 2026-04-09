import { AppDataSource } from "../data-source"
import { Customer } from "../entities/Customer";

export default interface CreateCustomerProps {
    name: string,
    email: string
}

class CreateCustomerService {
    async execute({name, email}: CreateCustomerProps){
        if(!name || !email){
            throw new Error("Preencha todos os campos!")
        }

        const customerRepository = AppDataSource.getMongoRepository(Customer);

        const customer = await customerRepository.create({
                name,
                email
        })

        await customerRepository.save(customer);

        return customer
    }
}

export {CreateCustomerService};
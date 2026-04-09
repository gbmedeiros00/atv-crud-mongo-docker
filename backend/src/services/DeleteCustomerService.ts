import { AppDataSource } from "../data-source";
import { Customer } from "../entities/Customer";

interface DeleteCustomerProps {
    email: string
}

export default class DeleteCustomerService {
    async execute ({email}: DeleteCustomerProps){
        if (!email){
            throw new Error("Preencha todos os campos!")
        }
        const customerRepository = AppDataSource.getMongoRepository(Customer);
        
        const customer = await customerRepository.deleteOne({email});

        if (customer.deletedCount == 0){
            throw new Error("Usuário não encontrado, tente novamente")
        }

        return { message: "Cliente removido!"}
    }
}
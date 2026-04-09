import { AppDataSource } from "../data-source";
import { Customer } from "../entities/Customer";

interface UpdateCustomerProps {
    email: string;
    newName?: string;
}

export default class UpdateCustomerService {
    async execute({ email, newName }: UpdateCustomerProps) {
        if (!email) {
            throw new Error("O e-mail é necessário para localizar o cliente.");
        }

        const repo = AppDataSource.getMongoRepository(Customer);

        const result = await repo.update({ email }, { name: newName });

        if (result.affected === 0) {
            throw new Error("Cliente não encontrado para atualização.");
        }

        return { message: "Cliente atualizado com sucesso!" };
    }
}
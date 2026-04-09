import { FastifyRequest, FastifyReply } from "fastify";
import { CreateCustomerService } from "../services/CreateCustomerService";

class CreateCustomerController {
    async handle(request: FastifyRequest, reply: FastifyReply){
        const {name, email} = request.body as {name: string, email: string};
        console.log(name);
        console.log(email);

        const customerService = new CreateCustomerService();

        try {
            const customer = await customerService.execute({ name, email });

            return reply.send(customer);

        } catch (error: any) {
            
            return reply.status(400).send({ error: error.message });

        }
    }
}

export {CreateCustomerController};
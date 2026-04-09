import { FastifyReply, FastifyRequest } from "fastify";
import deleteCustomerService from "../services/DeleteCustomerService";
import DeleteCustomerService from "../services/DeleteCustomerService";

export default class DeleteCustomerController {
    async handle(request: FastifyRequest, reply: FastifyReply) {
        
        const email = request.body as {email: string}
    
        const deleteCustomerService = new DeleteCustomerService();

        try {
            const customer = await deleteCustomerService.execute(email);

            return reply.send(customer);
        } catch (error: any) {

            return reply.status(400).send({error: error.message})

        }
    }
}
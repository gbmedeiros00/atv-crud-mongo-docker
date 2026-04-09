import { FastifyReply, FastifyRequest } from "fastify";
import UpdateCustomerService from "../services/UpdateCustomerService";

export default class UpdateCustomerController {
    async handle(request: FastifyRequest, reply: FastifyReply) {
        
        const {email, newName} = request.body as {email: string, newName: string}
    
        const updateCustomerService = new UpdateCustomerService();

        try {
            const customer = await updateCustomerService.execute({email, newName});

            return reply.send(customer);
        } catch (error: any) {

            return reply.status(400).send({error: error.message})

        }
    }
}
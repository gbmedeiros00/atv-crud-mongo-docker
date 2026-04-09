import {FastifyInstance, FastifyPluginOptions, FastifyRequest, FastifyReply} from 'fastify';
import ListCustomerController from './controllers/ListCustomerController';
import DeleteCustomerController from './controllers/DeleteCustomerController';
import UpdateCustomerController from './controllers/UpdateCustomerController';
import { CreateCustomerController } from './controllers/CreateCustomerController';

export async function routes(fastify: FastifyInstance, options: FastifyPluginOptions){

    fastify.post("/create-customer", async (request: FastifyRequest, reply: FastifyReply) => {
        return new CreateCustomerController().handle(request,reply)
    })
    fastify.get("/list-customer", async (request: FastifyRequest, reply: FastifyReply) => {
        return new ListCustomerController().handle(request,reply)
    })
    fastify.delete("/delete-customer", async (request: FastifyRequest, reply: FastifyReply) => {
        return new DeleteCustomerController().handle(request,reply)
    })
    fastify.put("/update-customer", async (request: FastifyRequest, reply: FastifyReply) => {
        return new UpdateCustomerController().handle(request,reply)
    })
}
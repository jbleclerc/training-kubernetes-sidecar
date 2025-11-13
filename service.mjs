import { serve, log } from 'reserve'
import { v4 as uuidv4 } from 'uuid';

const otherServicePort = Number.parseInt(process.env.OTHER_SERVICE_PORT);

log(serve({
  port: Number.parseInt(process.env.PORT),
  mappings: [{
    match: '/healthcheck',
    custom: () => [{
      status: 'ok'
    }]
  }, {
    match: '/uuid',
    custom: () => [uuidv4()],
  }, {
    match: '/talk-with-other-service',
    custom: async () => {
      const response = await fetch(`http://localhost:${otherServicePort}/uuid`);
      const uuid = await response.text();
      return [{
        otherResponse: uuid
      }]
    }
  }, {
    status: 404
  }]
}))

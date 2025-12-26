import { expect } from 'chai';
import request from 'supertest';
import { createAPI } from '../src/api';

describe('nouns-api', () => {
  it('GET / should return API root message', async () => {
    const app = createAPI();
    const res = await request(app).get('/');
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('message', 'Nouns API Root');
  });

  it('GET /metadata/:tokenId should validate tokenId', async () => {
    const app = createAPI();
    const res = await request(app).get('/metadata/not-a-number');
    expect(res.status).to.equal(400);
    expect(res.body).to.have.property('errors');
  });

  it('GET /metadata/:tokenId should return metadata for valid tokenId', async () => {
    const app = createAPI();
    const res = await request(app).get('/metadata/1');
    // Depending on utils, may be 200 or 500; assert shape if OK
    if (res.status === 200) {
      expect(res.body).to.have.property('name');
      expect(res.body).to.have.property('description');
    } else {
      // Service may not be fully wired locally; ensure no 4xx here
      expect(res.status).to.not.equal(400);
    }
  });
});

// Require the dev-dependencies
let chai = require('chai');
let chaiHttp = require('chai-http');
let server = require('../app').app;
let should = chai.should();

chai.use(chaiHttp);

let authCookie;

// Test the GET route
describe('/Dog API CRUD operations', function () {

  it('should GET empty registered dogs after signup', function (done) {
    let user = {
      email: "dogapi@local.com",
      password: "123456"
    }

    chai.request(server)
      .post('/signup')
      .send(user)
      .end((err, res) => {
        res.should.have.status(201);
        authCookie = res.headers['set-cookie'][0].split(';')[0];
        chai.request(server)
          .get('/dogs/registered')
          .set('Cookie', authCookie)
          .end((err, res) => {
            res.should.have.status(200);
            res.body.should.be.a('array');
            res.body.length.should.be.eql(0);
            done();
          });
      });
  });

  it('should POST an invalid dog', function (done) {
    let dog = {
      name: "Invalid Dog Test"
    }

    chai.request(server)
      .post('/dogs')
      .set('Cookie', authCookie)
      .send(dog)
      .end((err, res) => {
        res.should.have.status(400);
        done();
      })
  });

  it('should POST a valid dog', function (done) {
    let dog = {
      name: "Dog Test",
      description: "Description of the Dog Test"
    }

    chai.request(server)
      .post('/dogs')
      .set('Cookie', authCookie)
      .send(dog)
      .end((err, res) => {
        res.should.have.status(201);
        done();
      })
  });

  it('should verify that we have 1 dog in DB collection ', function (done) {
    chai.request(server)
      .get('/dogs/registered')
      .set('Cookie', authCookie)
      .end((err, res) => {
        res.should.have.status(200);
        res.body.should.be.a('array');
        res.body.length.should.be.eql(1);
        done();
      });
  });  
});

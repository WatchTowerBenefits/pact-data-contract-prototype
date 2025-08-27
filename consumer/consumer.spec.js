let chai, expect;

before(async () => {
  chai = await import("chai");
  expect = chai.expect;
  const chaiAsPromised = await import("chai-as-promised");
  chai.use(chaiAsPromised.default);
});

// We need Pact in order to use it in our test
const { provider } = require("../pact");
const { eachLike } = require("@pact-foundation/pact").MatchersV3;

// Import opportunities client
const request = require("superagent");
const hostname = "127.0.0.1";

const fetchOpportunities = () => {
  return request
    .get(
      `http://${hostname}:${process.env.API_PORT}/dashboard/my-opportunities/1/opportunity_status/desc`
    )
    .set("Content-Type", "application/json")
    .set("X-API-AUTHTOKEN", "57n2BqPfP-I8WmiYSooa8Q")
    .then(
      (res) => {
        return res.body;
      },
      (err) => {
        console.log(err);
        throw new Error(`Error from response: ${err.body}`);
      }
    );
};

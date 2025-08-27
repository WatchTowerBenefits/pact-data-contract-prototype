let chai, expect;

before(async () => {
  chai = await import("chai");
  expect = chai.expect;
  const chaiAsPromised = await import("chai-as-promised");
  chai.use(chaiAsPromised.default);
});

const { provider } = require("../pact");
const { eachLike } = require("@pact-foundation/pact").MatchersV3;
const { fetchOpportunities } = require("./opportunitiesClient");

describe("Pact with Opportunities API", () => {
  describe("given there are opportunities", () => {
    const projectProperties = {
      project_id: 587,
      project_type: "Projects::RfpPlacementEvent",
      employer_name: "Weigel Broadcasting, Co. ",
      employer_total_lives: 450,
      document_id: 3793,
      opportunity_status: "submitted",
      opportunity_type: "rfp",
      carrier_opportunity_quote_statuses: eachLike("Closed"),
      project_state: "rfp_completed",
      project_due_date: "2018-10-31",
      project_release_date: null,
      project_effective_date: "2019-01-01",
      project_created_at: "2019-01-01T15:27:32.326Z",
      broker_id: 7,
      broker_name: "Brown & Brown (Illinois) - Non-Medical GA",
      employer_id: 499,
    };

    const metaDataProperties = {
      current_page: 1,
      per_page: 20,
      total_pages: 16,
      total_record_count: 312,
      offset_value: 0,
    };

    describe("when a call to the opportunities API is made", () => {
      before(() => {
        provider
          .given("there are opportunities")
          .uponReceiving("a request for opportunities")
          .withRequest({
            method: "GET",
            path: "/dashboard/my-opportunities/1/opportunity_status/desc",
            headers: {
              "Content-Type": "application/json",
              "X-API-AUTHTOKEN": "57n2BqPfP-I8WmiYSooa8Q",
            },
          })
          .willRespondWith({
            body: {
              projects: eachLike(projectProperties),
              meta_data: metaDataProperties,
            },
            status: 200,
            headers: {
              "Content-Type": "application/json; charset=utf-8",
            },
          });
      });

      it("will receive the list of current opportunities", () => {
        return provider.executeTest((mockserver) => {
          process.env.API_PORT = mockserver.port;
          return expect(fetchOpportunities()).to.eventually.have.property(
            "projects"
          );
        });
      });
    });
  });
});

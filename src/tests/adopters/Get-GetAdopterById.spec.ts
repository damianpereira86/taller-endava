import { AdopterService } from "../../models/services/AdopterService.js";
import { CreateAdopterModel } from "../../models/requests/CreateAdopterModel.js";
import { AdopterModel } from "../../models/responses/AdopterModel.js";
import "chai/register-should.js";

describe("Get Adopter By ID", () => {
  const adopterService = new AdopterService();
  let adopterId: number;
  let createdAdopter: CreateAdopterModel;

  before(async () => {
    // Generate random adopter data
    const randomPhone = Math.floor(Math.random() * 9000000000) + 1000000000;
    createdAdopter = {
      name: "John",
      lastName: "Doe",
      dateOfBirth: "1990-05-15T00:00:00Z",
      phone: randomPhone.toString(),
      address: "123 Cat Street, Whiskersville",
    };

    // Create adopter for testing
    const createResponse = await adopterService.addAdopter<AdopterModel>(createdAdopter);
    adopterId = createResponse.data?.id as number;
  });

  it("@Smoke - Get Adopter By ID successfully - 200", async () => {
    const response = await adopterService.getAdopterById<AdopterModel>(adopterId);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.equal(adopterId);
    response.data?.name?.should.equal(createdAdopter.name);
    response.data?.lastName?.should.equal(createdAdopter.lastName);
    response.data?.dateOfBirth?.should.equal(createdAdopter.dateOfBirth);
    response.data?.address?.should.equal(createdAdopter.address);
  });

  it("@Regression - Get Adopter By ID - Verify response time < 1000 ms", async () => {
    const response = await adopterService.getAdopterById<AdopterModel>(adopterId);
    response.responseTime.should.be.lessThan(1000);
  });

  it("@Regression - Get Adopter By ID - Verify all required fields present", async () => {
    const response = await adopterService.getAdopterById<AdopterModel>(adopterId);

    response.status.should.equal(200);
    response.data?.id?.should.be.a("number");
    response.data?.name?.should.be.a("string");
    response.data?.lastName?.should.be.a("string");
    response.data?.dateOfBirth?.should.be.a("string");
    response.data?.address?.should.be.a("string");
  });

  it("@Regression - Get Non-existent Adopter - 404", async () => {
    const nonExistentId = 999999999;
    const response = await adopterService.getAdopterById<AdopterModel>(nonExistentId);

    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Get Adopter with includeCats parameter - 200", async () => {
    const response = await adopterService.getAdopterById<AdopterModel>(adopterId, true);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.equal(adopterId);
    response.data?.name?.should.equal(createdAdopter.name);
    response.data?.lastName?.should.equal(createdAdopter.lastName);
  });

  it("@Regression - Get Adopter with includeCats false parameter - 200", async () => {
    const response = await adopterService.getAdopterById<AdopterModel>(adopterId, false);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.equal(adopterId);
  });

  it("@Regression - Get Adopter By ID - Verify response structure", async () => {
    const response = await adopterService.getAdopterById<AdopterModel>(adopterId);

    response.status.should.equal(200);
    response.data?.should.be.an("object");
    response.data?.should.have.property("id");
    response.data?.should.have.property("name");
    response.data?.should.have.property("lastName");
    response.data?.should.have.property("dateOfBirth");
    response.data?.should.have.property("address");
  });

  after(async () => {
    // Clean up: delete the created adopter
    if (adopterId) {
      await adopterService.deleteAdopter(adopterId);
    }
  });
});

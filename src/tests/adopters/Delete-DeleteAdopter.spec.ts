import { AdopterService } from "../../models/services/AdopterService.js";
import { CreateAdopterModel } from "../../models/requests/CreateAdopterModel.js";
import { AdopterModel } from "../../models/responses/AdopterModel.js";
import "chai/register-should.js";

describe.only("Delete Adopter", () => {
  const adopterService = new AdopterService();
  let adopterId: number;
  let secondAdopterId: number;

  before(async () => {
    const adopter: CreateAdopterModel = {
      name: "John",
      lastName: "Doe",
      dateOfBirth: "1990-05-15",
      phone: "5551234456",
      address: "123 Main St, Springfield, IL 62701",
    };

    const createResponse = await adopterService.addAdopter<AdopterModel>(adopter);
    adopterId = createResponse.data.id!;

    const secondAdopter: CreateAdopterModel = {
      name: "Jane",
      lastName: "Smith",
      dateOfBirth: "1985-03-20",
      phone: "5559876543",
      address: "456 Oak Ave, Springfield, IL 62702",
    };

    const secondCreateResponse = await adopterService.addAdopter<AdopterModel>(secondAdopter);
    secondAdopterId = secondCreateResponse.data.id!;
  });

  it("@Smoke - Delete Adopter successfully - 204", async () => {
    const response = await adopterService.deleteAdopter<null>(adopterId);
    response.status.should.equal(204);
  });

  it("@Regression - Delete Adopter successfully - Response time < 1000 ms", async () => {
    const adopter: CreateAdopterModel = {
      name: "Michael",
      lastName: "Johnson",
      dateOfBirth: "1992-07-10",
      phone: "5551112222",
      address: "789 Pine Rd, Springfield, IL 62703",
    };

    const createResponse = await adopterService.addAdopter<AdopterModel>(adopter);
    const tempAdopterId = createResponse.data.id!;

    const response = await adopterService.deleteAdopter<null>(tempAdopterId);
    response.responseTime.should.be.lessThan(1000);
  });

  it("@Regression - Delete Non-existent Adopter - 404", async () => {
    const nonExistentId = 999999999;
    const response = await adopterService.deleteAdopter<null>(nonExistentId);
    response.status.should.equal(404);
  });

  it("@Regression - Delete Adopter with Adoption History - 400", async () => {
    const response = await adopterService.deleteAdopter<null>(secondAdopterId);
    response.status.should.equal(400);
  });

  it("@Regression - Delete Adopter with Invalid ID Format - 404", async () => {
    const response = await adopterService.deleteAdopter<null>(0);
    response.status.should.equal(404);
  });
});

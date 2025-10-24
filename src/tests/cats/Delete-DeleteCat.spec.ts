import { CatService } from "../../models/services/CatService.js";
import { CatWithoutIDModel } from "../../models/requests/CatWithoutIDModel.js";
import { CatModel } from "../../models/responses/CatModel.js";
import "chai/register-should.js";

describe("Delete Cat", () => {
  const catService = new CatService();
  let catId: number;
  let catIdForNotFound: number;

  before(async () => {
    const catToCreate: CatWithoutIDModel = {
      name: `TestCat_${Math.random().toString(36).substring(2, 9)}`,
      age: 3,
      breed: "Persian",
      dateJoined: "2024-01-15",
      vaccinated: true,
      temperament: ["friendly", "playful"],
      staffInCharge: "John Doe",
      isAdopted: false,
      adopterId: undefined,
    };

    const createResponse = await catService.addCat<CatModel>(catToCreate);
    catId = createResponse.data?.id || 0;
    catIdForNotFound = 999999999;
  });

  it("@Smoke - Delete Cat successfully - 204", async () => {
    const response = await catService.deleteCat<null>(catId);
    response.status.should.equal(204);
  });

  it("@Regression - Delete Cat successfully - Response time < 1000 ms", async () => {
    const catToCreate: CatWithoutIDModel = {
      name: `TestCat_${Math.random().toString(36).substring(2, 9)}`,
      age: 5,
      breed: "Siamese",
      dateJoined: "2024-02-20",
      vaccinated: false,
      temperament: ["calm"],
      staffInCharge: "Jane Smith",
      isAdopted: false,
      adopterId: undefined,
    };

    const createResponse = await catService.addCat<CatModel>(catToCreate);
    const tempCatId = createResponse.data?.id || 0;

    const response = await catService.deleteCat<null>(tempCatId);
    response.responseTime.should.be.lessThan(1000);
  });

  it("@Regression - Delete Non-existent Cat - 404", async () => {
    const response = await catService.deleteCat<null>(catIdForNotFound);
    response.status.should.equal(404);
  });

  it("@Regression - Delete Cat with Invalid ID Format - 404", async () => {
    const response = await catService.deleteCat<null>("invalid-id");
    response.status.should.equal(404);
  });

  it("@Regression - Delete Cat with Negative ID - 404", async () => {
    const response = await catService.deleteCat<null>(-1);
    response.status.should.equal(404);
  });
});

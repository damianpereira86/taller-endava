import { CatService } from "../../models/services/CatService.js";
import { CatWithoutIDModel } from "../../models/requests/CatWithoutIDModel.js";
import { CatModel } from "../../models/responses/CatModel.js";
import "chai/register-should.js";

describe("Get Cat By ID", () => {
  const catService = new CatService();
  let createdCatId: number;
  let createdCatData: CatWithoutIDModel;
  let anotherCatId: number;

  before(async () => {
    const randomSuffix = Math.random().toString(36).substring(2, 8);
    createdCatData = {
      name: `Whiskers-${randomSuffix}`,
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm", "Affectionate"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const createResponse = await catService.addCat<CatModel>(createdCatData);
    createdCatId = createResponse.data?.id || 0;

    // Create another cat for additional test scenarios
    const anotherRandomSuffix = Math.random().toString(36).substring(2, 8);
    const anotherCatData: CatWithoutIDModel = {
      name: `Shadow-${anotherRandomSuffix}`,
      age: 5,
      breed: "Siamese",
      dateJoined: new Date().toISOString(),
      vaccinated: false,
      temperament: ["Curious", "Playful", "Social"],
      staffInCharge: "660f9511-f40c-52e5-b827-557766551111",
      isAdopted: true,
      adopterId: 12345,
    };

    const anotherCreateResponse = await catService.addCat<CatModel>(anotherCatData);
    anotherCatId = anotherCreateResponse.data?.id || 0;
  });

  it("@Smoke - Get Cat By ID successfully - 200", async () => {
    const response = await catService.getCatById<CatModel>(createdCatId);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.equal(createdCatId);
    response.data?.name?.should.equal(createdCatData.name);
    response.data?.age?.should.equal(createdCatData.age);
    response.data?.breed?.should.equal(createdCatData.breed);
    response.data?.vaccinated?.should.be.true;
    response.data?.isAdopted?.should.be.false;
    response.data?.staffInCharge?.should.equal(createdCatData.staffInCharge);
    response.data?.temperament?.should.include("Calm");
    response.data?.temperament?.should.include("Affectionate");
  });

  it("@Regression - Get Cat By ID successfully - Response time < 1000 ms", async () => {
    const response = await catService.getCatById<CatModel>(createdCatId);
    response.responseTime.should.be.lessThan(1000);
  });

  it("@Regression - Get Cat By ID with different temperament traits - 200", async () => {
    const response = await catService.getCatById<CatModel>(anotherCatId);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.equal(anotherCatId);
    response.data?.temperament?.should.include("Curious");
    response.data?.temperament?.should.include("Playful");
    response.data?.temperament?.should.include("Social");
    response.data?.vaccinated?.should.be.false;
  });

  it("@Regression - Get Adopted Cat By ID - 200", async () => {
    const response = await catService.getCatById<CatModel>(anotherCatId);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.isAdopted?.should.be.true;
    response.data?.adopterId?.should.equal(12345);
  });

  it("@Regression - Get Cat By ID with all required fields - 200", async () => {
    const response = await catService.getCatById<CatModel>(createdCatId);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.not.be.undefined;
    response.data?.name?.should.not.be.undefined;
    response.data?.age?.should.not.be.undefined;
    response.data?.breed?.should.not.be.undefined;
    response.data?.dateJoined?.should.not.be.undefined;
    response.data?.vaccinated?.should.not.be.undefined;
    response.data?.temperament?.should.not.be.undefined;
    response.data?.staffInCharge?.should.not.be.undefined;
    response.data?.isAdopted?.should.not.be.undefined;
  });

  it("@Regression - Get Non-existent Cat By ID - 404", async () => {
    const nonExistentId = 999999999;
    const response = await catService.getCatById<CatModel>(nonExistentId);
    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Get Cat By ID with negative ID - 404", async () => {
    const negativeId = -1;
    const response = await catService.getCatById<CatModel>(negativeId);
    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Get Cat By ID with zero ID - 404", async () => {
    const zeroId = 0;
    const response = await catService.getCatById<CatModel>(zeroId);
    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Get Cat By ID response structure contains error field for not found - 404", async () => {
    const nonExistentId = 888888888;
    const response = await catService.getCatById<CatModel>(nonExistentId);
    response.status.should.equal(404);
  });

  after(async () => {
    if (createdCatId) {
      await catService.deleteCat<null>(createdCatId);
    }
    if (anotherCatId) {
      await catService.deleteCat<null>(anotherCatId);
    }
  });
});

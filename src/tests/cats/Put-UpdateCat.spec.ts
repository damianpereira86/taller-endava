import { CatService } from "../../models/services/CatService.js";
import { CatWithoutIDModel } from "../../models/requests/CatWithoutIDModel.js";
import { CatModel } from "../../models/responses/CatModel.js";
import "chai/register-should.js";

describe("Update Cat", () => {
  const catService = new CatService();
  let catId: number;
  let createdCat: CatModel;

  before(async () => {
    const newCat: CatWithoutIDModel = {
      name: "Mittens",
      age: 2,
      breed: "Siamese",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful", "Affectionate", "Social"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const createResponse = await catService.addCat<CatModel>(newCat);
    catId = createResponse.data?.id || 0;
    createdCat = createResponse.data || {};
  });

  it("@Smoke - Update Cat successfully - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Whiskers Updated",
      age: 4,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm", "Easygoing", "Independent"],
      staffInCharge: "660e8400-e29b-41d4-a716-446655440001",
      isAdopted: true,
      adopterId: 12345,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.equal(catId);
    response.data?.name?.should.equal(updatedCatData.name);
    response.data?.age?.should.equal(updatedCatData.age);
    response.data?.breed?.should.equal(updatedCatData.breed);
    response.data?.vaccinated?.should.be.true;
    response.data?.temperament?.should.deep.equal(updatedCatData.temperament);
    response.data?.staffInCharge?.should.equal(updatedCatData.staffInCharge);
    response.data?.isAdopted?.should.be.true;
    response.data?.adopterId?.should.equal(updatedCatData.adopterId);
  });

  it("@Regression - Update Cat with minimal changes - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Mittens Updated",
      age: 2,
      breed: "Siamese",
      dateJoined: createdCat.dateJoined || new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful", "Affectionate", "Social"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.name?.should.equal(updatedCatData.name);
    response.data?.age?.should.equal(updatedCatData.age);
  });

  it("@Regression - Update Cat with all properties changed - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Tiger",
      age: 7,
      breed: "Bengal",
      dateJoined: "2020-01-15T10:30:00Z",
      vaccinated: false,
      temperament: ["Curious", "Playful", "Dominant"],
      staffInCharge: "770e8400-e29b-41d4-a716-446655440002",
      isAdopted: true,
      adopterId: 99999,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.name?.should.equal(updatedCatData.name);
    response.data?.age?.should.equal(updatedCatData.age);
    response.data?.breed?.should.equal(updatedCatData.breed);
    response.data?.vaccinated?.should.be.false;
    response.data?.temperament?.should.deep.equal(updatedCatData.temperament);
    response.data?.staffInCharge?.should.equal(updatedCatData.staffInCharge);
    response.data?.isAdopted?.should.be.true;
    response.data?.adopterId?.should.equal(updatedCatData.adopterId);
  });

  it("@Regression - Update Cat response time < 1000 ms", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm", "Independent"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);
    response.responseTime?.should.be.lessThan(1000);
  });

  it("@Regression - Update Cat with single temperament trait - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Solo",
      age: 5,
      breed: "Maine Coon",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Independent"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.temperament?.should.have.lengthOf(1);
    response.data?.temperament?.should.deep.equal(["Independent"]);
  });

  it("@Regression - Update Cat with multiple temperament traits - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Multi",
      age: 1,
      breed: "British Shorthair",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful", "Affectionate", "Social", "Curious", "Calm"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.temperament?.should.have.lengthOf(5);
    response.data?.temperament?.should.include("Playful");
    response.data?.temperament?.should.include("Affectionate");
    response.data?.temperament?.should.include("Social");
    response.data?.temperament?.should.include("Curious");
    response.data?.temperament?.should.include("Calm");
  });

  it("@Regression - Update Cat adoption status from false to true - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Adopted Cat",
      age: 2,
      breed: "Siamese",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Affectionate"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: true,
      adopterId: 54321,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.isAdopted?.should.be.true;
    response.data?.adopterId?.should.equal(54321);
  });

  it("@Regression - Update Cat vaccination status from true to false - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Unvaccinated Cat",
      age: 2,
      breed: "Siamese",
      dateJoined: new Date().toISOString(),
      vaccinated: false,
      temperament: ["Shy"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.vaccinated?.should.be.false;
  });

  it("@Regression - Update Cat with different staff member - 200", async () => {
    const newStaffUUID = "880e8400-e29b-41d4-a716-446655440003";
    const updatedCatData: CatWithoutIDModel = {
      name: "New Staff Cat",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: newStaffUUID,
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.staffInCharge?.should.equal(newStaffUUID);
  });

  it("@Regression - Update Cat with old age value - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Old Cat",
      age: 15,
      breed: "Siamese",
      dateJoined: "2009-01-01T00:00:00Z",
      vaccinated: true,
      temperament: ["Calm", "Independent"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.age?.should.equal(15);
  });

  it("@Regression - Update Non-existent Cat - 404", async () => {
    const nonExistentCatId = 999999999;
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(nonExistentCatId, updatedCatData);

    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with missing required name field - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with missing required age field - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with missing required breed field - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with missing required dateJoined field - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with missing required vaccinated field - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with missing required temperament field - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with missing required staffInCharge field - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with missing required isAdopted field - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with invalid staff UUID format - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "invalid-uuid-format",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with invalid staff member UUID - 404", async () => {
    const invalidStaffUUID = "99999999-9999-9999-9999-999999999999";
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: invalidStaffUUID,
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with invalid adopter ID - 404", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: true,
      adopterId: 999999999,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with invalid temperament trait - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["InvalidTrait"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with negative age - 400", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: -5,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with very large age value - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Ancient Cat",
      age: 50,
      breed: "Siamese",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.age?.should.equal(50);
  });

  it("@Regression - Update Cat with numeric string in name - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Cat123",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.name?.should.equal("Cat123");
  });

  it("@Regression - Update Cat with special characters in name - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Cat-Whiskers@#",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.name?.should.equal("Cat-Whiskers@#");
  });

  it("@Regression - Update Cat with very long breed name - 200", async () => {
    const longBreedName = "A".repeat(500);
    const updatedCatData: CatWithoutIDModel = {
      name: "Test",
      age: 2,
      breed: longBreedName,
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.breed?.should.equal(longBreedName);
  });

  it("@Regression - Update Cat removing adoption status - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "Back to Shelter",
      age: 2,
      breed: "Siamese",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.isAdopted?.should.be.false;
  });

  it("@Regression - Update Cat preserves id in response - 200", async () => {
    const updatedCatData: CatWithoutIDModel = {
      name: "ID Test Cat",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.equal(catId);
    response.data?.id?.should.not.be.undefined;
  });

  it("@Regression - Update Cat with past dateJoined - 200", async () => {
    const pastDate = "2020-06-15T08:30:00Z";
    const updatedCatData: CatWithoutIDModel = {
      name: "Old Joiner",
      age: 4,
      breed: "Persian",
      dateJoined: pastDate,
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "550e8400-e29b-41d4-a716-446655440000",
      isAdopted: false,
    };

    const response = await catService.updateCat<CatModel>(catId, updatedCatData);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.dateJoined?.should.equal(pastDate);
  });
});

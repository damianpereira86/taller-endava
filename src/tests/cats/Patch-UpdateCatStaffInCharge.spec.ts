import { CatService } from "../../models/services/CatService.js";
import { CatWithoutIDModel } from "../../models/requests/CatWithoutIDModel.js";
import { CatPatchModel } from "../../models/requests/CatPatchModel.js";
import { CatModel } from "../../models/responses/CatModel.js";
import "chai/register-should.js";

interface ErrorResponse {
  error?: string;
}

describe("Patch Update Cat Staff In Charge", () => {
  const catService = new CatService();
  let catId: number;
  let createdCat: CatModel;
  const newStaffUUID = "550e8400-e29b-41d4-a716-446655440000";
  const originalStaffUUID = "123e4567-e89b-12d3-a456-426614174000";
  const adopterIdValid = 11111111;

  before(async () => {
    const catPayload: CatWithoutIDModel = {
      name: "Mittens",
      age: 5,
      breed: "Siamese",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful", "Affectionate", "Social"],
      staffInCharge: originalStaffUUID,
      isAdopted: false,
    };

    const createResponse = await catService.addCat<CatModel>(catPayload);
    catId = createResponse.data?.id || 0;
    createdCat = createResponse.data || {};
  });

  it("@Smoke - Update Cat Staff In Charge successfully - 200", async () => {
    const updatePayload: CatPatchModel = {
      staffInCharge: newStaffUUID,
    };

    const response = await catService.partialUpdateCat<CatModel>(catId, updatePayload);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.equal(catId);
    response.data?.name?.should.equal(createdCat.name);
    response.data?.age?.should.equal(createdCat.age);
    response.data?.breed?.should.equal(createdCat.breed);
    response.data?.vaccinated?.should.equal(createdCat.vaccinated);
    response.data?.isAdopted?.should.equal(createdCat.isAdopted);
    response.data?.staffInCharge?.should.equal(newStaffUUID);
    response.data?.temperament?.should.deep.equal(createdCat.temperament);
  });

  it("@Regression - Update Cat Staff In Charge - Response time < 1000 ms", async () => {
    const updatePayload: CatPatchModel = {
      staffInCharge: "660e8400-e29b-41d4-a716-446655440111",
    };

    const response = await catService.partialUpdateCat<CatModel>(catId, updatePayload);
    response.responseTime.should.be.lessThan(1000);
  });

  it("@Regression - Update Cat with Adopter ID successfully - 200", async () => {
    const catPayloadForAdoption: CatWithoutIDModel = {
      name: "Whiskers",
      age: 2,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm", "Affectionate"],
      staffInCharge: originalStaffUUID,
      isAdopted: false,
    };

    const createResponse = await catService.addCat<CatModel>(catPayloadForAdoption);
    const catIdForAdoption = createResponse.data?.id || 0;

    const adoptionPayload: CatPatchModel = {
      adopterId: adopterIdValid,
    };

    const response = await catService.partialUpdateCat<CatModel>(catIdForAdoption, adoptionPayload);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.id?.should.equal(catIdForAdoption);
    response.data?.adopterId?.should.equal(adopterIdValid);
    response.data?.isAdopted?.should.be.true;
  });

  it("@Regression - Update Cat with both Staff and Adopter ID - 200", async () => {
    const catPayloadMultipleFields: CatWithoutIDModel = {
      name: "Shadow",
      age: 4,
      breed: "Black Cat",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Independent", "Playful"],
      staffInCharge: originalStaffUUID,
      isAdopted: false,
    };

    const createResponse = await catService.addCat<CatModel>(catPayloadMultipleFields);
    const catIdMultiple = createResponse.data?.id || 0;

    const updatePayload: CatPatchModel = {
      staffInCharge: "770e8400-e29b-41d4-a716-446655440222",
      adopterId: adopterIdValid,
    };

    const response = await catService.partialUpdateCat<CatModel>(catIdMultiple, updatePayload);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.staffInCharge?.should.equal("770e8400-e29b-41d4-a716-446655440222");
    response.data?.adopterId?.should.equal(adopterIdValid);
  });

  it("@Regression - Update Non-existent Cat - 404", async () => {
    const nonExistentCatId = 999999999;
    const updatePayload: CatPatchModel = {
      staffInCharge: newStaffUUID,
    };

    const response = await catService.partialUpdateCat<ErrorResponse>(
      nonExistentCatId,
      updatePayload,
    );
    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with Invalid Staff UUID format - 400", async () => {
    const invalidStaffUUID = "not-a-valid-uuid";
    const updatePayload: CatPatchModel = {
      staffInCharge: invalidStaffUUID,
    };

    const response = await catService.partialUpdateCat<ErrorResponse>(catId, updatePayload);
    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with Non-existent Staff UUID - 404", async () => {
    const nonExistentStaffUUID = "ffffffff-ffff-ffff-ffff-ffffffffffff";
    const updatePayload: CatPatchModel = {
      staffInCharge: nonExistentStaffUUID,
    };

    const response = await catService.partialUpdateCat<ErrorResponse>(catId, updatePayload);
    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with Non-existent Adopter ID - 404", async () => {
    const nonExistentAdopterId = 999999999;
    const updatePayload: CatPatchModel = {
      adopterId: nonExistentAdopterId,
    };

    const response = await catService.partialUpdateCat<ErrorResponse>(catId, updatePayload);
    response.status.should.equal(404, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with Negative Adopter ID - 400", async () => {
    const invalidAdopterId = -1;
    const updatePayload: CatPatchModel = {
      adopterId: invalidAdopterId,
    };

    const response = await catService.partialUpdateCat<ErrorResponse>(catId, updatePayload);
    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with Empty Patch Payload - 400", async () => {
    const emptyPayload: CatPatchModel = {};

    const response = await catService.partialUpdateCat<ErrorResponse>(catId, emptyPayload);
    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with Invalid Cat ID format - 400", async () => {
    const invalidCatId = "not-a-number" as unknown as number;
    const updatePayload: CatPatchModel = {
      staffInCharge: newStaffUUID,
    };

    const response = await catService.partialUpdateCat<ErrorResponse>(invalidCatId, updatePayload);
    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with Null Staff UUID - 400", async () => {
    const updatePayload: CatPatchModel = {
      staffInCharge: null as unknown as string,
    };

    const response = await catService.partialUpdateCat<ErrorResponse>(catId, updatePayload);
    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat with Zero Adopter ID - 400", async () => {
    const updatePayload: CatPatchModel = {
      adopterId: 0,
    };

    const response = await catService.partialUpdateCat<ErrorResponse>(catId, updatePayload);
    response.status.should.equal(400, JSON.stringify(response.data));
  });

  it("@Regression - Update Cat preserves other fields during staff update", async () => {
    const catPayloadPreserveFields: CatWithoutIDModel = {
      name: "Luna",
      age: 3,
      breed: "Tabby",
      dateJoined: new Date().toISOString(),
      vaccinated: false,
      temperament: ["Curious", "Shy"],
      staffInCharge: originalStaffUUID,
      isAdopted: false,
    };

    const createResponse = await catService.addCat<CatModel>(catPayloadPreserveFields);
    const catIdPreserve = createResponse.data?.id || 0;
    const createdCatData = createResponse.data;

    const updatePayload: CatPatchModel = {
      staffInCharge: "880e8400-e29b-41d4-a716-446655440333",
    };

    const response = await catService.partialUpdateCat<CatModel>(catIdPreserve, updatePayload);

    response.status.should.equal(200, JSON.stringify(response.data));
    response.data?.name?.should.equal(createdCatData?.name);
    response.data?.age?.should.equal(createdCatData?.age);
    response.data?.breed?.should.equal(createdCatData?.breed);
    response.data?.vaccinated?.should.equal(createdCatData?.vaccinated);
    response.data?.temperament?.should.deep.equal(createdCatData?.temperament);
  });

  after(async () => {
    if (catId) {
      await catService.deleteCat(catId);
    }
  });
});

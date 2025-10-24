import { CatService } from "../../models/services/CatService.js";
import { CatWithoutIDModel } from "../../models/requests/CatWithoutIDModel.js";
import { CatModel } from "../../models/responses/CatModel.js";
import "chai/register-should.js";

describe("Add Cat", () => {
  const catService = new CatService();

  it("@Smoke - Add Cat successfully - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm", "Affectionate"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.name?.should.equal(newCat.name);
    response.data?.age?.should.equal(newCat.age);
    response.data?.breed?.should.equal(newCat.breed);
    response.data?.vaccinated?.should.be.true;
    response.data?.temperament?.should.deep.equal(newCat.temperament);
    response.data?.staffInCharge?.should.equal(newCat.staffInCharge);
    response.data?.isAdopted?.should.be.false;
    response.data?.id?.should.be.a("number");
  });

  it("@Regression - Add Cat successfully - Response time < 1000 ms", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Fluffy",
      age: 2,
      breed: "Siamese",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful", "Social"],
      staffInCharge: "00000000-0000-0000-0000-000000000002",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);
    response.responseTime?.should.be.lessThan(1000);
  });

  it("@Regression - Add Cat with all temperament traits - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Shadow",
      age: 5,
      breed: "Black Domestic Shorthair",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: [
        "Calm",
        "Curious",
        "Playful",
        "Affectionate",
        "Independent",
        "Shy",
        "Dominant",
        "Easygoing",
        "Aggressive",
        "Nervous",
        "Social",
      ],
      staffInCharge: "00000000-0000-0000-0000-000000000003",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.temperament?.should.have.lengthOf(11);
    response.data?.temperament?.should.deep.equal(newCat.temperament);
  });

  it("@Regression - Add Cat with single temperament trait - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Tiger",
      age: 4,
      breed: "Bengal",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful"],
      staffInCharge: "00000000-0000-0000-0000-000000000004",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.temperament?.should.deep.equal(newCat.temperament);
  });

  it("@Regression - Add unvaccinated Cat - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Mittens",
      age: 1,
      breed: "Orange Tabby",
      dateJoined: new Date().toISOString(),
      vaccinated: false,
      temperament: ["Curious"],
      staffInCharge: "00000000-0000-0000-0000-000000000005",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.vaccinated?.should.be.false;
  });

  it("@Regression - Add adopted Cat with adopterId - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Luna",
      age: 2,
      breed: "Ragdoll",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Affectionate", "Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000006",
      isAdopted: true,
      adopterId: 12345,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.isAdopted?.should.be.true;
    response.data?.adopterId?.should.equal(newCat.adopterId);
  });

  it("@Regression - Add Cat with various age values - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Smokey",
      age: 10,
      breed: "Maine Coon",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Easygoing"],
      staffInCharge: "00000000-0000-0000-0000-000000000007",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.age?.should.equal(newCat.age);
  });

  it("@Regression - Add Cat with newborn age - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Kitten",
      age: 0,
      breed: "Domestic Shorthair",
      dateJoined: new Date().toISOString(),
      vaccinated: false,
      temperament: ["Playful", "Curious"],
      staffInCharge: "00000000-0000-0000-0000-000000000008",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.age?.should.equal(0);
  });

  it("@Regression - Add Cat with different breeds - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Patches",
      age: 3,
      breed: "Calico",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Independent"],
      staffInCharge: "00000000-0000-0000-0000-000000000009",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.breed?.should.equal(newCat.breed);
  });

  it("@Regression - No name provided - 400", async () => {
    const response = await catService.addCat<CatModel>({
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - No age provided - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - No breed provided - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - No dateJoined provided - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - No vaccinated provided - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - No temperament provided - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - No staffInCharge provided - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - No isAdopted provided - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
    });
    response.status.should.equal(400);
  });

  it("@Regression - Invalid staffInCharge UUID format - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "invalid-uuid",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - Invalid temperament value - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["InvalidTemperament"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - Negative age value - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: -1,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - Invalid dateJoined format - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: "invalid-date",
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - Non-existent staff member - 404", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "99999999-9999-9999-9999-999999999999",
      isAdopted: false,
    });
    response.status.should.equal(404);
  });

  it("@Regression - Non-existent adopter - 404", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: true,
      adopterId: 999999999,
    });
    response.status.should.equal(404);
  });

  it("@Regression - Empty name string - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - Empty breed string - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - Empty temperament array - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: [],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    });
    response.status.should.equal(400);
  });

  it("@Regression - Add Cat with special characters in name - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Mr. Whiskers-O'Brien",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.name?.should.equal(newCat.name);
  });

  it("@Regression - Add Cat with numeric age boundary value - 201", async () => {
    const newCat: CatWithoutIDModel = {
      name: "Elder",
      age: 25,
      breed: "Domestic Shorthair",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm", "Easygoing"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    };

    const response = await catService.addCat<CatModel>(newCat);

    response.status.should.equal(201, JSON.stringify(response.data));
    response.data?.age?.should.equal(newCat.age);
  });

  it("@Regression - Multiple required fields missing - 400", async () => {
    const response = await catService.addCat<CatModel>({
      name: "Whiskers",
      breed: "Persian",
    });
    response.status.should.equal(400);
  });
});

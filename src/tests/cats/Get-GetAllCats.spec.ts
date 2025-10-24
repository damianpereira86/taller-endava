import { CatService } from "../../models/services/CatService.js";
import { CatModel } from "../../models/responses/CatModel.js";
import { CatWithoutIDModel } from "../../models/requests/CatWithoutIDModel.js";
import "chai/register-should.js";

describe("Get All Cats", () => {
  const catService = new CatService();
  let createdCatId: number;
  let createdAdoptedCatId: number;
  let createdCalmCatId: number;
  let createdCuriousCatId: number;

  before(async () => {
    // Create a non-adopted cat for general filtering tests
    const testCat: CatWithoutIDModel = {
      name: "Whiskers",
      age: 3,
      breed: "Persian",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Calm", "Affectionate"],
      staffInCharge: "00000000-0000-0000-0000-000000000001",
      isAdopted: false,
    };

    const createResponse = await catService.addCat<CatModel>(testCat);
    createdCatId = createResponse.data?.id || 0;

    // Create an adopted cat for isAdopted filter test
    const adoptedCat: CatWithoutIDModel = {
      name: "Mittens",
      age: 5,
      breed: "Siamese",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Playful", "Affectionate"],
      staffInCharge: "00000000-0000-0000-0000-000000000002",
      isAdopted: true,
      adopterId: 12345,
    };

    const adoptedResponse = await catService.addCat<CatModel>(adoptedCat);
    createdAdoptedCatId = adoptedResponse.data?.id || 0;

    // Create a cat with Calm temperament for temperament filter test
    const calmCat: CatWithoutIDModel = {
      name: "Patches",
      age: 2,
      breed: "Maine Coon",
      dateJoined: new Date().toISOString(),
      vaccinated: false,
      temperament: ["Calm", "Independent"],
      staffInCharge: "00000000-0000-0000-0000-000000000003",
      isAdopted: false,
    };

    const calmResponse = await catService.addCat<CatModel>(calmCat);
    createdCalmCatId = calmResponse.data?.id || 0;

    // Create a cat with Curious temperament for temperament filter test
    const curiousCat: CatWithoutIDModel = {
      name: "Fluffy",
      age: 4,
      breed: "Bengal",
      dateJoined: new Date().toISOString(),
      vaccinated: true,
      temperament: ["Curious", "Playful"],
      staffInCharge: "00000000-0000-0000-0000-000000000004",
      isAdopted: false,
    };

    const curiousResponse = await catService.addCat<CatModel>(curiousCat);
    createdCuriousCatId = curiousResponse.data?.id || 0;
  });

  it("@Smoke - Get all cats successfully - 200", async () => {
    const response = await catService.getAllCats<CatModel[]>();

    response.status?.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.an("array");
    response.data?.length?.should.be.greaterThan(0);

    const foundCat = response.data?.find((cat) => cat.id === createdCatId);
    foundCat?.should.exist;
    foundCat?.name?.should.equal("Whiskers");
    foundCat?.age?.should.equal(3);
    foundCat?.breed?.should.equal("Persian");
    foundCat?.vaccinated?.should.be.true;
    foundCat?.temperament?.should.include.members(["Calm", "Affectionate"]);
    foundCat?.staffInCharge?.should.equal("00000000-0000-0000-0000-000000000001");
    foundCat?.isAdopted?.should.be.false;
  });

  it("@Regression - Get all cats successfully - Response time < 1000 ms", async () => {
    const response = await catService.getAllCats<CatModel[]>();
    response.responseTime?.should.be.lessThan(1000);
  });

  it("@Regression - Get all cats - Verify response is array with all required properties", async () => {
    const response = await catService.getAllCats<CatModel[]>();

    response.status?.should.equal(200);
    response.data?.should.be.an("array");

    response.data?.forEach((cat) => {
      cat.should.have.property("id");
      cat.should.have.property("name");
      cat.should.have.property("age");
      cat.should.have.property("breed");
      cat.should.have.property("dateJoined");
      cat.should.have.property("vaccinated");
      cat.should.have.property("temperament");
      cat.should.have.property("staffInCharge");
      cat.should.have.property("isAdopted");
    });
  });

  it("@Regression - Get all cats with isAdopted filter set to true - 200", async () => {
    const params = new URLSearchParams();
    params.append("isAdopted", "true");

    const response = await catService.getAllCats<CatModel[]>(params);

    response.status?.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.an("array");

    response.data?.forEach((cat) => {
      cat.isAdopted?.should.be.true;
    });

    const foundAdoptedCat = response.data?.find((cat) => cat.id === createdAdoptedCatId);
    foundAdoptedCat?.should.exist;
    foundAdoptedCat?.name?.should.equal("Mittens");
    foundAdoptedCat?.adopterId?.should.equal(12345);
  });

  it("@Regression - Get all cats with isAdopted filter set to false - 200", async () => {
    const params = new URLSearchParams();
    params.append("isAdopted", "false");

    const response = await catService.getAllCats<CatModel[]>(params);

    response.status?.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.an("array");

    response.data?.forEach((cat) => {
      cat.isAdopted?.should.be.false;
    });

    const foundCat = response.data?.find((cat) => cat.id === createdCatId);
    foundCat?.should.exist;
  });

  it("@Regression - Get all cats filtered by single temperament - Calm - 200", async () => {
    const params = new URLSearchParams();
    params.append("temperaments", "Calm");

    const response = await catService.getAllCats<CatModel[]>(params);

    response.status?.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.an("array");

    response.data?.forEach((cat) => {
      cat.temperament?.should.include("Calm");
    });

    const foundCat = response.data?.find((cat) => cat.id === createdCalmCatId);
    foundCat?.should.exist;
    foundCat?.name?.should.equal("Patches");
  });

  it("@Regression - Get all cats filtered by single temperament - Curious - 200", async () => {
    const params = new URLSearchParams();
    params.append("temperaments", "Curious");

    const response = await catService.getAllCats<CatModel[]>(params);

    response.status?.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.an("array");

    response.data?.forEach((cat) => {
      cat.temperament?.should.include("Curious");
    });

    const foundCat = response.data?.find((cat) => cat.id === createdCuriousCatId);
    foundCat?.should.exist;
    foundCat?.name?.should.equal("Fluffy");
  });

  it("@Regression - Get all cats filtered by multiple temperaments separated by pipe - 200", async () => {
    const params = new URLSearchParams();
    params.append("temperaments", "Calm|Playful");

    const response = await catService.getAllCats<CatModel[]>(params);

    response.status?.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.an("array");

    response.data?.forEach((cat) => {
      const hasMatchingTemperament =
        cat.temperament?.includes("Calm") || cat.temperament?.includes("Playful");
      hasMatchingTemperament?.should.be.true;
    });
  });

  it("@Regression - Get all cats with both temperaments and isAdopted filters - 200", async () => {
    const params = new URLSearchParams();
    params.append("temperaments", "Playful");
    params.append("isAdopted", "true");

    const response = await catService.getAllCats<CatModel[]>(params);

    response.status?.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.an("array");

    response.data?.forEach((cat) => {
      cat.temperament?.should.include("Playful");
      cat.isAdopted?.should.be.true;
    });
  });

  it("@Regression - Get all cats with no filters - Returns non-empty array - 200", async () => {
    const response = await catService.getAllCats<CatModel[]>();

    response.status?.should.equal(200);
    response.data?.should.be.an("array");
    response.data?.length?.should.be.greaterThan(0);
  });

  it("@Regression - Get all cats - Verify cat data types and formats", async () => {
    const response = await catService.getAllCats<CatModel[]>();

    response.status?.should.equal(200);
    response.data?.should.be.an("array");

    const cat = response.data?.[0];
    if (cat) {
      cat.id?.should.be.a("number");
      cat.name?.should.be.a("string");
      cat.age?.should.be.a("number");
      cat.breed?.should.be.a("string");
      cat.dateJoined?.should.be.a("string");
      cat.vaccinated?.should.be.a("boolean");
      cat.temperament?.should.be.an("array");
      cat.staffInCharge?.should.be.a("string");
      cat.isAdopted?.should.be.a("boolean");
      if (cat.adopterId !== undefined) {
        cat.adopterId?.should.be.a("number");
      }
    }
  });

  it("@Regression - Get all cats filtered by non-existent temperament - 200", async () => {
    const params = new URLSearchParams();
    params.append("temperaments", "Shy");

    const response = await catService.getAllCats<CatModel[]>(params);

    response.status?.should.equal(200, JSON.stringify(response.data));
    response.data?.should.be.an("array");

    if (response.data && response.data.length > 0) {
      response.data.forEach((cat) => {
        cat.temperament?.should.include("Shy");
      });
    }
  });
});
